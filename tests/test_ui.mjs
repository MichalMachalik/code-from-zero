// DOM/Worker simulation; real Python grading is covered by the Python test suite.
import { readFileSync } from "node:fs";
const read=path=>readFileSync(new URL("../"+path,import.meta.url),"utf8");
const checks="\nconst assert=(x,msg)=>{if(!x)throw Error(msg);};\nconst nodes=e=>[e,...e.children.flatMap(nodes)];\nconst check=()=>nodes(root).find(e=>e.tagName===\"button\"&&e.className===\"primary\");\nconst choices=()=>nodes(root).filter(e=>e.tagName===\"button\"&&e.className.startsWith(\"choice\"));\nconst inputEl=()=>nodes(root).find(e=>e.id===\"answer\");\nconst feedbackEl=()=>nodes(root).find(e=>e.className.startsWith(\"feedback\"));\nconst pr=()=>nodes(root).find(e=>e.tagName===\"progress\");\nconst counts={choice:0,predict:0,fill:0,code:0,wrong:0,correct:0,locked:0};\nconst inputValue=v=>{const el=inputEl();el.value=v;el.input();};\nassert(xp()===0&&unlocked(0),\"new student\");\nfor(let i=0;i<lessons.length;i++){\n  const l=lessons[i];assert(unlocked(i),\"unlocked \"+l.id);\n  if(i+1<lessons.length){assert(!unlocked(i+1),\"next locked before start\");counts.locked++;}\n  start(i);assert(step===-1,\"intro\");check().click();\n  for(let j=0;j<l.questions.length;j++){\n    const q=l.questions[j];assert(step===j,\"correct index \"+q.id);counts[q.type]++;const before=xp();\n    if(q.type===\"choice\"){\n      for(let k=0;k<q.options.length;k++)if(k!==q.answer){\n        choices()[k].click();await check().click();\n        assert(!checked&&xp()===before&&!check().disabled,\"wrong choice \"+q.id);counts.wrong++;\n      }\n      choices()[q.answer].click();\n    }else if(q.type===\"code\"){\n      assert(typeof solutions[q.id]===\"string\",\"missing reference solution \"+q.id);\n      for(const bad of [{code:\"print(\",reason:\"python_error\"},{code:\"print('WRONG')\",reason:\"incorrect_output\"}]){\n        inputValue(bad.code);setResponse({ok:false,reason:bad.reason,passed:0,total:q.grade.cases.length,out:\"\",err:\"\"});\n        await check().click();assert(!checked&&xp()===before&&!check().disabled&&!inputEl().disabled,\"wrong code feedback \"+q.id);counts.wrong++;\n      }\n      inputValue(solutions[q.id]);setResponse({ok:true,passed:q.grade.cases.length,total:q.grade.cases.length,out:q.answer+\"\\n\",err:\"\"});\n    }else{\n      inputValue(q.id===\"01-01-g\"?\"AB\":\"__wrong__\");await check().click();\n      assert(!checked&&xp()===before&&!check().disabled,\"wrong text \"+q.id);counts.wrong++;inputValue(q.answer);\n    }\n    assert(!check().disabled,\"enabled before correct \"+q.id);\n    if(q.type===\"code\"){\n      const pending=check().click();assert(check().disabled,\"busy\");await pending;\n      assert(getPosted().code===solutions[q.id]&&getPosted().spec===q.grade,\"worker args\");\n    }else await check().click();\n    assert(checked&&!check().disabled&&feedbackEl().className===\"feedback good\",\"accepted \"+q.id);counts.correct++;\n    assert(xp()===before+10+(j===l.questions.length-1?20:0),\"XP exact \"+q.id);\n    assert(pr().value===j+1,\"progress \"+q.id);\n    if(i+1<lessons.length&&j<l.questions.length-1)assert(!unlocked(i+1),\"no early unlock\");\n    check().click();\n  }\n  assert(step===l.questions.length&&mastered(l),\"complete \"+l.id);\n}\nconst total=lessons.reduce((sum,l)=>sum+l.questions.length,0);\nconst maxXP=total*10+lessons.length*20;\nassert(xp()===maxXP&&state.completed.length===lessons.length,\"all complete\");\nassert(JSON.parse(localStorage.getItem(KEY)).solved.length===total,\"persisted\");\nleave();start(0);check().click();choices()[0].click();check().click();assert(xp()===maxXP,\"no duplicate XP\");\nassert(pendingReview().length===total,\"all mistakes scheduled\");\nleave();beginReview();assert(reviewMode&&active===0&&step===0,\"review begins\");\nconst help=nodes(root).find(e=>e.className===\"hint-button\");\nhelp.click();assert(hintLevel===1&&!checked&&xp()===maxXP,\"first hint no credit\");\nhelp.click();help.click();assert(hintLevel===3&&!checked&&help.disabled,\"solution no credit\");\nchoices()[1].click();check().click();assert(!checked&&pendingReview().length===total,\"wrong review remains\");\nchoices()[0].click();check().click();assert(checked&&pendingReview().length===total-1&&xp()===maxXP,\"correct review no duplicate XP\");\ncheck().click();assert(reviewMode&&step===1,\"next review\");leave();\nreturn {...counts,review:true,hints:true};";

class Element {
  constructor(tag) {
    this.tagName=tag;this.children=[];this.attrs={};this.dataset={};
    this.className="";this.classList={toggle:()=>{}};this.disabled=false;
    this.textContent="";this.value="";
  }
  append(...x){this.children.push(...x);}
  replaceChildren(){this.children=[];}
  setAttribute(k,v){this.attrs[k]=v;}
  focus(){}
  addEventListener(k,v){this[k]=v;}
  click(){if(!this.disabled)return this.onclick?.();}
}
class MockURL {constructor(path,base){this.href=base+path;}}
async function audit(courseText, appText, fixtureText) {
  const course=courseText.replace(/export const /g,"const ");
  const progress=read("docs/progress.js").replace(/^export /gm,"");
  const app=appText.replace(/^import[^\n]*\n/gm,"").replace(/import\.meta\.url/g,'"https://example.invalid/"');
  const solutions={...JSON.parse(fixtureText),"01-01-e":'print("Python")',"01-01-f":"print(6 * 7)","01-02-e":"price = 20\nprint(price * 3)"};
  const results=[];
  for(const lang of ["en","cs"]){
    let response,posted;
    class MockWorker {
      postMessage(data){
        posted=data;
        Promise.resolve().then(()=>{this.onmessage({data:{ready:true}});this.onmessage({data:response});});
      }
      terminate(){}
    }
    const els=Object.fromEntries(["app","skip","xp","streak","language","theme","copyright","terms"].map(x=>["#"+x,new Element("div")]));
    const document={createElement:t=>new Element(t),querySelector:s=>els[s],documentElement:new Element("html")};
    const mem={"cfz-language-v1":lang};
    const localStorage={getItem:k=>mem[k]??null,setItem:(k,v)=>{mem[k]=v}};
    const run=new Function("document","localStorage","Worker","URL","setResponse","getPosted","setTimeout","clearTimeout","solutions",progress+"\n"+course+"\n"+app+"\nreturn (async()=>{"+checks+"})();");
    results.push({lang,...await run(document,localStorage,MockWorker,MockURL,r=>{response=r},()=>posted,()=>1,()=>{},solutions)});
  }
  return results;
}

const results=await audit(read("docs/course.js"),read("docs/app.js"),read("tests/course_solutions.json"));
for(const result of results) console.log(JSON.stringify(result));
