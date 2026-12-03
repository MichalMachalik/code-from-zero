import {lessons,roadmap} from "./course.js";
const KEY="cfz-progress-v1";
const defaults=()=>({lang:"cs",solved:[],completed:[],dates:[]});
let state=defaults(), storageOK=true;
try{const saved=JSON.parse(localStorage.getItem(KEY)||"null");if(saved&&Array.isArray(saved.solved)&&Array.isArray(saved.completed)&&Array.isArray(saved.dates)){state={lang:saved.lang==="en"?"en":"cs",solved:[...new Set(saved.solved)],completed:[...new Set(saved.completed)],dates:[...new Set(saved.dates)]};}}catch{storageOK=false;}
const root=document.querySelector("#app");
let active=null,step=0,selected=null,answer="",hintOpen=false,checked=false,busy=false,worker=null,runId=0;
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
function header(){document.documentElement.lang=state.lang;document.querySelector("#skip").textContent=t("Přejít k obsahu","Skip to content");document.querySelector("#xp").textContent="⚡ "+xp()+" XP";document.querySelector("#streak").textContent="🔥 "+streak()+" "+t("dní v řadě","day streak");for(const lang of ["cs","en"])document.querySelector("#"+lang).setAttribute("aria-pressed",String(state.lang===lang));document.querySelector("#copyright").textContent="© 2026 MichalMachalik · "+t("Všechna práva vyhrazena","All rights reserved");document.querySelector("#terms").textContent=t("Podmínky použití","Terms of use");document.querySelector("#terms").href="terms.html?lang="+state.lang;}
for(const lang of ["cs","en"])document.querySelector("#"+lang).onclick=()=>{if(busy)return;state.lang=lang;save();render();};
const unlocked=i=>i===0||state.completed.includes(lessons[i-1].id);
function render(){header();root.replaceChildren();if(active===null)home();else if(step<0)intro();else if(step>=lessons[active].questions.length)complete();else game();}
function home(){
 const hero=el("section","hero");add(hero,p(t("INTERAKTIVNÍ AKADEMIE · v0.1","INTERACTIVE ACADEMY · v0.1"),"eyebrow"),h("h1",t("Každý řádek tě posune dál.","Every line takes you further.")),p(t("Od úplných základů po pokročilé softwarové inženýrství. Řeš výzvy, piš skutečný kód a odemykej nové lekce.","From absolute beginner to advanced software engineering. Solve challenges, write real code and unlock new lessons."),"lead"));
 const next=lessons.findIndex((l,i)=>unlocked(i)&&!state.completed.includes(l.id));add(hero,btn(t("Pokračovat ve výuce","Continue learning"),()=>start(next===-1?0:next),"primary"));add(root,hero);
 if(!storageOK)add(root,p(t("Prohlížeč nepovolil trvalé uložení postupu. Po zavření stránky se může ztratit.","Persistent storage is unavailable. Progress may be lost when you close the page."),"muted"));
 add(root,h("h2",t("Tvoje výuková cesta","Your learning path")),p(t("Hotové lekce můžeš kdykoli opakovat. Za stejnou úlohu se XP nepřičítají znovu.","Replay completed lessons anytime. Repeated answers do not earn duplicate XP."),"muted"));
 const track=el("section","track");
 lessons.forEach((l,i)=>{const done=state.completed.includes(l.id),open=unlocked(i),card=el("article","lesson-card"+(done?" done":"")),orb=el("span","orb",done?"✓":open?String(i+1):"🔒"),info=el("div","info"),b=btn(done?t("Opakovat","Replay"):open?t("Hrát","Play"):t("Zamčeno","Locked"),()=>start(i),open&&!done?"primary":"");b.disabled=!open;add(info,h("h3",l.id+" · "+tr(l.title)),p(tr(l.desc),"muted"),p(l.questions.filter(q=>state.solved.includes(q.id)).length+"/"+l.questions.length+" "+t("výzev","challenges"),"muted"));add(card,orb,info,b);add(track,card);});add(root,track);
 add(root,h("h2",t("Celá akademie · 11 úrovní","Full academy · 11 levels")),p(t("První tři lekce jsou dostupné, ostatní oblasti jsou plánované. Pokročilé specializace na sebe nemusí všechny navazovat lineárně.","The first three lessons are available; other areas are planned. Advanced specialties need not all be taken linearly."),"muted"));const grid=el("section","grid");
 roadmap.forEach(r=>add(grid,add(el("article","card"),el("span","num",r[0]+" · "+(r[0]==="00"||r[0]==="01"?t("ROZPRACOVÁNO","IN PROGRESS"):t("PLÁNOVÁNO","PLANNED"))),h("h3",r[state.lang==="cs"?1:2]),p(r[state.lang==="cs"?3:4],"muted"))));add(root,grid,p(t("Bez účtu: postup se ukládá jen v tomto prohlížeči. Python se při první programovací výzvě načte z externí CDN a spouští se lokálně.","No account: progress is stored only in this browser. Python loads from an external CDN on the first coding challenge and runs locally."),"muted"));
}
function start(i){if(!unlocked(i))return;active=i;step=-1;resetQuestion();render();root.focus();}
function intro(){
 const l=lessons[active],box=el("section","game");
 const notes={
 "00-01":{cs:["Program je soubor instrukcí. Hardware je fyzická část počítače, software jsou programy a data.","Algoritmus je přesný postup k řešení problému. Pseudokód ho popisuje srozumitelně, bez pravidel konkrétního jazyka.","Kalkulačka přijme čísla (vstup), provede výpočet (zpracování) a zobrazí výsledek (výstup)."],en:["A program is a set of instructions. Hardware is the physical part of a computer; software consists of programs and data.","An algorithm is a precise procedure for solving a problem. Pseudocode describes it without the rules of a specific language.","A calculator receives numbers (input), performs a calculation (processing), and displays the result (output)."],example:"a = 2\nb = 3\nOUTPUT a + b  → 5"},
 "01-01":{cs:["Python je programovací jazyk. Funkce print() vypisuje hodnotu do výstupu.","Text v uvozovkách je řetězec. Čísla a výrazy bez uvozovek může Python počítat. Hvězdička * znamená násobení."],en:["Python is a programming language. The print() function displays a value in the output.","Text inside quotation marks is a string. Python can calculate numbers and expressions without quotes. The asterisk * means multiplication."],example:'print("Hello")\nprint(2 + 3)\n# Output:\n# Hello\n# 5'},
 "01-02":{cs:["Přiřazení = spojí jméno proměnné s hodnotou. Operátor == naopak testuje rovnost.","Hodnotu můžeš použít ve výrazu a novou hodnotu přiřadit stejnému jménu."],en:["Assignment with = associates a variable name with a value. The == operator instead tests equality.","You can use the value in an expression and assign a new value to the same name."],example:"points = 4\npoints = points + 2\nprint(points)\n# 6"}
 };
 const n=notes[l.id];add(box,btn("✕ "+t("Mapa","Map"),leave),p(l.id+" · "+t("MINILEKCE","MINI LESSON"),"eyebrow"),h("h1",tr(l.title)),p(tr(l.desc),"lead"));
 if(n){n[state.lang].forEach(x=>add(box,p(x)));add(box,add(el("pre"),el("code","",n.example)));}
 const done=state.completed.includes(l.id),first=l.questions.findIndex(q=>!state.solved.includes(q.id));
 add(box,p(l.questions.length+" "+t("krátkých výzev","short challenges"),"muted"),btn(!done&&first>0?t("Navázat na rozpracované","Resume challenges"):t("Jdeme na výzvy","Start challenges"),()=>{step=!done&&first>=0?first:0;resetQuestion();render();root.focus();},"primary"));add(root,box);
}
function resetQuestion(){selected=null;answer="";hintOpen=false;checked=false;busy=false;}
function leave(){runId++;if(worker){worker.terminate();worker=null;}active=null;resetQuestion();render();root.focus();}
function award(q){if(!state.solved.includes(q.id))state.solved.push(q.id);const day=localDay(new Date());if(!state.dates.includes(day))state.dates.push(day);save();header();}
function next(){step++;resetQuestion();if(step>=lessons[active].questions.length&&!state.completed.includes(lessons[active].id)){state.completed.push(lessons[active].id);save();}render();root.focus();}
function complete(){const l=lessons[active],box=el("section","game");add(box,p("✓ "+t("LEKCE DOKONČENA","LESSON COMPLETE"),"eyebrow"),h("h1",t("Výborně!","Great work!")),p(tr(l.title)+" · "+l.questions.length+"/"+l.questions.length+" "+t("výzev","challenges")),p(t("XP a odemčené lekce jsou uložené v tomto prohlížeči, pokud dovoluje ukládání.","XP and unlocked lessons are saved in this browser when storage is available."),"muted"));const actions=el("div","actions");add(actions,btn(t("Mapa výuky","Learning path"),leave),btn(active+1<lessons.length?t("Další lekce","Next lesson"):t("Zopakovat lekci","Replay lesson"),()=>start(active+1<lessons.length?active+1:active),"primary"));add(box,actions);add(root,box);}
function game(){
 const l=lessons[active],q=l.questions[step],box=el("section","game"),top=el("div","game-top"),progress=el("progress");progress.max=l.questions.length;progress.value=step;progress.setAttribute("aria-label",t("Postup lekce","Lesson progress"));add(top,btn("✕ "+t("Mapa","Map"),leave),progress,el("span","stat",String(step+1)+"/"+l.questions.length));add(box,top,p(l.id+" · "+t("VÝZVA","CHALLENGE"),"eyebrow"),h("h1",tr(l.title)),p(tr(q.prompt),"question"));
 const typeLabel={choice:t("Vyber odpověď","Choose an answer"),fill:t("Doplň kód","Fill in the code"),predict:t("Předpověz výstup","Predict the output"),code:t("Napiš Python","Write Python")};add(box,p(typeLabel[q.type],"muted"));
 if(q.code)add(box,add(el("pre"),el("code","",q.code)));
 let input=null,choices=[];
 if(q.type==="choice"){const list=el("div","choices");q.options.forEach((opt,i)=>{const b=btn(tr(opt),()=>{if(checked||busy)return;selected=i;choices.forEach((x,j)=>{x.classList.toggle("selected",i===j);x.setAttribute("aria-pressed",String(i===j));});check.disabled=false;},"choice"+(selected===i?" selected":""));b.setAttribute("aria-pressed",String(selected===i));choices.push(b);add(list,b);});add(box,list);}
 else{const lab=el("label","",q.type==="code"?t("Editor Pythonu","Python editor"):t("Tvoje odpověď","Your answer"));lab.htmlFor="answer";input=el(q.type==="code"?"textarea":"input");input.id="answer";if(q.type!=="code")input.type="text";input.autocomplete="off";input.spellcheck=false;input.value=answer||q.starter||"";input.addEventListener("input",()=>{answer=input.value;check.disabled=busy||!input.value.trim();});add(box,lab,input);if(q.type==="code")add(box,p(t("Python běží lokálně v samostatném vlákně. První načtení vyžaduje internet; zkoušej jen vlastní důvěryhodný kód.","Python runs locally in a separate worker. First load needs internet; run only your own trusted code."),"muted"));}
 const hint=el("div","hint",tr(q.hint));hint.hidden=!hintOpen;add(box,hint);
 const feedback=el("div","feedback");feedback.hidden=true;feedback.setAttribute("role","status");feedback.setAttribute("aria-live","polite");add(box,feedback);
 const actions=el("div","actions"),hintBtn=btn(t("💡 Nápověda","💡 Hint"),()=>{hintOpen=!hintOpen;hint.hidden=!hintOpen;hintBtn.setAttribute("aria-expanded",String(hintOpen));});hintBtn.setAttribute("aria-expanded",String(hintOpen));
 const check=btn(t("Zkontrolovat","Check"),submit,"primary");check.disabled=q.type==="choice"?selected===null:!input.value.trim();add(actions,hintBtn,check);add(box,actions);add(root,box);
 function result(ok,detail=""){busy=false;header();feedback.hidden=false;feedback.className="feedback "+(ok?"good":"bad");feedback.textContent=(ok?t("Správně! ","Correct! ")+tr(q.why):t("Zkus to znovu.","Try again."))+(detail?"\n\n"+detail:"");if(ok){checked=true;award(q);if(l.questions.every(item=>state.solved.includes(item.id))&&!state.completed.includes(l.id)){state.completed.push(l.id);save();header();}choices.forEach(b=>b.disabled=true);if(input)input.disabled=true;check.textContent=t("Pokračovat →","Continue →");check.onclick=next;}else{if(input)input.disabled=false;choices.forEach(b=>b.disabled=false);check.textContent=t("Zkontrolovat","Check");check.disabled=false;}check.focus();}
 async function submit(){if(checked||busy)return;if(q.type==="choice"){if(selected!==null)result(selected===q.answer);return;}answer=input.value;if(!answer.trim())return;if(q.type!=="code"){result(answer.trim()===q.answer);return;}
 busy=true;input.disabled=true;check.disabled=true;feedback.hidden=false;feedback.className="feedback";feedback.textContent=t("Spouštím Python…","Running Python…");const token=++runId;
 try{const r=await runPython(answer,msg=>{if(token===runId)feedback.textContent=msg;});if(token!==runId)return;if(r.error){result(false,r.error);return;}const actual=(r.out||"").replace(/\r\n/g,"\n").trimEnd();result(actual===q.answer,t("Výstup:","Output:")+"\n"+(actual||t("(prázdný)","(empty)"))+(r.err?"\n"+r.err:""));}catch(e){if(token!==runId)return;result(false,String(e.message||e));}
 }
 if(checked){feedback.hidden=false;feedback.className="feedback good";feedback.textContent=t("Správně! ","Correct! ")+tr(q.why);choices.forEach(b=>b.disabled=true);if(input)input.disabled=true;check.textContent=t("Pokračovat →","Continue →");check.disabled=false;check.onclick=next;}
}
function runPython(code,status){return new Promise((resolve,reject)=>{let timer,settled=false;const w=new Worker(new URL("./python-worker.js",import.meta.url),{type:"module"});worker=w;function finish(err,r){if(settled)return;settled=true;clearTimeout(timer);w.terminate();if(worker===w)worker=null;if(err)reject(err);else resolve(r);}
timer=setTimeout(()=>finish(new Error(t("Načítání Pythonu překročilo limit. Zkus to znovu.","Python loading timed out. Try again."))),90000);
w.onerror=()=>finish(new Error(t("Python se nepodařilo načíst. Zkontroluj internet a podporu prohlížeče.","Python failed to load. Check your connection and browser support.")));
w.onmessage=({data})=>{if(data.ready){clearTimeout(timer);status(t("Python načten. Vyhodnocuji kód…","Python loaded. Evaluating code…"));timer=setTimeout(()=>finish(new Error(t("Program překročil 5 sekund. Zkontroluj například nekonečný cyklus.","Program exceeded 5 seconds. Check for an infinite loop."))),5000);}else finish(null,data);};w.postMessage({code});});}
render();
