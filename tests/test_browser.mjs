// Real browser test: no fake worker, and no existing student data.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { chromium } from "playwright";

const origin = process.env.CFZ_TEST_URL || "http://127.0.0.1:8765/";
const solutions = {
  ...JSON.parse(readFileSync(new URL("./course_solutions.json", import.meta.url), "utf8")),
  "01-01-e": 'print("Python")',
  "01-01-f": "print(6 * 7)",
  "01-02-e": "price = 20\nprint(price * 3)"
};
const browser = await chromium.launch({headless:true});
const context = await browser.newContext();
const page = await context.newPage();
const errors = [];
page.on("pageerror", e => errors.push(e.message));
const wait = (selector) => page.locator(selector).waitFor({state:"visible",timeout:120000});
const verify = async (condition, message) => assert.ok(await condition, message);
try {
  await page.goto(origin);
  await wait("#app .hero");
  assert.equal(await page.locator("html").getAttribute("lang"), "en");
  await page.locator("#language").click();
  assert.equal(await page.locator("html").getAttribute("lang"), "cs");
  await page.locator("#theme").click();
  assert.equal(await page.locator("html").getAttribute("data-theme"), "dark");
  await page.reload();
  await wait("#app .hero");
  assert.equal(await page.locator("html").getAttribute("lang"), "cs");
  assert.equal(await page.locator("html").getAttribute("data-theme"), "dark");
  await page.locator("#language").click();
  await page.locator(".hero button.primary").click();
  await page.locator(".game button.primary").click();
  await page.locator(".choice").nth(1).click();
  await page.locator(".game button.primary").click();
  await wait(".feedback.bad");
  assert.equal(await page.locator("#xp").textContent(), "0 XP");
  await page.locator(".choice").nth(0).click();
  await page.locator(".game button.primary").click();
  await wait(".feedback.good");
  assert.equal(await page.locator("#xp").textContent(), "10 XP");
  await verify(page.locator(".game button.primary").isEnabled(),"Continue must be enabled");
  await page.locator(".game button.primary").click();

  // Independent fresh state, advanced only within this isolated test browser.
  await page.evaluate(async () => {
    const {lessons} = await import(new URL("./course.js", location.href));
    const a=lessons.find(l=>l.id==="00-01"), b=lessons.find(l=>l.id==="01-01");
    const i=b.questions.findIndex(q=>q.id==="01-01-e");
    localStorage.setItem("cfz-progress-v1", JSON.stringify({
      lang:"en", solved:[...a.questions,...b.questions.slice(0,i)].map(q=>q.id),
      completed:[a.id], dates:[]
    }));
  });
  await page.reload();
  await wait(".hero");
  await page.locator(".hero button.primary").click();
  await page.locator(".game button.primary").click();
  await wait("#answer");
  const baseline=await page.locator("#xp").textContent();
  await page.locator("#answer").fill("print(");
  await page.locator(".game button.primary").click();
  await wait(".feedback.bad");
  assert.equal(await page.locator("#xp").textContent(),baseline);
  await verify(page.locator("#answer").isEnabled(),"Retry after a Python syntax error");
  await page.locator("#answer").fill('print("Python")');
  await page.locator(".game button.primary").click();
  await wait(".feedback.good");
  await verify(page.locator(".game button.primary").isEnabled(),"Continue after real Python");
  await page.locator(".game button.primary").click();
  assert.equal(await page.locator("#xp").textContent(),String(parseInt(baseline,10)+10)+" XP");
  console.log("PASS: real browser navigation, language, theme, progress and Python retry");

  // Test all actual exercise specs through the same real Pyodide worker.
  const result = await page.evaluate(async (solutions) => {
    const {lessons}=await import(new URL("./course.js",location.href));
    const questions=lessons.flatMap(l=>l.questions).filter(q=>q.type==="code");
    const w=new Worker(new URL("./python-worker.js",location.href),{type:"module"});
    let correct=0,rejected=0,cases=0;
    const run=(code,spec)=>new Promise((resolve,reject)=>{
      const timer=setTimeout(()=>reject(new Error("Python worker timed out")),120000);
      w.onerror=e=>{clearTimeout(timer);reject(new Error(e.message||"Worker failed"));};
      w.onmessage=({data})=>{
        if(data.ready)return;
        clearTimeout(timer);
        if(data.internalError)reject(new Error(data.internalError));else resolve(data);
      };
      w.postMessage({code,spec});
    });
    try {
      for(const q of questions){
        if(typeof solutions[q.id]!=="string")throw new Error("Missing solution "+q.id);
        const good=await run(solutions[q.id],q.grade);
        if(!good.ok||good.passed!==good.total)throw new Error(q.id+" correct solution: "+JSON.stringify(good));
        correct++;cases+=good.total;
        for(const code of ["print(","print('WRONG')"]){
          const bad=await run(code,q.grade);
          if(bad.ok)throw new Error(q.id+" accepted wrong code "+code);
          rejected++;
        }
        if(q.grade.cases.length>1){
          const bad=await run("print("+JSON.stringify(q.answer)+")",q.grade);
          if(bad.ok)throw new Error(q.id+" accepted fixed answer");
          rejected++;
        }
      }
      return {correct,rejected,cases};
    }finally{w.terminate();}
  },solutions);
  assert.ok(result.correct>0);
  assert.deepEqual(errors,[]);
  console.log("PASS: real Pyodide worker",JSON.stringify(result));
} finally {
  await context.close();
  await browser.close();
}
