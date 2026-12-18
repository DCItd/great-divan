// ===== core: helpers, settings, sound, voice, reader, engine =====
const BUILD='__BUILD__';
const $=(s,r)=>(r||document).querySelector(s), $$=(s,r)=>[...(r||document).querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ic=n=>`<svg class="ic" aria-hidden="true"><use href="#i-${n}"/></svg>`;
let SPD=1;
const sleep=ms=>new Promise(r=>setTimeout(r,ms/SPD)), later=(f,ms)=>setTimeout(f,ms/SPD);
const LS={get(k,d){try{const v=localStorage.getItem('gd-'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('gd-'+k,JSON.stringify(v))}catch(e){}}};
const pad2=n=>String(n).padStart(2,'0');
const dstr=d=>d.getFullYear()+'-'+pad2(d.getMonth()+1)+'-'+pad2(d.getDate());
const today=()=>dstr(new Date());
const addDays=(s,n)=>{const d=new Date(s+'T12:00:00');d.setDate(d.getDate()+n);return dstr(d)};
const FILES='abcdefgh', NAME={k:'king',q:'queen',r:'rook',b:'bishop',n:'knight',p:'pawn'};
const calm=()=>document.body.classList.contains('calm')||matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---- settings and progress (kept on this device only)
const S=Object.assign({sound:true,speak:true,haptic:true,voice:0,easy:false,big:false,profile:'',level:1,hlvl:'club',story:true,ltok:null},LS.get('set',null)||{easy:LS.get('easy',0)==1,big:LS.get('big',0)==1,voice:+LS.get('voice',0)||0,profile:LS.get('profile','')||'',hlvl:LS.get('hlvl','club'),ltok:LS.get('ltok',null)});
const saveS=()=>LS.set('set',S);
let ST=Object.assign({days:{},deck:{},puzzles:[]},LS.get('stats2',{}));
ST.done=Object.assign({o:{},p:{},e:{}},ST.done||{});
const saveST=()=>{LS.set('stats2',ST);if(typeof UI!=='undefined'&&UI.report)UI.report()};
const day=()=>ST.days[today()]||(ST.days[today()]={moves:0,good:0,reviews:0});
const announce=t=>{const e=$('#sr');e.textContent='';setTimeout(()=>{e.textContent=t},40)};
let toastT=0;
const toast=(m,ms)=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),ms||2800)};

// ---- sound effects (made on the spot, no files)
let AC=null,NB=null;
function ac(){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;if(!AC){try{AC=new C();if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){return null}}if(AC.state!=='running')AC.resume().catch(()=>{});return AC}
function tone(f,d,type,v,delay){if(!S.sound)return;const a=ac();if(!a)return;try{const t=a.currentTime+(delay||0),o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(v||.18,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d+.02)}catch(e){}}
function noise(d,v,freq,q,delay,type){if(!S.sound)return;const a=ac();if(!a)return;try{if(!NB){NB=a.createBuffer(1,a.sampleRate,a.sampleRate);const ch=NB.getChannelData(0);for(let i=0;i<ch.length;i++)ch[i]=Math.random()*2-1}
  const t=a.currentTime+(delay||0),s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();s.buffer=NB;s.loop=true;f.type=type||'lowpass';f.frequency.value=freq||400;f.Q.value=q||.7;g.gain.setValueAtTime(v||.3,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(f);f.connect(g);g.connect(a.destination);s.start(t);s.stop(t+d+.05)}catch(e){}}
const SFX={
 move(){noise(.07,.5,1700,1.2,0,'bandpass');tone(150,.09,'sine',.3)},
 capture(){noise(.1,.7,1200,1,0,'bandpass');tone(110,.14,'square',.16);tone(70,.2,'sine',.3)},
 check(){tone(880,.12,'triangle',.14);tone(1175,.2,'triangle',.12,.1)},
 good(){tone(784,.14,'sine',.14);tone(1047,.25,'sine',.12,.12)},
 bad(){tone(196,.2,'sawtooth',.08);tone(147,.28,'sawtooth',.08,.14)},
 win(){[523,659,784,1047].forEach((f,i)=>tone(f,.28,'sine',.15,i*.11))},
 rumble(){noise(.7,.9,90,.8);tone(48,.7,'sine',.5);tone(61,.6,'triangle',.22,.05)},
 whoosh(){noise(.45,.3,900,.6,0,'bandpass')},
 thud(){noise(.25,.9,160,.7);tone(58,.3,'sine',.6)},
 tick(){noise(.04,.3,2600,2,0,'bandpass')},
 pop(){tone(520,.08,'sine',.13);tone(780,.1,'sine',.1,.06)}
};
// ---- touch feedback: Android vibrates; recent iPhones tick through a hidden switch
function hapTick(){try{const l=document.createElement('label');l.setAttribute('aria-hidden','true');l.style.display='none';const i=document.createElement('input');i.type='checkbox';i.setAttribute('switch','');l.appendChild(i);document.head.appendChild(l);l.click();document.head.removeChild(l)}catch(e){}}
function hap(p){if(!S.haptic)return;try{if(navigator.vibrate){navigator.vibrate(p);return}const n=Array.isArray(p)?Math.ceil(p.length/2):1;for(let i=0;i<Math.min(n,3);i++)setTimeout(hapTick,i*120)}catch(e){}}

// ---- recorded voice: short words and phrases cut from one sound file per voice
// a download that gives up after a while, then falls back to any older copy the phone already holds
function getT(url,kind,ms){const c=window.AbortController?new AbortController():null;let tm;const net=fetch(url,c?{signal:c.signal}:{}).then(r=>{if(!r.ok)throw new Error('http');return r[kind]()});
 const lim=new Promise((_,rej)=>{tm=setTimeout(()=>{if(c)c.abort();rej(new Error('slow'))},ms||9000)});
 return Promise.race([net,lim]).then(v=>{clearTimeout(tm);return v},e=>{clearTimeout(tm);if(!window.caches)throw e;return caches.match(url.split('?')[0],{ignoreSearch:true}).then(r=>{if(!r)throw e;return r[kind]()})})}
const VOX=[['heart','Heart'],['michael','Michael'],['emma','Emma'],['george','George']];
const Voice={meta:{},bufs:{},pend:{},srcs:[],tEnd:0,
 async init(){try{this.meta=await getT('audio/vocab.json?v='+BUILD,'json',8000)}catch(e){this.meta={}}},
 name(){const v=VOX[S.voice][0];return this.meta[v]?v:(this.meta.heart?'heart':null)},
 load(v){if(this.bufs[v])return Promise.resolve(this.bufs[v]);if(this.pend[v])return this.pend[v];const a=ac();if(!a)return Promise.resolve(null);
  return this.pend[v]=getT(`audio/${v}/vocab.mp3?h=${VH[v]||BUILD}`,'arrayBuffer',30000).then(b=>new Promise((res,rej)=>{const tm=setTimeout(()=>rej(new Error('decode')),15000);a.decodeAudioData(b,x=>{clearTimeout(tm);res(x)},e=>{clearTimeout(tm);rej(e)})})).then(buf=>(this.bufs[v]=buf)).catch(()=>{delete this.pend[v];return null})},
 est(keys,v){const m=this.meta[v]||{};let t=0;for(const k of keys){if(k==='_')t+=.2;else if(m[k])t+=m[k][1]+.04}return t},
 warm(){const v=this.name();if(v&&S.sound&&S.speak)this.load(v)},
 stop(){this.srcs.forEach(s=>{try{s.stop()}catch(e){}});this.srcs=[];this.tEnd=0},
 async say(keys,queue){if(!S.sound||!S.speak||!keys||!keys.length)return 0;const v=this.name();if(!v)return 0;
  // never hold a lesson up for the recording: if it is not in memory within a moment, this line stays silent and keeps its timing
  let buf=this.bufs[v];if(!buf){buf=await Promise.race([this.load(v),new Promise(r=>setTimeout(()=>r(null),600))]);if(!buf)return this.est(keys,v)}const a=ac();if(!a)return 0;
  if(!queue)this.stop();else if(this.tEnd-a.currentTime>2.6)return 0;let t=Math.max(a.currentTime+.03,queue?this.tEnd:0),total=0;const m=this.meta[v];
  for(const k of keys){if(k==='_'){t+=.2;total+=.2;continue}const o=m[k];if(!o)continue;const s=a.createBufferSource();s.buffer=buf;s.connect(a.destination);s.start(t,Math.max(0,o[0]-.012),o[1]+.035);this.srcs.push(s);t+=o[1]+.04;total+=o[1]+.04}
  this.tEnd=t;return total}
};
function moveKeys(m){if(m.flags.includes('k'))return ['castle-k'];if(m.flags.includes('q'))return ['castle-q'];const k=[];const cap=m.flags.includes('c')||m.flags.includes('e');
 if(m.piece==='p'){if(cap)k.push('f-'+m.from[0],'takes')}else k.push('pc-'+m.piece.toUpperCase(),cap?'takes':'to');
 k.push('sq-'+m.to);if(m.promotion)k.push('becomes','pc-'+m.promotion.toUpperCase());if(m.san.includes('#'))k.push('mate');else if(m.san.includes('+'))k.push('check');return k}
function moveWords(m){if(m.flags.includes('k'))return 'Castles kingside';if(m.flags.includes('q'))return 'Castles queenside';const cap=m.flags.includes('c')||m.flags.includes('e');
 return NAME[m.piece][0].toUpperCase()+NAME[m.piece].slice(1)+(cap?' takes on ':' to ')+m.to+(m.promotion?' and becomes a '+NAME[m.promotion]:'')+(m.san.includes('#')?', checkmate':m.san.includes('+')?', check':'')}

// ---- reader: recorded narration for any block marked data-say, with a small player
const Reader={au:null,have:{},full:{},man:{},list:[],i:-1,on:false,single:null,
 async init(){this.au=new Audio();this.au.preload='auto';try{const j=await getT('audio/have.json?v='+BUILD,'json',8000);this.have=j.have||{};this.full=j.full||{};this.man=j.hash||{}}catch(e){}
  this.au.addEventListener('ended',()=>this.ended());this.au.addEventListener('error',()=>this.ended());
  $('#pPlay').onclick=()=>this.toggle();$('#pNext').onclick=()=>this.skip(1);$('#pPrev').onclick=()=>this.skip(-1);$('#pStop').onclick=()=>this.stop();
  $('#btnRead').onclick=()=>{if(this.on)this.stop();else this.from(null)};
  document.addEventListener('dblclick',e=>{const b=e.target.closest('[data-say]');if(b&&!e.target.closest('button,a,input,select,textarea')){e.preventDefault();this.from(b)}});
  let lt=0,le=null;document.addEventListener('touchend',e=>{const b=e.target.closest&&e.target.closest('[data-say]');if(!b||e.target.closest('button,a,input,select,textarea'))return;const t=Date.now();if(le===b&&t-lt<330){e.preventDefault();this.from(b);lt=0}else{lt=t;le=b}},{passive:false});
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.reading');if(b&&this.on&&!e.target.closest('button,a'))this.toggle()})},
 url(key){const v=VOX[S.voice][0];const pick=(this.have[v]&&this.have[v][key])?v:((this.have.heart&&this.have.heart[key])?'heart':null);return pick?`audio/${pick}/${key}.mp3?h=${this.man[key]||BUILD}`:null},
 has(key){return !!this.url(key)},
 one(key){return new Promise(res=>{this.stop();const u=this.url(key);if(!u||!S.sound){res(false);return}this.single=res;this.au.src=u;const p=this.au.play();if(p&&p.catch)p.catch(()=>{const c=this.single;this.single=null;if(c)c(false)})})},
 async seq(keys){for(const k of keys){if(!(await this.one(k)))return false}return true},
 blocks(){const sh=$('#sheet'),root=sh.classList.contains('on')?sh:$('.scr.on');return $$('[data-say]',root).filter(e=>e.offsetParent!==null&&this.has(e.dataset.say))},
 from(el){Voice.stop();this.stop();this.list=this.blocks();if(!this.list.length){toast(S.sound?'Nothing to read on this screen yet.':'Sound is off. Turn it on in the menu.');return}let i=el?this.list.indexOf(el):0;if(i<0)i=0;this.on=true;$('#player').classList.add('on');$('#btnRead').setAttribute('aria-pressed','true');this.play(i)},
 play(i){if(i<0||i>=this.list.length){this.stop();return}this.i=i;const b=this.list[i];$$('.reading').forEach(e=>e.classList.remove('reading'));b.classList.add('reading');$('#plabel').textContent=b.textContent.trim().slice(0,60);
  const r=b.getBoundingClientRect();if(r.top<60||r.bottom>innerHeight-140)b.scrollIntoView({block:'center',behavior:calm()?'auto':'smooth'});
  this.au.src=this.url(b.dataset.say);const p=this.au.play();$('#pIcon').setAttribute('href','#i-pause');if(p&&p.catch)p.catch(()=>{})},
 ended(){if(this.single){const c=this.single;this.single=null;c(true);return}if(this.on)this.play(this.i+1)},
 toggle(){if(!this.on)return;if(this.au.paused){this.au.play().catch(()=>{});$('#pIcon').setAttribute('href','#i-pause')}else{this.au.pause();$('#pIcon').setAttribute('href','#i-play')}},
 skip(d){if(this.on)this.play(Math.max(0,this.i+d))},
 stop(){try{this.au.pause()}catch(e){}if(this.single){const c=this.single;this.single=null;c(false)}this.on=false;this.i=-1;$('#player').classList.remove('on');$('#btnRead').setAttribute('aria-pressed','false');$$('.reading').forEach(e=>e.classList.remove('reading'))}
};

// ---- chess engine (Stockfish 18 in a worker): one search at a time, with priorities
const Engine={w:null,ready:false,dead:false,cur:null,q:[],boots:0,said:false,hello:false,
 boot(){if(this.w||this.dead)return;if(++this.boots>4){this.dead=true;this.flush();return}
  try{this.w=new Worker('sf/stockfish-18-lite-single.js');this.w.onmessage=e=>this.on(String(e.data));this.w.onerror=()=>{this.w=null;this.ready=false;this.dead=true;this.flush();toast('The chess engine could not start on this device. Lessons still work; move ratings do not.',6000)};this.w.postMessage('uci');this.w.postMessage('isready')}catch(e){this.dead=true}},
 // a search that never comes back must not leave a lesson waiting: start a fresh engine and carry on
 reset(){try{if(this.w)this.w.terminate()}catch(e){}this.w=null;this.ready=false;this.cur=null;this.boot()},
 fin(j,v){if(j.done)return;j.done=true;clearTimeout(j.tm);clearTimeout(j.wd);j.res(v)},
 out(j){return j.o.fb?this.fb(j.fen,j.o):null},
 flush(){const all=this.q.concat(this.cur?[this.cur]:[]);this.q=[];this.cur=null;all.forEach(j=>this.fin(j,this.out(j)))},
 on(l){if(l==='readyok'&&!this.ready){this.ready=true;this.boots=0;this.slow=false;this.pump();return}const j=this.cur;if(!j)return;
  if(l.startsWith('info')&&l.includes(' pv ')&&!l.includes('bound')){const mp=+(l.match(/ multipv (\d+)/)||[0,1])[1],cp=l.match(/ score cp (-?\d+)/),mt=l.match(/ score mate (-?\d+)/),d=+(l.match(/ depth (\d+)/)||[0,0])[1],pv=l.split(' pv ')[1].trim().split(/\s+/);j.lines[mp-1]={uci:pv[0],pv,depth:d,cp:cp?+cp[1]:null,mate:mt?+mt[1]:null}}
  else if(l.startsWith('bestmove')){this.cur=null;clearTimeout(j.wd);if(j.aborted){if(j.requeue&&!j.done)this.add(j);else this.fin(j,null)}else{const bm=l.split(' ')[1],seen={};for(const x of j.lines.filter(Boolean)){const o=seen[x.uci];if(!o||x.depth>o.depth)seen[x.uci]=x}const out=Object.values(seen).sort((a,b)=>cpOf(b)-cpOf(a)),i=out.findIndex(x=>x.uci===bm);if(i>0)out.unshift(out.splice(i,1)[0]);if(!out.length&&bm&&bm!=='(none)')out.push({uci:bm,pv:[bm],depth:0,cp:0,mate:null});this.fin(j,out)}this.pump()}},
 add(j){j.aborted=false;j.lines=[];const i=this.q.findIndex(x=>x.pri<j.pri);if(i<0)this.q.push(j);else this.q.splice(i,0,j)},
 pump(){if(!this.ready||this.cur||!this.q.length)return;const j=this.cur=this.q.shift(),o=j.o,w=this.w;
  j.wd=setTimeout(()=>{if(this.cur===j){this.cur=null;this.fin(j,this.out(j));this.reset()}},(o.ms||800)+9000);
  w.postMessage('setoption name MultiPV value '+(o.multipv||1));w.postMessage('setoption name Skill Level value '+(o.skill==null?20:o.skill));
  w.postMessage('position fen '+j.fen);w.postMessage('go'+(o.depth?' depth '+o.depth:'')+' movetime '+(o.ms||800)+(o.searchmoves&&o.searchmoves.length?' searchmoves '+o.searchmoves.join(' '):''))},
 // a move the lesson cannot go on without (o.fb): after a fair wait, answer with a quick move worked out without the engine
 late(j){if(j.done)return;const i=this.q.indexOf(j);if(i>=0)this.q.splice(i,1);const was=this.cur===j;this.fin(j,this.fb(j.fen,j.o));if(was){this.cur=null;this.reset()}else if(!this.ready)this.slow=true;
  if(!this.said){this.said=true;toast('The chess engine is still loading. Quick moves are used until it is ready.',5000)}},
 run(fen,o){o=o||{};this.boot();if(this.dead)return Promise.resolve(o.fb?this.fb(fen,o):null);
  if(!this.ready&&!this.hello&&(o.group==='end'||o.group==='play')){this.hello=true;toast('Getting the chess engine ready…',2600)}
  return new Promise(res=>{const j={fen,o,res,group:o.group||'x',pri:o.pri||0,requeue:!!o.requeue};if(o.fb)j.tm=setTimeout(()=>this.late(j),this.ready?(o.ms||800)+5000:(this.slow?1200:(o.wait||8000)));
   this.add(j);const c=this.cur;if(c&&!c.aborted&&c.pri<j.pri){c.aborted=true;this.w.postMessage('stop')}this.pump()})},
 cancel(group){this.q=this.q.filter(j=>{if(j.group===group){this.fin(j,null);return false}return true});const c=this.cur;if(c&&c.group===group&&!c.aborted){c.aborted=true;c.requeue=false;this.w.postMessage('stop')}},
 fb(fen,o){try{const g=new Chess(fen),V={p:100,n:300,b:310,r:500,q:900,k:0},
   ev=x=>{let s=0;for(const row of x.board())for(const p of row)if(p)s+=(p.color===x.turn()?1:-1)*V[p.type];return s},
   nm=(x,d)=>{if(x.in_checkmate())return -100000;if(x.in_stalemate()||x.insufficient_material())return 0;if(!d)return ev(x);let b=-1e9;for(const m of x.moves()){x.move(m);const v=-nm(x,d-1);x.undo();if(v>b)b=v}return b},
   sm=o.searchmoves&&o.searchmoves.length?o.searchmoves:null,out=[];
   for(const m of g.moves({verbose:true})){const u=m.from+m.to+(m.promotion||'');if(sm?!sm.includes(u):(m.promotion&&m.promotion!=='q'))continue;g.move(m);const v=-nm(g,1)+Math.random()*8;g.undo();
    out.push({uci:u,pv:[u],depth:1,cp:Math.abs(v)>90000?null:Math.round(v),mate:v>90000?1:v<-90000?-1:null,fb:true})}
   out.sort((a,b)=>cpOf(b)-cpOf(a));return out.slice(0,Math.max(1,o.multipv||1))}catch(e){return null}}
};
const wpct=l=>l.mate!=null?(l.mate>0?99:1):Math.max(1,Math.min(99,Math.round(50+50*(2/(1+Math.exp(-0.00368208*(l.cp||0)))-1))));
const cpOf=l=>l.mate!=null?(l.mate>0?100000-l.mate:-100000-l.mate):(l.cp||0);
const kind=(p,top)=>p>=top-2?'g':p>=top-12?'y':'r';
const KCOL={g:'#2fbf71',y:'#f2b830',r:'#e2483d',b:'#3f98f5',h:'#3f98f5'};

let DATA=null,NAMES=null;
const loadData=()=>getT('data/lessons.json?v='+BUILD,'json',12000).then(j=>{DATA=j});
const loadNames=()=>NAMES?Promise.resolve(NAMES):getT('data/names.json?v='+BUILD,'json',12000).then(j=>(NAMES=j)).catch(()=>(NAMES={}));
