const $=i=>document.getElementById(i),shuf=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
const el=(t,txt,c,p)=>{const e=document.createElement(t);if(txt!=null)e.textContent=txt;if(c)e.className=c;(p||$('view')).append(e);return e};
const btn=(t,fn,p,c)=>{const b=el('button',t,c,p);b.onclick=()=>{sfx('click');fn({target:b})};return b};

// --- Web Audio Synthesizer (zero external assets) ---
let soundOn=true,actx=null;
try{soundOn=localStorage.getItem('cadesk_sfx')!=='0'}catch(e){}
function sfx(type){
  if(!soundOn)return;
  try{
    const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
    if(!actx)actx=new AC();
    if(actx.state==='suspended')actx.resume();
    const now=actx.currentTime;
    const tone=(freq,dur,delay=0,vol=0.07,wave='sine')=>{
      const o=actx.createOscillator(),g=actx.createGain();
      o.type=wave;o.frequency.setValueAtTime(freq,now+delay);
      g.gain.setValueAtTime(vol,now+delay);
      g.gain.exponentialRampToValueAtTime(0.001,now+delay+dur);
      o.connect(g);g.connect(actx.destination);
      o.start(now+delay);o.stop(now+delay+dur);
    };
    if(type==='ok'){tone(523.25,.12,0,.09);tone(659.25,.16,.09,.09);tone(783.99,.22,.18,.08)}
    else if(type==='no'){tone(220,.16,0,.08,'triangle');tone(165,.22,.12,.08,'triangle')}
    else if(type==='flip'){tone(440,.07,0,.04)}
    else if(type==='done'){tone(587.33,.15,0,.08);tone(783.99,.25,.14,.08)}
    else{tone(600,.04,0,.025)}
  }catch(e){}
}

// --- Multi-User Accounts & Progress Storage ---
let sub=window.SUB||'F',page='Home',tick,bt=0,bn=1,essayFilter='all',users=[],activeUser='Guest',stats={};
function loadUsers(){
  try{
    users=JSON.parse(localStorage.getItem('cadesk_users'))||['Guest'];
    if(!users.length)users=['Guest'];
    activeUser=localStorage.getItem('cadesk_active')||users[0];
    if(!users.includes(activeUser))activeUser=users[0];
    const key=activeUser==='Guest'?'cadesk':'cadesk_u_'+activeUser;
    stats=JSON.parse(localStorage.getItem(key))||{};
  }catch(e){users=['Guest'];activeUser='Guest';stats={}}
}
function save(k,v){
  stats[k]=v;
  try{
    const key=activeUser==='Guest'?'cadesk':'cadesk_u_'+activeUser;
    localStorage.setItem(key,JSON.stringify(stats));
  }catch(e){}
}
function switchUser(name){
  activeUser=name;
  try{localStorage.setItem('cadesk_active',name)}catch(e){}
  loadUsers();render();
}
function createUser(name){
  const clean=(name||'').trim().slice(0,24);
  if(!clean)return;
  if(!users.includes(clean))users.push(clean);
  try{localStorage.setItem('cadesk_users',JSON.stringify(users))}catch(e){}
  switchUser(clean);
}
loadUsers();

const pick=a=>a.filter(x=>x[0]==sub&&(!$('topic').value||x[1]==$('topic').value));
const gens=()=>G.filter(g=>{const q=g();return q[0]==sub&&(!$('topic').value||q[1]==$('topic').value)});
function make(g){const q=g(),lab={};q[4].forEach((v,i)=>lab[n(v)]=(q[6]||[])[i]);const right=n(q[3]),w=[...new Set(q[4].map(n))].filter(x=>x!=right);for(let k=1;w.length<3;k++){const x=n(q[3]+k*7);if(!w.includes(x))w.push(x)}return[q[0],q[1],q[2],[right,...w.slice(0,3)],q[5]+' = '+right,w.slice(0,3).map(x=>lab[x]||'This does not follow from the working shown.')]}
const pages={Home:'Home',Practice:'Topic questions',Drill:'Unlimited drill',Cards:'Flashcards',Essays:'Scenario essays',Bank:'Exam question bank',Mock:'Mock exam',Papers:'Past papers',Progress:'My progress',Account:'Account & Backup'};
function topics(){const t=$('topic');t.innerHTML='';el('option','All topics',null,t).value='';[...new Set([...Q,...F,...W].filter(x=>x[0]==sub).map(x=>x[1]))].forEach(x=>el('option',x,null,t))}
function go(p){page=p;render()}

function theory(topic,p,lbl){
  const k=(topic||'').replace('Extra: ',''),t=TH[MAP[k]||k];
  if(!t)return;
  const b=btn(lbl||'💚 Theory',()=>{d.hidden=!d.hidden;b.setAttribute('aria-expanded',!d.hidden)},p,'th'),d=el('div',null,'note',p);
  d.hidden=true;
  ['📘 The rule: ','🤔 Why we use this: ','⚠️ Exam trap: ','🪜 Exam approach: '].forEach((h,i)=>{if(t[i])el('p',h+t[i],null,d)});
}

function mcq(q,label,done){
  const b=el('div',null,'box');el('b',label+' · '+q[1],null,b);el('p',q[2],null,b);theory(q[1],b);
  const list=shuf(q[3]).map(o=>btn(o,e=>done(o==q[3][0],e.target,list,b),b,'opt'));
  return{b,list};
}

function mark(q,x,list,b){
  const ok=x&&x.textContent==q[3][0];
  sfx(ok?'ok':'no');
  list.forEach(y=>{y.disabled=true;y.classList.remove('on');if(y.textContent==q[3][0])y.classList.add('ok')});
  if(x&&!ok)x.classList.add('no');
  el('p',(ok?'🎉 Correct! ':'📝 Answer: '+q[3][0]+'. ')+'Why it is right: '+q[4],'note',b);
  if(q[5]){
    const d=el('div',null,'note',b);el('b','Why the other options are wrong',null,d);
    q[3].slice(1).forEach((o,i)=>el('p',(x&&x.textContent==o?'👉 ':'❌ ')+o+': '+q[5][i],null,d));
  }else{
    const k=q[1].replace('Extra: ',''),t=TH[MAP[k]||k];
    if(t)el('p','💡 Why distractors fail: '+t[2]+' Tap 💚 Theory above for the full rule and rationale.','note',b);
  }
}

function run(next,total){
  let i=0,score=0,streak=0;const missed=[];
  const step=()=>{
    $('view').innerHTML='';
    if(total&&i==total){
      sfx('done');
      el('h2',`You scored ${score} of ${total}`);
      btn('Try again',render);
      if(missed.length)btn('🔁 Retry the '+missed.length+' I missed',()=>run(j=>missed[j],missed.length),null,'on');
      return;
    }
    const q=next(i);
    if(total){const p=el('progress');p.max=total;p.value=i}else el('p',`Score ${score} of ${i}  🔥 Streak ${streak}`);
    mcq(q,'Question '+(i+1),(ok,x,list,b)=>{
      mark(q,x,list,b);
      if(ok){score++;streak++}else{streak=0;missed.push(q)}
      save('q|'+sub+'|'+q[1]+'|'+q[2],ok);
      i++;btn('Next question',step,b,'on');
    });
  };step();
}

function essay(w,prefix){
  const b=el('div',null,'box'),m=w[5];
  if(!m){
    el('b',`${w[1]} · ${w[2]} marks · ${Math.round(w[2]*1.8)} minutes`,null,b);el('p',w[3],null,b);theory(w[1],b);
    const t=el('textarea',null,null,b);t.setAttribute('aria-label','Your answer');t.value=stats['essay|'+w[3]]||'';t.oninput=()=>save('essay|'+w[3],t.value);
    const s=btn('Show model answer and marking guide',()=>{el('div',w[4],'ans-box',b);s.remove()},b);
    return;
  }
  const hdr=el('div',null,'row',b);
  if(m.paper)el('span',m.paper,'badge',hdr);
  if(m.section)el('span',m.section,'badge sec',hdr);
  el('span',`${w[2]} marks · ~${Math.round(w[2]*1.8)} min`,'badge ok',hdr);
  let qtick=null;
  const tbtn=btn(`⏱️ Start ${Math.round(w[2]*1.8)}m timer`,()=>{
    if(qtick){clearInterval(qtick);qtick=null;tbtn.textContent=`⏱️ Start ${Math.round(w[2]*1.8)}m timer`;return}
    const stop=Date.now()+Math.round(w[2]*1.8)*60000;
    const upd=()=>{const s=Math.max(0,Math.round((stop-Date.now())/1000));tbtn.textContent=`⏱️ ${Math.floor(s/60)}:${String(s%60).padStart(2,'0')} (stop)`;if(!s){clearInterval(qtick);qtick=null;sfx('done');tbtn.textContent='⏱️ Time up!'}};
    qtick=setInterval(upd,500);upd();
  },hdr);
  el('h2',`${prefix?prefix+' · ':''}${m.qno}: ${m.title||w[1]}`,null,b);
  el('p',w[1],'mut',b);
  const sc=el('div',null,null,b);sc.style.whiteSpace='normal';sc.innerHTML=w[3];
  theory(m.theoryKey||w[1],b,'💚 Theory: '+(m.theoryKey||w[1]));
  const ansPanels=[],scoreInputs=[],totEl=el('b','',null,b);
  const updTot=()=>{const sum=scoreInputs.reduce((a,inp)=>a+(parseFloat(inp.value)||0),0);totEl.textContent=`Self-marked score: ${sum} / ${w[2]} marks`};
  m.parts.forEach(p=>{
    const pq=el('div',null,'subq',b);
    const ph=el('div',null,null,pq);ph.style.whiteSpace='normal';ph.innerHTML=`<b>${p.id}</b> ${p.prompt} <span class="badge">${p.marks} marks</span>`;
    const ta=el('textarea',null,null,pq);ta.placeholder=`Write your answer for ${p.id} here (auto-saved)...`;ta.setAttribute('aria-label',`${m.qno} ${p.id}`);
    const skey=`essay|${sub}|${m.paper}|${m.qno}|${p.id}`;ta.value=stats[skey]||'';ta.oninput=()=>save(skey,ta.value);
    const row=el('div',null,'row',pq),ansDiv=el('div',null,null,pq);ansDiv.hidden=true;ansPanels.push(ansDiv);
    const ab=btn(`Show ${p.id} answer & explanation`,()=>{ansDiv.hidden=!ansDiv.hidden;ab.textContent=ansDiv.hidden?`Show ${p.id} answer & explanation`:`Hide ${p.id} answer & explanation`},row,'on');
    el('span','My marks: ','mut',row);
    const mi=el('input',null,'mark-in',row);mi.type='number';mi.min=0;mi.max=p.marks;mi.step='0.5';mi.setAttribute('aria-label',`Marks for ${p.id}`);
    const mkey=`mark|${sub}|${m.paper}|${m.qno}|${p.id}`;mi.value=stats[mkey]||'';mi.oninput=()=>{save(mkey,mi.value);updTot()};
    scoreInputs.push(mi);el('span',`/ ${p.marks}`,'mut',row);
    el('div','📝 Model Answer & Workings:\n'+p.answer,'ans-box',ansDiv);
    if(p.why)el('div','💡 Why we use this & common mistakes:\n'+p.why,'why-box',ansDiv);
  });
  const foot=el('div',null,'row',b);foot.style.marginTop='.8rem';
  let allShown=false;
  const allBtn=btn('Show all answers & explanations',()=>{allShown=!allShown;ansPanels.forEach(d=>d.hidden=!allShown);allBtn.textContent=allShown?'Hide all answers & explanations':'Show all answers & explanations'},foot);
  foot.append(totEl);updTot();
}

function clock(secs,end){
  const stop=Date.now()+secs*1000;
  const f=()=>{const s=Math.max(0,Math.round((stop-Date.now())/1000));$('timer').textContent=`⏱️ Time left ${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;if(!s){clearInterval(tick);sfx('done');end()}};
  tick=setInterval(f,500);f();
}

function runFullExamPaper(paperTitle,secA,secB){
  $('view').innerHTML='';
  const head=el('div',null,'box hero');head.style.whiteSpace='normal';
  head.innerHTML=`<h2>${paperTitle}</h2><p>Section A: All 5 questions compulsory (50 marks). Section B: Answer any 2 of 3 questions (50 marks). Total: 100 marks · 3 hours.</p>`;
  const ctr=el('div',null,'row',head);
  btn('⏱️ Start 15m Reading Timer',()=>clock(900,()=>$('timer').textContent='Reading time complete — begin writing!'),ctr);
  btn('⏱️ Start 3h Exam Timer',()=>clock(10800,()=>$('timer').textContent='⏰ 3 hours complete! Check your self-marked scores below.'),ctr,'on');
  btn('← Back',render,ctr);
  el('h2','SECTION A — Compulsory (50 marks)');
  secA.forEach((q,i)=>q&&essay(q,`A${i+1}`));
  el('h2','SECTION B — Answer any 2 of 3 questions (50 marks)');
  secB.forEach((q,i)=>q&&essay(q,`B${i+1}`));
}

function mock(){
  $('view').innerHTML='';document.body.classList.add('exam');
  const qs=shuf([...Q.filter(q=>q[0]==sub),...G.map(make).filter(q=>q[0]==sub)]).slice(0,15),ans=[];
  const ui=qs.map((q,i)=>mcq(q,'Question '+(i+1),(ok,x,list)=>{list.forEach(y=>y.classList.remove('on'));x.classList.add('on');ans[i]={ok,x}}));
  const done=btn('Submit section A',()=>{
    clearInterval(tick);done.remove();document.body.classList.remove('exam');sfx('done');
    let s=0;qs.forEach((q,i)=>{const a=ans[i];if(a&&a.ok)s++;mark(q,a&&a.x,ui[i].list,ui[i].b);save('q|'+sub+'|'+q[1]+'|'+q[2],!!(a&&a.ok))});
    $('timer').textContent=`Section A: ${s} of 15`;
    btn('Start section B (essays)',()=>{
      $('view').innerHTML='';const es=shuf(W.filter(w=>w[0]==sub)).slice(0,3);es.forEach(w=>essay(w));
      clock(Math.round(es.reduce((a,w)=>a+w[2]*1.8,0))*60,()=>$('timer').textContent='Time is up. Check the marking guides.');
    },null,'on');
  },null,'on');
  clock(1800,()=>done.click());
}

function examBank(){
  const list=T.filter(t=>t[0]==sub);bt%=list.length;const t=list[bt],[text,parts]=question(t,bn);
  const row=el('div',null,'row');list.forEach((x,i)=>btn(x[1],()=>{bt=i;bn=1;render()},row,i==bt?'on':''));
  const nav=el('div',null,'row box');const to=v=>{bn=Math.min(PER,Math.max(1,Math.round(v)||1));render()};
  btn('Previous',()=>to(bn-1),nav);const no=el('input',null,null,nav);no.type='number';no.min=1;no.max=PER;no.value=bn;no.setAttribute('aria-label','Question number');no.onchange=()=>to(no.value);
  btn('Next',()=>to(bn+1),nav,'on');btn('Random',()=>to(1+Math.random()*PER),nav);
  const b=el('div',null,'box');el('b',`${t[1]} · question ${bn} of ${PER} · ${t[2]} marks · ${Math.round(t[2]*1.8)} minutes`,null,b);el('p',text,null,b);theory(t[1],b);
  parts.forEach((q,i)=>{
    const d=el('div',null,null,b);el('p',`(${String.fromCharCode(97+i)}) ${q[0]}`,null,d);
    const r=el('div',null,'row',d),inp=el('input',null,null,r);inp.type='number';inp.step='any';inp.setAttribute('aria-label',q[0]);const out=el('p',null,null,d);
    btn('Check',()=>{
      const ok=inp.value!==''&&Math.abs(inp.value-q[1])<.02;
      sfx(ok?'ok':'no');save('q|'+sub+'|'+t[1]+'|bank_'+bn+'_'+i,ok);
      out.textContent=(ok?'🎉 Correct! ':'❌ Not correct. ')+`Answer ${q[1]}. Working: ${q[2]}`;
    },r);
  });
}

function renderSidebarAccount(){
  const aside=document.querySelector('aside');if(!aside)return;
  let box=$('acctBox');
  if(!box){box=el('div',null,'acct',aside);box.id='acctBox'}
  box.innerHTML='';
  el('b',`👤 ${activeUser}`,null,box);
  const r=el('div',null,'row',box);
  btn(soundOn?'🔊 Sound':'🔇 Muted',()=>{soundOn=!soundOn;try{localStorage.setItem('cadesk_sfx',soundOn?'1':'0')}catch(e){}renderSidebarAccount()},r);
  btn('⚙️ Account',()=>go('Account'),r);
}

function renderProgress(){
  const topicMap={};
  const allTopics=[...new Set([...Q,...W,...F].filter(x=>x[0]==sub).map(x=>x[1]))];
  allTopics.forEach(k=>topicMap[k]={ok:0,tot:0});
  let totalOk=0,totalTot=0;
  Object.entries(stats).forEach(([k,v])=>{
    if(typeof v!=='boolean')return;
    let topic=null;
    if(k.startsWith('q|'+sub+'|')){topic=k.split('|')[2]}
    else if(!k.startsWith('q|')&&!k.startsWith('essay|')&&!k.startsWith('mark|')){topic=k.split('|')[0]}
    if(!topic)return;
    if(!topicMap[topic])topicMap[topic]={ok:0,tot:0};
    topicMap[topic].tot++;totalTot++;
    if(v){topicMap[topic].ok++;totalOk++}
  });
  const essayDone=Object.entries(stats).filter(([k,v])=>k.startsWith('essay|'+sub+'|')&&String(v).trim().length>10).length;
  const pct=totalTot?Math.round((totalOk/totalTot)*100):0;

  // Summary cards
  const sg=el('div',null,'stat-grid');
  [['Attempted MCQs',totalTot,'Questions answered'],['Correct / Incorrect',`${totalOk} / ${totalTot-totalOk}`,'Right vs wrong ratio'],['Accuracy',`${pct}%`,pct>=75?'Exam ready':pct>=50?'Keep building':'Focus needed'],['Essays Practised',essayDone,'Sub-questions drafted']].forEach(([lbl,val,subt])=>{
    const c=el('div',null,'box',sg);el('span',lbl,'mut',c);el('div',val,'stat-num',c);el('span',subt,'mut',c);
  });

  // Topic breakdown
  el('h2','Topic Accuracy & Correct / Incorrect Ratio');
  const attempted=Object.entries(topicMap).filter(([,v])=>v.tot>0).sort((a,b)=>(a[1].ok/a[1].tot)-(b[1].ok/b[1].tot));
  if(!attempted.length){
    el('div','Answer some MCQs, Drills, or Exam Bank questions first — your accuracy ratio and personalised action plan will appear here!','box');
  }else{
    attempted.forEach(([k,v])=>{
      const r=Math.round((v.ok/v.tot)*100),cls=r>=75?'good':r>=50?'mid':'bad';
      const b=el('div',null,'box');b.style.whiteSpace='normal';
      const top=el('div',null,'row',b);top.style.justifyContent='space-between';
      el('b',k,null,top);
      el('span',`${v.ok} ✓ / ${v.tot-v.ok} ✗ (${r}%)`,'badge '+(r>=75?'ok':r>=50?'warn':'bad'),top);
      const p=el('progress',null,cls,b);p.max=v.tot;p.value=v.ok;
    });
  }

  // Diagnostic Report & Action Plan
  el('h2','📋 Diagnostic Report & Personalised Action Plan');
  const weak=attempted.filter(([,v])=>(v.ok/v.tot)<0.75);
  const unattempted=Object.entries(topicMap).filter(([,v])=>v.tot===0).slice(0,4);
  if(!weak.length&&!attempted.length){
    el('div','Start with Topic Questions or the December 2026 Past Paper to generate your diagnostic report.','plan-card');
  }else if(!weak.length){
    const pc=el('div',null,'plan-card good');
    el('b','🎉 Strong performance across all attempted topics (≥ 75% accuracy)!',null,pc);
    el('p','Next step: Sit a full 100-mark timed Mock Exam or December 2026 Past Paper to test exam-speed essay writing.',null,pc);
    btn('Go to Mock Exams',()=>go('Mock'),pc,'on');
  }else{
    weak.forEach(([k,v])=>{
      const r=Math.round((v.ok/v.tot)*100),isBad=r<50;
      const pc=el('div',null,'plan-card'+(isBad?'':' mid'));
      el('b',`${isBad?'🚨 Priority Fix':'⚠️ Needs Reinforcement'}: ${k} (${r}% — ${v.ok}/${v.tot} correct)`,null,pc);
      el('p',isBad?'Your accuracy is below 50%. Read the theory rule & exam traps first, then drill MCQs before attempting an essay.':'You have the basics (50–74%), but exam traps are costing marks. Review the theory trap note and practise a scenario essay.',null,pc);
      theory(k,pc,'📖 Review 💚 Theory');
      const act=el('div',null,'row',pc);
      if(Q.some(q=>q[0]==sub&&q[1]==k))btn('🎯 Drill MCQs',()=>{$('topic').value=k;go('Practice')},act,'on');
      if(W.some(w=>w[0]==sub&&w[1]==k))btn('📝 Practice Essay',()=>{$('topic').value=k;go('Essays')},act,'teal');
    });
  }
  if(unattempted.length){
    const pc=el('div',null,'plan-card mid');
    el('b','🧭 Unattempted Topics to Cover Next',null,pc);
    el('p','You have not tested these syllabus areas yet: '+unattempted.map(([k])=>k).join(', '),null,pc);
    const act=el('div',null,'row',pc);
    unattempted.forEach(([k])=>btn(k,()=>{$('topic').value=k;go('Practice')},act));
  }
}

function renderAccount(){
  el('h2','👤 Student Account & Progress Backup');
  const b1=el('div',null,'box');b1.style.whiteSpace='normal';
  el('b',`Signed in as: ${activeUser}`,null,b1);
  el('p','All your MCQ ratios, essay drafts, and self-marked scores are saved per profile in this browser.',null,b1);
  const sw=el('div',null,'row',b1);
  users.forEach(u=>btn(u===activeUser?`✓ ${u}`:u,()=>switchUser(u),sw,u===activeUser?'on':''));

  const b2=el('div',null,'box');b2.style.whiteSpace='normal';
  el('b','Create or Switch Profile',null,b2);
  const r2=el('div',null,'row',b2);r2.style.marginTop='.5rem';
  const inp=el('input',null,null,r2);inp.placeholder='Enter your name...';inp.setAttribute('aria-label','New account name');
  btn('Create & Sign In',()=>{if(inp.value.trim())createUser(inp.value)},r2,'on');

  const b3=el('div',null,'box');b3.style.whiteSpace='normal';
  el('b','Backup & Restore Progress (JSON)',null,b3);
  const r3=el('div',null,'row',b3);r3.style.marginTop='.5rem';
  btn('⬇️ Download Progress Backup',()=>{
    const blob=new Blob([JSON.stringify({user:activeUser,stats},null,2)],{type:'application/json'});
    const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`ca-study-desk-${activeUser}.json`;a.click();
  },r3,'teal');
  btn('🗑️ Reset Current Profile Stats',()=>{
    if(!confirm(`Clear all saved answers and scores for ${activeUser}?`))return;
    stats={};const key=activeUser==='Guest'?'cadesk':'cadesk_u_'+activeUser;
    try{localStorage.removeItem(key)}catch(e){}
    render();
  },r3);
}

function render(){
  document.body.classList.remove('exam');clearInterval(tick);$('timer').textContent='';$('view').innerHTML='';
  $('nav').innerHTML='';Object.entries(pages).forEach(([k,v])=>btn(v,()=>go(k),$('nav'),k==page?'on':''));
  renderSidebarAccount();
  $('subs').innerHTML='';
  if(window.SUB){const a=el('a','Change subject','btn',$('subs'));a.href='index.html';el('b',S[sub],null,$('subs'))}
  else [['F','Financial Reporting'],['M','Mgmt Accounting & Finance']].forEach(([k,v])=>btn(v,()=>{sub=k;topics();render()},$('subs'),k==sub?'on':''));
  $('topic').hidden=!['Practice','Drill','Cards','Essays'].includes(page);

  if(page=='Home'){
    const hero=el('div',null,'box hero');hero.style.whiteSpace='normal';
    const qn=Q.filter(x=>x[0]==sub).length,fn=F.filter(x=>x[0]==sub).length,wn=W.filter(x=>x[0]==sub).length;
    hero.innerHTML=`<h2>${S[sub]}</h2><p>Welcome, <b>${activeUser}</b>! Practise official-style CA Sri Lanka Corporate Level questions with full workings, why-wrong explanations, 2 full 100-mark Mock Exams, and instant <b>💚 Theory</b> guides.</p><div class="row"><span class="badge">${qn} MCQs</span><span class="badge">${fn} Flashcards</span><span class="badge">${wn} Full Exam Essays</span><span class="badge">2 Full 100m Mocks</span></div>`;
    const tg=el('div',null,'topic-grid');
    const names=[...new Set([...Q,...W,...F].filter(x=>x[0]==sub).map(x=>x[1]))].sort();
    names.forEach(t=>{const c=el('div',null,'box',tg);el('b',t,null,c);const r=el('div',null,'row',c);[['Practice','MCQs',Q],['Essays','Essays',W],['Cards','Flashcards',F]].forEach(([k,label,d])=>{const num=d.filter(x=>x[0]==sub&&x[1]==t).length;if(num)btn(`${label} (${num})`,()=>{$('topic').value=t;go(k)},r)})});
  }
  if(page=='Practice'){const d=shuf(pick(Q));if(d.length)run(i=>d[i],d.length);else el('p','No fixed questions for this topic yet. Try the drill or essays.')}
  if(page=='Drill'){const g=gens();if(g.length)run(()=>make(shuf(g)[0]));else el('p','No calculation drill for this topic. Try flashcards or essays.')}
  if(page=='Cards'){const d=shuf(pick(F));if(!d.length){el('p','No cards for this topic yet. Choose another topic.');return}let i=0,back=false;const count=el('p'),c=btn('',()=>{back=!back;sfx('flip');show()},null,'flip'),row=el('div',null,'row'),th=el('div');const show=()=>{count.textContent=`Card ${i+1} of ${d.length}. Tap to flip.`;c.textContent=d[i][back?3:2];c.classList.toggle('back',back);th.innerHTML='';theory(d[i][1],th)};const move=s=>{i=(i+s+d.length)%d.length;back=false;show()};btn('Previous',()=>move(-1),row);btn('Next',()=>move(1),row,'on');show()}
  if(page=='Essays'){const fr=el('div',null,'row');[['all','All essays'],['dec2026','Dec 2026 Past Paper'],['bank','Practice Bank'],['secA','Section A (10m)'],['secB','Section B (25m)'],['prac','Practice Paper']].forEach(([k,lbl])=>btn(lbl,()=>{essayFilter=k;render()},fr,essayFilter==k?'on':''));let d=pick(W);if(essayFilter=='dec2026')d=d.filter(x=>x[5]&&x[5].paper=='December 2026');if(essayFilter=='bank')d=d.filter(x=>x[5]&&x[5].paper=='Practice Bank');if(essayFilter=='secA')d=d.filter(x=>x[5]&&x[5].section=='Section A');if(essayFilter=='secB')d=d.filter(x=>x[5]&&x[5].section=='Section B');if(essayFilter=='prac')d=d.filter(x=>x[5]&&x[5].paper=='Practice Paper');d.forEach(w=>essay(w));if(!d.length)el('p','No essay matches this filter/topic. Try All topics or All essays.')}
  if(page=='Bank')examBank();
  if(page=='Mock'){
    const list=(typeof MOCKS!=='undefined'&&MOCKS[sub])||[];
    list.forEach(mk=>{
      const c=el('div',null,'box');c.style.whiteSpace='normal';
      const top=el('div',null,'row',c);el('span',mk.badge,'badge sec',top);el('span','100 Marks · 3 Hours','badge ok',top);
      el('h2',mk.title,null,c);el('p',mk.subtitle,'mut',c);
      btn('🚀 Start Full 100-Mark Mock Exam',()=>runFullExamPaper(mk.title,mk.secA,mk.secB),c,'on');
    });
    const quick=el('div',null,'box');quick.style.whiteSpace='normal';
    el('h2','Quick Speed Mock (15 MCQs + 3 Essays)',null,quick);
    el('p','Section A: 15 random MCQs in 30 minutes. Section B: 3 scenario essays, self-marked.',null,quick);
    btn('Start Quick Speed Mock',mock,quick,'teal');
    if(sub=='M'){const l=el('a','Open standalone CL-25-2 Paper 1','btn',el('p',null,null,quick));l.href='mock-cl25-2-paper1.html'}
  }
  if(page=='Papers'){
    el('p','Attempt full 100-mark interactive past-paper simulations directly inside CA Study Desk, or open the official CA Sri Lanka PDF/link.');
    let year;
    P.filter(p=>p[1]==sub).sort((a,b)=>b[0]-a[0]).forEach(p=>{
      if(p[0]!=year){year=p[0];el('h2',year)}
      const card=el('div',null,'box');card.style.whiteSpace='normal';
      const r=el('div',null,'row',card);r.style.justifyContent='space-between';
      el('b',p[2],null,r);
      const btns=el('div',null,'row',r);
      btn('📝 Attempt Inside Website',()=>{
        const isDec2026=p[2].includes('December 2026');
        const poolA=W.filter(w=>w[0]==sub&&w[2]==10),poolB=W.filter(w=>w[0]==sub&&w[2]==25);
        const secA=isDec2026?poolA.filter(w=>w[5]&&w[5].paper=='December 2026'):shuf(poolA).slice(0,5);
        const secB=isDec2026?poolB.filter(w=>w[5]&&w[5].paper=='December 2026'):shuf(poolB).slice(0,3);
        runFullExamPaper(`${p[2]} — Interactive Past Paper`,secA,secB);
      },btns,'on');
      const a=el('a','🔗 Open on CA Sri Lanka Site','btn teal',btns);a.href=p[3];a.target='_blank';a.rel='noopener';
    });
    const a=el('a','All years on the CA Sri Lanka site','btn main',el('p'));a.href='https://www.casrilanka.com/casl/index.php?option=com_content&id=684';a.target='_blank';
  }
  if(page=='Progress')renderProgress();
  if(page=='Account')renderAccount();
}

$('topic').onchange=render;topics();render();
document.addEventListener('keydown',e=>{if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||!'1234'.includes(e.key))return;const o=[...document.querySelectorAll('.opt')].filter(x=>!x.disabled);if(o[e.key-1])o[e.key-1].click()});
