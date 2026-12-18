// ===== Set B, make it stick: draw your own picture, comic strips, teach it back, pawn skeletons, night watch =====
// your own picture and voice replace ours for that lesson
const STK='🚗 🥫 🧱 🐉 🔥 👑 ⚔️ 🎩 🧲 🎯 🍳 ➕ 🐴 🏰 💣 🪓 🧨 🎪 🦁 🐍 🦅 🐟 🍰 🍕 🎈 🚀 ⚓ 🔔 💎 🕰️ 🧀 🍌 🐸 👻 🎺 🌋'.split(' ');
{const g0=Mn.get.bind(Mn);Mn.get=function(key){const m=g0(key),o=(ST.myMn||{})[key];return m&&o?Object.assign({},m,{l:o.l||m.l,p:o.p&&o.p.length?o.p:m.p,x:o.x||m.x}):m}}
{const u0=Reader.url.bind(Reader);Reader.url=function(key){const r=LS.get('myrec',{})[key];return r||u0(key)}}
const Draw={
 key(){if(M&&M.id){const k=M===Modes.lesson?'o':M===Modes.plan?'p':M===Modes.ending?'e':null;if(k)return k+'-'+M.id}return 'o-'+(LS.get('last-o',null)||nextId('o'))},
 open(key){use('draw');key=key||this.key();const it=Mn.item(key),cur=Mn.get(key)||{l:'',p:[]},o=(ST.myMn||{})[key]||{};let pick=(o.p&&o.p.length?o.p:[]).slice();const rec=LS.get('myrec',{})[key];
  const render=b=>{const my=ST.myMn=ST.myMn||{},keep=my[key];my[key]={l:$('#dwl',b)?$('#dwl',b).value:(o.l||''),p:pick};$('#dwst',b).innerHTML=Mn.html(key);if(keep)my[key]=keep;else delete my[key];$$('.stk',b).forEach(s=>s.setAttribute('aria-pressed',String(pick.includes(s.dataset.e))))};
  Sheet.open('Draw your own',`<p class="note"><b>${esc(it?it.t:'This lesson')}</b>. The picture you make yourself sticks best. Choose up to three stickers, write your own silly sentence, and record it in your own voice if you like.</p><div id="dwst"></div>
<label for="dwl">Your sentence</label><textarea id="dwl" rows="3">${esc(o.l||cur.l||'')}</textarea>
<h3>Stickers · tap up to three</h3><div class="stks">${STK.map(e=>`<button type="button" class="stk" data-e="${e}" aria-label="Sticker ${e}" aria-pressed="false">${e}</button>`).join('')}</div>
<div class="row"><button type="button" class="btn plain" data-x="rec">${ic('mic')} ${rec?'Record again':'Record my voice'}</button>${rec?`<button type="button" class="btn plain" data-x="play">${ic('play')} Play mine</button>`:''}<button type="button" class="btn" data-x="save">${ic('check')} Save</button></div>${o.l||rec?`<div class="row"><button type="button" class="btn plain" data-x="reset">Go back to the app's picture</button></div>`:''}<p class="note">Your picture replaces ours on this lesson, on this device.</p>`,b=>{render(b);
   b.onclick=async e=>{const s=e.target.closest('.stk'),x=e.target.closest('[data-x]');if(s){const v=s.dataset.e;pick=pick.includes(v)?pick.filter(z=>z!==v):[...pick,v].slice(-3);render(b);return}if(!x)return;ac();const a=x.dataset.x;
    if(a==='save'){const l=$('#dwl',b).value.trim();(ST.myMn=ST.myMn||{})[key]={l,p:pick};saveST();toast('Saved. Your picture opens this lesson from now on.');Sheet.close()}
    else if(a==='reset'){if(ST.myMn)delete ST.myMn[key];const r=LS.get('myrec',{});delete r[key];LS.set('myrec',r);saveST();toast('The app\'s picture is back.');Sheet.close()}
    else if(a==='play')Reader.one('mn-'+key);
    else if(a==='rec'){const url=await Rec.take(x,12);if(url){const r=LS.get('myrec',{});r['mn-'+key]=url;try{LS.set('myrec',r);toast('Recorded. It plays when the lesson opens.')}catch(err){toast('There is no room left to keep that recording.')}}}}})}
};
// a short voice recording, kept on the device as a data address
const Rec={on:null,
 async take(btn,secs){if(this.on){this.on.stop();return null}if(!navigator.mediaDevices||!window.MediaRecorder){toast('Recording is not available in this browser.');return null}
  let st;try{st=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){toast('The microphone was not allowed.');return null}
  return new Promise(res=>{const ch=[],mr=new MediaRecorder(st);this.on=mr;const lab=btn.innerHTML;btn.innerHTML=ic('stop')+' Stop';mr.ondataavailable=e=>{if(e.data.size)ch.push(e.data)};
   mr.onstop=()=>{st.getTracks().forEach(t=>t.stop());this.on=null;btn.innerHTML=lab;const bl=new Blob(ch,{type:mr.mimeType||'audio/webm'});const fr=new FileReader();fr.onload=()=>res(fr.result);fr.onerror=()=>res(null);fr.readAsDataURL(bl)};
   mr.start();setTimeout(()=>{if(mr.state==='recording')mr.stop()},secs*1000)})}
};
// ---- Comic Strip: one opening, six panels in order ----
const Comic={
 panels(id){const it=DATA.openings.items[id],g=new Chess(),out=[];let prev=null;for(let i=0;i<Math.min(12,it.m.length);i+=2){const fen=g.fen(),m1=g.move(it.m[i]);if(!m1)break;const e1=explain(fen,m1,prev);prev=m1;let m2=null,e2=null;if(it.m[i+1]){const f2=g.fen();m2=g.move(it.m[i+1]);if(m2){e2=explain(f2,m2,m1);prev=m2}}
   const key=(it.s==='b'&&m2)?m2:m1,ex=(it.s==='b'&&m2)?e2:e1;out.push({n:i/2+1,label:`${i/2+1}. ${m1.san}${m2?' '+m2.san:''}`,pc:key.piece,c:key.color,cap:(ex&&ex.text)||moveWords(key)+'.',ms:[m1,m2].filter(Boolean)})}return out},
 html(id){const P=this.panels(id),mn=Mn.get('o-'+id),bg=['#f2b830','#7fc8a9','#8fb8ed','#e7a6c0','#f08a5d','#f2b830'];
  return `<div class="cstrip">${P.map((p,i)=>`<div class="cpan" style="background:${bg[i%6]}"><b class="cmv">${esc(p.label)}</b><div class="cart" aria-hidden="true">${i===P.length-1&&mn&&mn.p?Mn.badge('o-'+id):`<svg class="mact ${p.c}" viewBox="0 0 100 100"><use href="#c-${p.pc}"/></svg>`}${i===P.length-1&&mn&&mn.x?`<em class="cfx">${esc(mn.x)}</em>`:''}</div><p>${esc(p.cap)}</p></div>`).join('')}</div>`},
 open(id){use('comic');id=id||(M===Modes.lesson&&M.id)||LS.get('last-o',null)||'italian';const it=DATA.openings.items[id];const ids=ORD.o();
  Sheet.open('Comic Strip',`<p class="note"><b>${esc(it.t)}</b>. One opening, up to six panels, in order. Each panel cues the next move.</p>${this.html(id)}<div class="row"><button type="button" class="btn plain" data-x="read">${ic('speaker')} Read it to me</button><button type="button" class="btn" data-x="play">${ic('play')} Play it</button></div><div class="row"><button type="button" class="btn plain" data-x="prev">${ic('prev')} Previous</button><button type="button" class="btn plain" data-x="next">Next opening ${ic('next')}</button><button type="button" class="btn plain" data-x="print">Print</button></div>`,b=>{
   b.onclick=async e=>{const x=e.target.closest('[data-x]');if(!x)return;ac();const a=x.dataset.x;
    if(a==='read'){const P=this.panels(id);for(const p of P)for(const m of p.ms){await Voice.say(moveKeys(m),true)}}
    else if(a==='play'){Sheet.close();go('lesson',{id})}else if(a==='print')printHTML(it.t,this.html(id))
    else{const i=ids.indexOf(id);this.open(ids[(i+(a==='next'?1:ids.length-1))%ids.length])}}})}
};
// ---- Teach It Back: say why a move is played ----
const Teach={
 pool(){if(this.P)return this.P;const out=[];for(const id in DATA.openings.items){const it=DATA.openings.items[id],g=new Chess();let prev=null;it.m.forEach((s,i)=>{const fen=g.fen(),m=g.move(s);if(!m)return;const ex=explain(fen,m,prev);prev=m;if(ex.text&&i>=1)out.push({id,i,fen,san:m.san,c:m.color,text:ex.text,mine:m.color===it.s})})}return this.P=out},
 ask(id){const P=this.pool(),mine=P.filter(p=>p.id===id&&p.mine&&p.text.length>12);const q=mine.length?mine[Math.floor(Math.random()*mine.length)]:P[Math.floor(Math.random()*P.length)];
  const wrong=[];let n=0;while(wrong.length<2&&n++<200){const o=P[Math.floor(Math.random()*P.length)];if(o.text!==q.text&&!wrong.includes(o.text)&&o.text.split(' ')[0]!==q.text.split(' ')[0])wrong.push(o.text)}
  return {q,opts:[q.text,...wrong].sort(()=>Math.random()-.5)}},
 open(id){use('teach');id=id||(M===Modes.lesson&&M.id)||LS.get('last-o',null)||'italian';const it=DATA.openings.items[id],T=ST.teach=ST.teach||{},r=T[id]||(T[id]={right:0,n:0});const Q=this.ask(id),g=new Chess(Q.q.fen),mv=g.move(Q.q.san);
  Sheet.open('Teach It Back',`<div class="tbq">${Cards.dia(Q.q.fen,it.s==='b')}<div><p class="tbub">Master, why do we play ${esc(moveWords(mv).toLowerCase())}?</p><small>${esc(it.t)} · your apprentice asks</small></div></div><h3>Pick the real reason</h3><div id="tbo">${Q.opts.map((t,i)=>`<button type="button" class="item tbo" data-i="${i}"><span>${esc(t)}</span></button>`).join('')}</div><p class="note" id="tba"></p>
<div class="row"><button type="button" class="btn plain" data-x="rec">${ic('mic')} Explain it in my own words</button><button type="button" class="btn" data-x="next">Next question</button></div><p class="note">Right so far on this opening: ${r.right} of ${r.n}.</p>`,b=>{let done=false;
   b.onclick=async e=>{const o=e.target.closest('.tbo'),x=e.target.closest('[data-x]');if(o&&!done){done=true;const ok=Q.opts[+o.dataset.i]===Q.q.text;r.n++;if(ok)r.right++;saveST();o.classList.add(ok?'right':'wrong');$$('.tbo',b).forEach(z=>{if(Q.opts[+z.dataset.i]===Q.q.text)z.classList.add('right')});$('#tba',b).innerHTML=`<b>${ok?'Yes.':'Not that one.'}</b> ${esc(Q.q.text)}`;ok?SFX.pop():SFX.bad();return}
    if(!x)return;ac();if(x.dataset.x==='next')this.open(id);else{const u=await Rec.take(x,20);if(u){const a=new Audio(u);a.play().catch(()=>{});toast('Here is your explanation. Did it say why?')}}}})}
};
// ---- Pawn Skeletons ----
const Skel={
 open(k){use('skel');const s=SKEL.find(x=>x.k===k)||SKEL[0],R=ST.skel=ST.skel||{},n=SKEL.filter(x=>R[x.k]).length;
  Sheet.open('Pawn Skeletons',`<p class="note">Twelve pawn shapes that tell both players the plan. You can name ${n} of 12.</p><div class="chips">${SKEL.map(x=>`<button type="button" class="chip" data-k="${x.k}" aria-pressed="${x.k===s.k}">${x.e} ${esc(x.n)}</button>`).join('')}</div>
<div class="skb">${Cards.dia(s.fen)}<div><h3>${s.e} ${esc(s.n)}</h3><p>${/^(White|Black|Both|With|Against)/.test(s.w)&&s.w.includes(':')?'':'<b>White:</b> '}${esc(s.w)}</p><p>${/^(White|Black|Both|With|Against)/.test(s.b)&&s.b.includes(':')?'':'<b>Black:</b> '}${esc(s.b)}</p></div></div>${s.ops.length?`<h3>Openings that reach it</h3><div class="chips">${s.ops.map(id=>`<button type="button" class="chip" data-o="${id}">${esc(DATA.openings.items[id].t)}</button>`).join('')}</div>`:''}<div class="row"><button type="button" class="btn" data-x="test">Test me</button></div>`,b=>{
   b.onclick=e=>{const c=e.target.closest('[data-k]'),o=e.target.closest('[data-o]'),x=e.target.closest('[data-x]');if(c){ac();this.open(c.dataset.k)}else if(o){ac();Sheet.close();go('lesson',{id:o.dataset.o})}else if(x){ac();this.test()}}})},
 test(){const s=SKEL[Math.floor(Math.random()*SKEL.length)],opts=[s,...SKEL.filter(x=>x!==s).sort(()=>Math.random()-.5).slice(0,3)].sort(()=>Math.random()-.5);
  Sheet.open('Name the skeleton',`<div class="skb">${Cards.dia(s.fen)}<div><p class="note">Only the pawns are left. What is this shape called?</p></div></div><div id="sko">${opts.map(o=>`<button type="button" class="item tbo" data-k="${o.k}"><span>${o.e} ${esc(o.n)}</span></button>`).join('')}</div><p class="note" id="ska"></p><div class="row"><button type="button" class="btn" data-x="again">Another</button><button type="button" class="btn plain" data-x="list">All twelve</button></div>`,b=>{let done=false;
   b.onclick=e=>{const o=e.target.closest('[data-k]'),x=e.target.closest('[data-x]');if(o&&!done){done=true;const ok=o.dataset.k===s.k;if(ok){(ST.skel=ST.skel||{})[s.k]=1;saveST();SFX.pop()}else SFX.bad();o.classList.add(ok?'right':'wrong');$$('.tbo',b).forEach(z=>{if(z.dataset.k===s.k)z.classList.add('right')});$('#ska',b).innerHTML=`<b>${ok?'Right.':'It is '+esc(s.n)+'.'}</b> ${esc(s.w)}`;return}if(x){ac();x.dataset.x==='again'?this.test():this.open(s.k)}}})}
};
// ---- Night Watch: what you learned today, again before bed; a short test the next morning ----
{const md=markDone;markDone=function(k,id,clean){md(k,id,clean);const L=ST.learn=ST.learn||{},t=today(),a=L[t]||(L[t]=[]);if(!a.includes(k+'-'+id))a.push(k+'-'+id);for(const d in L)if(d<addDays(t,-21))delete L[d];saveST();if(typeof Daily!=='undefined')Daily.step(k,id)}}
const Night={
 three(d){const L=(ST.learn||{})[d||today()]||[];let out=L.slice(-3);if(out.length<3)dueList().slice(0,3-out.length).forEach(id=>{if(!out.includes('o-'+id))out.push('o-'+id)});return out.filter(k=>Mn.item(k)).slice(0,3)},
 panel(){const el=$('#nightp');if(!el)return;const h=new Date().getHours(),t=today(),y=addDays(t,-1),N=ST.night||{};let html='';
  if(S.night!==false&&(h>=22||h<2||(h===21&&new Date().getMinutes()>=30))&&!N[t]&&this.three().length)html=`<div class="nsky"><b>Tonight's three</b></div><p class="note">Two minutes before bed. Sleep soon after study helps it stay.</p><div class="row"><button type="button" class="btn" data-n="eve">Start tonight's two minutes</button></div>`;
  else if(S.morning!==false&&h>=5&&h<12&&N[y]&&!(ST.morn||{})[t])html=`<h2>Morning test</h2><p class="note">Three pictures from last night. Name each lesson.</p><div class="row"><button type="button" class="btn" data-n="morn">Take the morning test</button></div>`;
  el.innerHTML=html;el.hidden=!html;el.onclick=e=>{const x=e.target.closest('[data-n]');if(!x)return;ac();x.dataset.n==='eve'?this.evening():this.morning()}},
 open(){use('night');const k3=this.three();Sheet.open('Night Watch',`<p class="note">After 9:30 in the evening the Story page offers two minutes on what you learned today. The next morning it asks you to name each one. Recall is better after a night's sleep than after the same hours awake.</p>${k3.length?`<h3>Tonight's three</h3><ul class="list">${k3.map(k=>{const it=Mn.item(k);return `<li><div class="item">${Mn.badge(k)}<span><b>${esc(it.t)}</b><small>${esc((Mn.get(k)||{}).l||'')}</small></span></div></li>`}).join('')}</ul>`:'<p class="note">Nothing learned today yet. Finish a lesson first.</p>'}
<button type="button" class="sw" data-sw2="night" aria-pressed="${S.night!==false}">Evening card on the Story page</button><button type="button" class="sw" data-sw2="morning" aria-pressed="${S.morning!==false}">Morning test on the Story page</button><p class="note">Morning tests passed: ${(ST.mornOk||0)} of ${(ST.mornN||0)}. There is no alarm: the card is there when you open the app.</p><div class="row"><button type="button" class="btn" data-x="eve"${k3.length?'':' disabled'}>Start tonight's two minutes</button></div>`,b=>{
   b.onclick=e=>{const s=e.target.closest('[data-sw2]'),x=e.target.closest('[data-x]');if(s){const k=s.dataset.sw2;S[k]=S[k]===false;saveS();s.setAttribute('aria-pressed',String(S[k]!==false));this.panel()}else if(x){ac();this.evening()}}})},
 async evening(){const k3=this.three();if(!k3.length){toast('Finish a lesson first.');return}let i=0;const show=()=>{const k=k3[i],it=Mn.item(k),mn=Mn.get(k);
   Sheet.open(`Tonight · ${i+1} of ${k3.length}`,`${Mn.html(k)}<h3>${esc(it.t)}</h3><p class="mline" data-say="mn-${k}">${esc(mn?mn.l:'')}</p><p class="note">${esc(it.idea||'')}</p><div class="row"><button type="button" class="btn" data-x="n">${i<k3.length-1?'Next':'Goodnight'}</button></div>`,b=>{if(Reader.has('mn-'+k)&&S.sound)Reader.one('mn-'+k);b.onclick=e=>{if(!e.target.closest('[data-x]'))return;ac();i++;if(i<k3.length)show();else{(ST.night=ST.night||{})[today()]=k3;saveST();Sheet.close();toast('Goodnight. The morning test is on the Story page tomorrow.',4500);this.panel()}}})};show()},
 morning(){const y=addDays(today(),-1),k3=((ST.night||{})[y]||[]).filter(k=>Mn.item(k));if(!k3.length){toast('No evening card was done last night.');return}let i=0,ok=0;
  const all=[...ORD.o().map(x=>'o-'+x),...ORD.p().map(x=>'p-'+x),...ORD.e().map(x=>'e-'+x)];
  const ask=()=>{const k=k3[i],opts=[k,...all.filter(z=>z!==k).sort(()=>Math.random()-.5).slice(0,3)].sort(()=>Math.random()-.5);
   Sheet.open(`Morning test · ${i+1} of ${k3.length}`,`${Mn.html(k,{nofx:true})}<p class="note"><b>Which lesson hangs here?</b></p><div>${opts.map(o=>`<button type="button" class="item tbo" data-k="${o}"><span>${esc(Mn.item(o).t)}</span></button>`).join('')}</div><p class="note" id="mta"></p>`,b=>{let done=false;b.onclick=e=>{const o=e.target.closest('[data-k]');if(!o||done)return;done=true;const r=o.dataset.k===k;if(r){ok++;SFX.pop()}else SFX.bad();o.classList.add(r?'right':'wrong');$$('.tbo',b).forEach(z=>{if(z.dataset.k===k)z.classList.add('right')});
    later(()=>{i++;if(i<k3.length)ask();else{(ST.morn=ST.morn||{})[today()]=ok;ST.mornN=(ST.mornN||0)+1;if(ok===k3.length)ST.mornOk=(ST.mornOk||0)+1;saveST();Sheet.close();toast(`${ok} of ${k3.length} this morning.`,3500);this.panel()}},1300)}})};ask()}
};
