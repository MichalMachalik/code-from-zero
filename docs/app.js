import {lessons,roadmap} from "./course.js?v=20261204-10";
const KEY="cfz-progress-v1";
const LANGUAGE_KEY="cfz-language-v1";
const defaults=()=>({lang:"en",solved:[],completed:[],dates:[],review:[]});
let state=defaults(), storageOK=true;
try{const saved=JSON.parse(localStorage.getItem(KEY)||"null");if(saved&&Array.isArray(saved.solved)&&Array.isArray(saved.completed)&&Array.isArray(saved.dates)){state={lang:"en",solved:[...new Set(saved.solved)],completed:[...new Set(saved.completed)],dates:[...new Set(saved.dates)],review:Array.isArray(saved.review)?[...new Set(saved.review)]:[]};}}catch{storageOK=false;}
try{state.lang=localStorage.getItem(LANGUAGE_KEY)==="cs"?"cs":"en";}catch{}
const root=document.querySelector("#app");
const languageButton=document.querySelector("#language");
const THEME_KEY="cfz-theme-v1";
const themeButton=document.querySelector("#theme");
function applyTheme(mode,persist=false){
 const theme=mode==="dark"?"dark":"light";
 document.documentElement.dataset.theme=theme;
 if(persist){try{localStorage.setItem(THEME_KEY,theme);}catch{}}
 const label=theme==="dark"?t("Přepnout na světlý režim","Switch to light mode"):t("Přepnout na tmavý režim","Switch to dark mode");
 themeButton.setAttribute("aria-label",label);themeButton.setAttribute("title",label);themeButton.setAttribute("aria-pressed",String(theme==="dark"));
}
themeButton.onclick=()=>applyTheme(document.documentElement.dataset.theme==="dark"?"light":"dark",true);
let active=null,step=0,selected=null,answer=null,hintLevel=0,checked=false,busy=false,worker=null,runId=0,replay=false,reviewMode=false;
const t=(cs,en)=>state.lang==="cs"?cs:en;
const tr=o=>o[state.lang];
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(state));}catch{storageOK=false;}};
const localDay=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");
function streak(){let d=new Date();if(!state.dates.includes(localDay(d)))d.setDate(d.getDate()-1);let n=0;while(state.dates.includes(localDay(d))){n++;d.setDate(d.getDate()-1);}return n;}
const el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e;};
const add=(p,...children)=>{p.append(...children);return p;};
const btn=(txt,fn,cls="")=>{const b=el("button",cls,txt);b.type="button";b.onclick=fn;return b;};
const p=(txt,cls="")=>el("p",cls,txt);
const h=(tag,txt)=>el(tag,"",txt);
const xp=()=>state.solved.filter(id=>lessons.some(l=>l.questions.some(q=>q.id===id))).length*10+state.completed.filter(id=>lessons.some(l=>l.id===id)).length*20;
function header(){document.documentElement.lang=state.lang;applyTheme(document.documentElement.dataset.theme);document.querySelector("#skip").textContent=t("Přejít k obsahu","Skip to content");document.querySelector("#xp").textContent=xp()+" XP";document.querySelector("#streak").textContent=streak()+" "+t(streak()===1?"den v řadě":streak()>=2&&streak()<=4?"dny v řadě":"dní v řadě",streak()===1?"day streak":"day streak");const languageLabel=t("Přepnout na angličtinu","Switch to Czech");languageButton.setAttribute("aria-label",languageLabel);languageButton.setAttribute("title",languageLabel);document.querySelector("#copyright").textContent="© 2026 MichalMachalik · "+t("Všechna práva vyhrazena","All rights reserved");document.querySelector("#terms").textContent=t("Podmínky použití","Terms of use");document.querySelector("#terms").href="terms.html?lang="+state.lang;}
languageButton.onclick=()=>{if(busy)return;state.lang=state.lang==="en"?"cs":"en";try{localStorage.setItem(LANGUAGE_KEY,state.lang);}catch{}save();render();};
const mastered=l=>l.questions.every(q=>state.solved.includes(q.id));
const unlocked=i=>i===0||state.completed.includes(lessons[i-1].id)||mastered(lessons[i-1])||state.completed.includes(lessons[i].id)||lessons[i].questions.some(q=>state.solved.includes(q.id));
const pendingReview=()=>state.review.filter(id=>state.solved.includes(id)&&lessons.some(l=>l.questions.some(q=>q.id===id)));
function beginReview(){
 const pending=pendingReview();if(!pending.length){leave();return;}
 active=lessons.findIndex(l=>l.questions.some(q=>q.id===pending[0]));step=lessons[active].questions.findIndex(q=>q.id===pending[0]);reviewMode=true;replay=true;resetQuestion();render();root.focus();
}
function render(){header();root.replaceChildren();if(active===null)home();else if(step<0)intro();else if(step>=lessons[active].questions.length)complete();else game();}
function home(){
 const hero=el("section","hero");add(hero,h("h1",t("Nauč se programovat.","Learn to code.")),p(t("Od základů po pokročilé programování. Uč se vlastním tempem, jednu výzvu po druhé.","From foundations to advanced programming. Learn at your own pace, one challenge at a time."),"lead"));
 const next=lessons.findIndex((l,i)=>unlocked(i)&&!mastered(l));add(hero,btn(state.solved.length?t("Pokračovat ve výuce","Continue learning"):t("Začít se učit","Start learning"),()=>start(next===-1?0:next),"primary"));const pending=pendingReview().length;if(pending)add(hero,btn(t("Procvičit chyby","Review mistakes")+" · "+pending,beginReview,"review-start"));add(root,hero);
 if(!storageOK)add(root,p(t("Prohlížeč nepovolil trvalé uložení postupu. Po zavření stránky se může ztratit.","Persistent storage is unavailable. Progress may be lost when you close the page."),"muted"));
 add(root,h("h2",t("Lekce","Lessons")),p(lessons.filter(mastered).length+"/"+lessons.length+" "+t("dokončených lekcí","lessons complete")+" · "+lessons.reduce((n,l)=>n+l.questions.length,0)+" "+t("výzev","challenges"),"muted"));
 const groups=[{from:0,to:13,title:t("Základy programování","Programming foundations")},{from:13,to:24,title:t("Python do hloubky","Python in depth")},{from:24,to:27,title:t("Praktické projekty","Hands-on projects")}];
 for(const group of groups){const section=el("details","lesson-group"),track=el("section","track");section.open=next>=group.from&&next<group.to||(next===-1&&group.from===0);const items=lessons.slice(group.from,group.to);add(section,el("summary","",group.title+" · "+items.filter(mastered).length+"/"+items.length));items.forEach((l,j)=>{const i=group.from+j;const done=mastered(l),open=unlocked(i),card=el("article","lesson-card"+(done?" done":"")),orb=el("span","orb",done?"✓":String(i+1).padStart(2,"0")),info=el("div","info"),b=btn(done?t("Opakovat","Replay"):open?t("Otevřít","Open"):t("Zamčeno","Locked"),()=>start(i),open&&!done?"primary":"");b.disabled=!open;add(info,h("h3",tr(l.title)),p(tr(l.desc),"muted"),p(l.questions.filter(q=>state.solved.includes(q.id)).length+"/"+l.questions.length+" "+t("výzev","challenges"),"lesson-count"));add(card,orb,info,b);add(track,card);});add(section,track);add(root,section);}
 const outline=el("details","outline");add(outline,el("summary","",t("Kompletní osnova · 11 úrovní","Full curriculum · 11 levels")),p(t("Další oblasti budeme postupně přidávat. Pokročilé specializace nemusí navazovat lineárně.","More topics will be added over time. Advanced specialties need not follow a linear order."),"muted"));const grid=el("section","grid");
 roadmap.forEach(r=>add(grid,add(el("article","card"),el("span","num",r[0]+" · "+(r[0]==="00"||r[0]==="01"?t("ROZPRACOVÁNO","IN PROGRESS"):t("PLÁNOVÁNO","PLANNED"))),h("h3",r[state.lang==="cs"?1:2]),p(r[state.lang==="cs"?3:4],"muted"))));add(outline,grid);add(root,outline,p(t("Postup se ukládá v tomto prohlížeči. Bez registrace.","Progress is saved in this browser. No registration."),"storage-note"));
}
function start(i){if(!unlocked(i))return;reviewMode=false;active=i;step=-1;resetQuestion();render();root.focus();}
function intro(){
 const l=lessons[active],box=el("section","game");
 const n=l.notes;add(box,btn("← "+t("Lekce","Lessons"),leave,"back"),p(l.id+" · "+t("MINILEKCE","MINI LESSON"),"eyebrow"),h("h1",tr(l.title)),p(tr(l.desc),"lead"));
 if(n){n[state.lang].forEach(x=>add(box,p(x)));add(box,add(el("pre"),el("code","",n.example)));}
 const done=mastered(l),first=l.questions.findIndex(q=>!state.solved.includes(q.id));
 add(box,p(l.questions.length+" "+t("krátkých výzev","short challenges"),"muted"),btn(!done&&first>0?t("Navázat na rozpracované","Resume challenges"):t("Jdeme na výzvy","Start challenges"),()=>{replay=done;step=!done&&first>=0?first:0;resetQuestion();render();root.focus();},"primary"));add(root,box);
}
function resetQuestion(){selected=null;answer=null;hintLevel=0;checked=false;busy=false;}
function leave(){runId++;if(worker){worker.terminate();worker=null;}active=null;reviewMode=false;resetQuestion();render();root.focus();}
function award(q){if(!state.solved.includes(q.id))state.solved.push(q.id);const day=localDay(new Date());if(!state.dates.includes(day))state.dates.push(day);save();header();}
function next(){if(reviewMode){beginReview();return;}const l=lessons[active];step++;if(!replay){while(step<l.questions.length&&state.solved.includes(l.questions[step].id))step++;}resetQuestion();if(mastered(l)&&!state.completed.includes(l.id)){state.completed.push(l.id);save();}render();root.focus();}
function complete(){const l=lessons[active],box=el("section","game");add(box,p("✓ "+t("LEKCE DOKONČENA","LESSON COMPLETE"),"eyebrow"),h("h1",t("Výborně!","Great work!")),p(tr(l.title)+" · "+l.questions.length+"/"+l.questions.length+" "+t("výzev","challenges")),p(t("XP a odemčené lekce jsou uložené v tomto prohlížeči, pokud dovoluje ukládání.","XP and unlocked lessons are saved in this browser when storage is available."),"muted"));const actions=el("div","actions");add(actions,btn(t("Lekce","Lessons"),leave),btn(active+1<lessons.length?t("Další lekce","Next lesson"):t("Zopakovat lekci","Replay lesson"),()=>start(active+1<lessons.length?active+1:active),"primary"));add(box,actions);add(root,box);}
function game(){
 const l=lessons[active],q=l.questions[step],box=el("section","game"),top=el("div","game-top"),progress=el("progress");progress.max=l.questions.length;progress.value=step+(checked?1:0);progress.setAttribute("aria-label",t("Postup lekce","Lesson progress"));add(top,btn("← "+t("Lekce","Lessons"),leave,"back"),progress,el("span","stat",String(step+1)+"/"+l.questions.length));add(box,top,p(l.id+" · "+(reviewMode?t("OPAKOVÁNÍ","REVIEW"):t("VÝZVA","CHALLENGE")),"eyebrow"),h("h1",tr(l.title)),p(tr(q.prompt),"question"));
 const typeLabel={choice:t("Vyber odpověď","Choose an answer"),fill:t("Doplň kód","Fill in the code"),predict:t("Předpověz výstup","Predict the output"),code:t("Napiš Python","Write Python")};add(box,p(typeLabel[q.type],"muted"));
 if(q.code){if(q.type==="code"&&q.grade?.kind==="exercise")add(box,p(t("Připravené hodnoty (už jsou definované, do editoru je neopisuj).","Provided values (already defined; do not copy them into the editor)."),"muted"));add(box,add(el("pre"),el("code","",q.code)));}
 if(q.type==="code"){
  const first=q.grade?.cases?.[0];
  if(first?.stdin)add(box,p(t("Připravený vstup (jeden řádek na každé input()):","Provided input (one line per input() call):"),"muted"),el("pre","",first.stdin.map(s=>s===""?t("(prázdný řádek)","(empty line)"):s).join("\n")));
  if(first?.files)for(const [name,content] of Object.entries(first.files))add(box,p(t("Testovací soubor: ","Test file: ")+name,"muted"),el("pre","",content||t("(prázdný soubor)","(empty file)")));
 }
 let input=null,choices=[];
 if(q.type==="choice"){const list=el("div","choices");q.options.forEach((opt,i)=>{const b=btn(tr(opt),()=>{if(checked||busy)return;selected=i;choices.forEach((x,j)=>{x.classList.toggle("selected",i===j);x.setAttribute("aria-pressed",String(i===j));});check.disabled=false;},"choice"+(selected===i?" selected":""));b.setAttribute("aria-pressed",String(selected===i));choices.push(b);add(list,b);});add(box,list);}
 else{const lab=el("label","",q.type==="code"?t("Editor Pythonu","Python editor"):t("Tvoje odpověď","Your answer"));lab.htmlFor="answer";input=el(q.type==="code"?"textarea":"input");input.id="answer";if(q.type!=="code")input.type="text";input.autocomplete="off";input.spellcheck=false;input.value=answer??q.starter??"";input.addEventListener("input",()=>{answer=input.value;check.disabled=busy||!input.value.trim();});add(box,lab,input);if(q.type==="code"){
 input.setAttribute("aria-label",t("Editor Pythonu","Python editor"));
 input.addEventListener("keydown",event=>{
  if(checked||busy)return;
  if((event.ctrlKey||event.metaKey)&&event.key==="Enter"){event.preventDefault();check.click();return;}
  if(event.ctrlKey||event.metaKey||event.altKey||event.shiftKey)return;
  if(event.key!=="Tab"&&event.key!=="Enter")return;
  const before=input.value.slice(0,input.selectionStart),line=before.slice(before.lastIndexOf("\n")+1);
  const indent=line.match(/^ */)[0]+(line.trimEnd().endsWith(":")?"    ":"");
  event.preventDefault();input.setRangeText(event.key==="Tab"?"    ":"\n"+indent,input.selectionStart,input.selectionEnd,"end");answer=input.value;check.disabled=!answer.trim();
 });
 add(box,p(t("Tab: odsazení · Shift+Tab: opustit editor · Ctrl/⌘+Enter: zkontrolovat","Tab: indent · Shift+Tab: leave editor · Ctrl/⌘+Enter: check"),"editor-help"));
 }if(q.type==="code")add(box,p(t("Python běží lokálně v samostatném vlákně. První načtení vyžaduje internet; zkoušej jen vlastní důvěryhodný kód.","Python runs locally in a separate worker. First load needs internet; run only your own trusted code."),"muted"));}
 const hint=el("div","hint");hint.setAttribute("aria-live","polite");add(box,hint);
 function updateHint(){
  hint.hidden=hintLevel===0;
  if(hintLevel===1){
   const req=q.grade?.requirements?.filter(r=>r.call!=="print").map(r=>r.label).filter(Boolean);
   hint.textContent=q.type==="code"?(req?.length?t("Použij tyto prvky a zvaž pořadí kroků: ","Consider these constructs and the order of steps: ")+req.join(", "):t("Rozděl úlohu na vstup, zpracování a výstup.","Break the task into input, processing and output.")):q.type==="predict"?t("Procházej kód řádek po řádku a sleduj hodnoty. Vypiš jen to, na co se otázka ptá.","Trace the code line by line and track values. Answer only what the question asks."):q.type==="fill"?t("Zkontroluj, jaký typ příkazu nebo výrazu do mezery syntakticky patří.","Identify the type of statement or expression that fits the blank."):t("Vyluč možnosti, které neodpovídají definici nebo chování programu.","Eliminate options inconsistent with the definition or program behavior.");
  }else if(hintLevel===2)hint.textContent=tr(q.hint);
  else if(hintLevel===3){const solution=q.type==="code"?q.solution:q.type==="choice"?tr(q.options[q.answer]):q.answer;hint.textContent=t("Ukázkové řešení:","Example solution:")+"\n"+solution+"\n\n"+tr(q.why);}
 }updateHint();
 const feedback=el("div","feedback");feedback.hidden=true;feedback.setAttribute("role","status");feedback.setAttribute("aria-live","polite");add(box,feedback);
 const actions=el("div","actions"),hintLabel=()=>hintLevel===0?t("Nápověda","Hint"):hintLevel===1?t("Další nápověda","Next hint"):hintLevel===2?t("Ukázat řešení","Show solution"):t("Řešení zobrazeno","Solution shown"),hintBtn=btn(hintLabel(),()=>{hintLevel=Math.min(3,hintLevel+1);updateHint();hintBtn.textContent=hintLabel();hintBtn.disabled=hintLevel===3;hintBtn.setAttribute("aria-expanded",String(hintLevel>0));},"hint-button");hintBtn.disabled=hintLevel===3;hintBtn.setAttribute("aria-expanded",String(hintLevel>0));
 const check=btn(t("Zkontrolovat","Check"),submit,"primary");check.disabled=q.type==="choice"?selected===null:!input.value.trim();add(actions,hintBtn,check);add(box,actions);add(root,box);
 function result(ok,detail="",systemError=false){busy=false;header();feedback.hidden=false;feedback.className="feedback "+(ok?"good":"bad");feedback.textContent=(ok?t("✓ Správně. ","✓ Correct. ")+tr(q.why):systemError?t("Kontrolu se nepodařilo spustit. Zkus to znovu.","The grader could not run. Try again."):t("Nesprávně. Zkus to znovu.","Incorrect. Try again."))+(detail?"\n\n"+detail:"");if(!ok&&!systemError&&!state.review.includes(q.id)){state.review.push(q.id);save();}if(ok){checked=true;if(reviewMode)state.review=state.review.filter(id=>id!==q.id);award(q);if(l.questions.every(item=>state.solved.includes(item.id))&&!state.completed.includes(l.id)){state.completed.push(l.id);save();header();}choices.forEach(b=>b.disabled=true);if(input)input.disabled=true;check.textContent=t("Pokračovat →","Continue →");check.disabled=false;progress.value=step+1;check.onclick=next;}else{if(input)input.disabled=false;choices.forEach(b=>b.disabled=false);check.textContent=t("Zkontrolovat","Check");check.disabled=false;}check.focus();}
 async function submit(){if(checked||busy)return;if(q.type==="choice"){if(selected!==null)result(selected===q.answer);return;}answer=input.value;if(!answer.trim())return;if(q.type!=="code"){const ok=answer.trim()===q.answer;result(ok,ok?"":q.id==="01-01-g"?tr(q.hint):"");return;}
 busy=true;input.disabled=true;check.disabled=true;feedback.hidden=false;feedback.className="feedback";feedback.textContent=t("Spouštím Python…","Running Python…");const token=++runId;
 try{const r=await runPython(answer,q.grade,msg=>{if(token===runId)feedback.textContent=msg;});if(token!==runId)return;if(r.internalError){result(false,r.internalError,true);return;}result(r.ok===true,gradeFeedback(r));}catch(e){if(token!==runId)return;result(false,String(e.message||e),true);}
 }
 if(checked){feedback.hidden=false;feedback.className="feedback good";feedback.textContent=t("✓ Správně. ","✓ Correct. ")+tr(q.why);choices.forEach(b=>b.disabled=true);if(input)input.disabled=true;check.textContent=t("Pokračovat →","Continue →");check.disabled=false;check.onclick=next;}
}
function gradeFeedback(r){
 const messages={
  wrong_file:t("Obsah testovacího souboru není správný.","The test file content is incorrect."),
  wrong_state:t("Výstup je správný, ale požadovaná proměnná nemá správnou konečnou hodnotu.","The output is correct, but the required variable does not have the correct final value."),
  wrong_return:t("Výstup je správný, ale funkce nevrací správnou hodnotu při samostatném volání.","The output is correct, but the function does not return the correct value when called independently."),
  need_concept:t("Kód nepoužívá požadovaný programátorský prvek.","The code does not use a required programming construct."),
  need_multiplication:t("Použij operátor násobení *. Nestačí vypsat hotový výsledek.","Use the multiplication operator *. Printing a hard-coded answer is not enough."),
  need_price:t("Použij hodnotu proměnné price ve výpočtu, nikoli pevně zadanou cenu.","Use the value of the price variable in your calculation, not a hard-coded price."),
  need_print:t("Výsledek vypiš pomocí print().","Display the result with print()."),
  incorrect_output:t("Výstup neodpovídá očekávanému výsledku.","The output does not match the expected result."),
  not_general:t("Původní výsledek je správný, ale po změně vstupních hodnot řešení nefunguje.","The original result is correct, but the solution fails when the input values change."),
  python_error:t("Python při kontrole narazil na chybu.","Python encountered an error during grading.")
 };
 const parts=[];
 const output=value=>String(value??"").replace(/\r\n/g,"\n").replace(/\n$/,"")||t("(prázdný)","(empty)");
 if(!r.ok&&messages[r.reason])parts.push(messages[r.reason]);
 if(r.missing)parts.push(t("Chybí: ","Missing: ")+r.missing);
 if(r.reason==="wrong_file")parts.push(t("Zkontroluj soubor: ","Check file: ")+r.name);
 if(r.reason==="wrong_state")parts.push(t("Zkontroluj proměnnou: ","Check variable: ")+r.name);
 if(r.reason==="wrong_return")parts.push(t("Zkontroluj návratovou hodnotu funkce: ","Check the return value of: ")+r.name+"()"+(r.functionError?"\n"+r.functionError:""));
 if(r.error)parts.push(r.error);
 if(r.failedCase&&["incorrect_output","not_general","python_error"].includes(r.reason)){
  const c=r.failedCase;
  if(c.stdin)parts.push(t("Testovací vstup: ","Test input: ")+JSON.stringify(c.stdin));
  if(c.files)parts.push(t("Testovací soubory: ","Test files: ")+Object.keys(c.files).join(", "));
  if(c.inputs&&Object.keys(c.inputs).length){const py=v=>Array.isArray(v)?"["+v.map(py).join(", ")+"]":typeof v==="boolean"?(v?"True":"False"):JSON.stringify(v);parts.push(t("Testovací vstupy: ","Test inputs: ")+Object.entries(c.inputs).map(([key,value])=>key+" = "+py(value)).join(", "));}
  else if(c.price!==undefined)parts.push(t("Testovaná cena: ","Tested price: ")+c.price);
  else if(c.a!==undefined)parts.push(t("Testovaný výpočet: ","Tested calculation: ")+c.a+" × "+c.b);
  if(r.actual!==undefined)parts.push(t("Očekávaný výstup: ","Expected output: ")+c.expected+"\n"+t("Tvůj výstup: ","Your output: ")+output(r.actual));
 }
 if(r.ok)parts.push(t("Výstup:","Output:")+"\n"+output(r.out));
 if(Number.isInteger(r.passed)&&Number.isInteger(r.total))parts.push(t("Úspěšné testy: ","Tests passed: ")+r.passed+"/"+r.total);
 if(r.err&&r.ok)parts.push(r.err);
 return parts.join("\n\n");
}
function runPython(code,spec,status){return new Promise((resolve,reject)=>{let timer,settled=false;const w=new Worker(new URL("./python-worker.js?v=20261204-10",import.meta.url),{type:"module"});worker=w;function finish(err,r){if(settled)return;settled=true;clearTimeout(timer);w.terminate();if(worker===w)worker=null;if(err)reject(err);else resolve(r);}
timer=setTimeout(()=>finish(new Error(t("Načítání Pythonu překročilo limit. Zkus to znovu.","Python loading timed out. Try again."))),90000);
w.onerror=()=>finish(new Error(t("Python se nepodařilo načíst. Zkontroluj internet a podporu prohlížeče.","Python failed to load. Check your connection and browser support.")));
w.onmessage=({data})=>{if(data.ready){clearTimeout(timer);status(t("Python načten. Vyhodnocuji kód…","Python loaded. Evaluating code…"));timer=setTimeout(()=>finish(new Error(t("Program překročil 5 sekund. Zkontroluj například nekonečný cyklus.","Program exceeded 5 seconds. Check for an infinite loop."))),5000);}else finish(null,data);};w.postMessage({code,spec});});}
render();
