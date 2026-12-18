(function(){'use strict';
const TXT={"ui-hero": "London, 1843. The Grand Cigar Divan, on the Strand. One player, both colours, and a table that has been waiting for you.", "ui-book-o": "Book one. Cannon Fever. One hundred and one openings in eleven chapters, from the four-move checkmates to the great defences. Each line is a short story. Watch it, then play it from memory.", "ui-book-m": "Book two. The Forge. Fifty middlegame plans and knock-out patterns. Learn the shape of the pawns, and the plan comes with it. This is where good endings are made.", "ui-book-e": "Book three. The King's Walk. Forty-seven endgames that you play out against the engine, from the basic checkmates to Lucena and Philidor.", "ui-cast": "When a lesson begins the table rumbles, the board turns, and the pieces wake up. Each one tells you why it moves.", "ui-c-p": "The Foot Soldier. One step at a time. Reach the far side and he becomes anything he likes.", "ui-c-n": "The Cavalier. He jumps in an L, and he is the only one who leaps over the others.", "ui-c-b": "The Gunner. He fires along the diagonals and never leaves his colour.", "ui-c-r": "The Tower. Straight lines only. He loves an open file and the seventh rank.", "ui-c-q": "The Queen. Every direction, any distance. Bring her out late.", "ui-c-k": "The King. One square at a time. Hide him early, then march him out in the ending.", "ui-sec-open": "Cannon Fever. The table is set. Pick up where the story left off, open the library, or roam the opening map.", "ui-sec-mid": "The Forge. Here the pawns set the plan. Watch each plan appear on the board, then play its first move.", "ui-sec-end": "The King's Walk. Few pieces, exact moves. You play, the engine defends, and the king finally walks.", "ui-sec-play": "The Table. Play the computer at eight levels, or a friend on this screen.", "ui-map": "The opening map. Move either side. Tap a piece to see every move it has, and the chance of winning with each one. Green is best, yellow is playable, red loses ground.", "ui-help": "How it works. Tap a piece, then tap where it goes, or drag it there. Green arrows are the best moves, yellow are playable, and red lose ground. The number on each arrow is the chance of winning. Swipe a drawer down to hide it. Double tap any text to hear it read aloud.", "ui-sign": "Simpson's Divan Tavern, on the Strand in London. This is the real Divan, where the great players met. The brass sign is still on the wall.", "ui-plaque": "The board in this app is drawn from the original one, in use at Simpson's in the Strand since 1826. Staunton, Morphy, Steinitz, Zukertort, Blackburne, Tarrasch, Chigorin and Doctor Lasker all played on it.", "ui-web": "My web. Your own lines, kept on this device. Save the moves on the board, come back to them, change them, share them or delete them."};
const SIL='data:audio/wav;base64,UklGRkQDAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YSADAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==';
const VH={"emma": "38bef5bf", "george": "b469254b", "heart": "a6b25ecd", "michael": "a5aa6e0d"};
// ===== core: helpers, settings, sound, voice, reader, engine =====
const BUILD='20261217-200812';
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

// ===== the one board: 64 fixed buttons; tap, drag and keys all work =====
const BUZZ={p:8,n:[10,30,10],b:14,r:22,q:[14,20,24],k:40};
const Board={wrap:null,el:null,sq:{},flip:false,game:null,sel:null,targets:[],last:null,locked:false,pOpen:false,h:{},lastTap:0,press:null,hov:null,alive:false,
 init(){this.wrap=$('#bw');this.el=$('#board');this.build();const w=this.wrap;
  w.addEventListener('pointerdown',e=>this.down(e));
  window.addEventListener('pointermove',e=>this.moveEv(e),{passive:true});
  window.addEventListener('pointerup',e=>this.up(e));
  window.addEventListener('pointercancel',()=>this.cancel());
  w.addEventListener('click',e=>{const b=e.target.closest('.sq');if(!b||Date.now()-this.lastTap<600)return;this.tap(b.dataset.sq)});
  w.addEventListener('keydown',e=>this.key(e));
  w.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&this.hov){this.hov=null;if(this.h.hover)this.h.hover(null)}});
  w.addEventListener('contextmenu',e=>e.preventDefault());
  w.addEventListener('dblclick',e=>e.preventDefault())},
 build(){this.el.innerHTML='';this.sq={};for(let y=0;y<8;y++)for(let x=0;x<8;x++){const f=this.flip?7-x:x,r=this.flip?y+1:8-y,s=FILES[f]+r;const b=document.createElement('button');b.type='button';b.className='sq'+((f+r)%2===0?' l':'');b.dataset.sq=s;{const i=y*8+x;b.style.backgroundPosition=`${(i*7%6)*20}% ${((i*5+3)%6)*20}%`}b.tabIndex=(x===0&&y===7)?0:-1;
   b.innerHTML='<span class="pc"><span class="eyes"><i></i><i></i></span></span>'+(y===7?`<span class="cf">${FILES[f]}</span>`:'')+(x===0?`<span class="cr">${r}</span>`:'');this.el.appendChild(b);this.sq[s]=b}},
 setFlip(f){f=!!f;if(f===this.flip)return;this.flip=f;this.build();this.render()},
 xy(s){let x=FILES.indexOf(s[0]),y=8-(+s[1]);if(this.flip){x=7-x;y=7-y}return [x,y]},
 at(x,y){const el=document.elementFromPoint(x,y),b=el&&el.closest&&el.closest('.sq');return b&&this.wrap.contains(b)?b.dataset.sq:null},
 render(){const g=this.game;if(!g)return;$$('.ghost.mv',this.wrap).forEach(x=>x.remove());
  for(const s in this.sq){const b=this.sq[s],p=g.get(s),pc=b.firstChild,cls=p?'pc on '+p.color+p.type.toUpperCase():'pc';if(pc.className!==cls)pc.className=cls;pc.style.visibility='';
   b.setAttribute('aria-label',s+', '+(p?(p.color==='w'?'white ':'black ')+NAME[p.type]:'empty'))}
  this.marks()},
 marks(){const g=this.game;if(!g)return;for(const s in this.sq)this.sq[s].classList.remove('last','sel','tgt','cap','chk','over');
  if(this.last){for(const s of [this.last.from,this.last.to])if(this.sq[s])this.sq[s].classList.add('last')}
  if(g.in_check()){const t=g.turn();for(const s in this.sq){const p=g.get(s);if(p&&p.type==='k'&&p.color===t)this.sq[s].classList.add('chk')}}
  if(this.sel&&this.sq[this.sel]){this.sq[this.sel].classList.add('sel');for(const m of this.targets)this.sq[m.to].classList.add(m.flags.includes('c')||m.flags.includes('e')?'cap':'tgt')}},
 canPick(s){const p=this.game&&this.game.get(s);return !!p&&(!this.h.canPick||this.h.canPick(s,p))},
 down(e){if(e.button>0)return;const b=e.target.closest&&e.target.closest('.sq');if(!b)return;const s=b.dataset.sq;this.press={id:e.pointerId,s,x:e.clientX,y:e.clientY,drag:false,type:e.pointerType,can:!this.locked&&!this.pOpen&&this.canPick(s)}},
 moveEv(e){const p=this.press;
  if(!p){if(e.pointerType==='mouse'&&this.h.hover&&!this.locked){const t=e.target&&e.target.closest?e.target.closest('.sq'):null,s=t&&this.wrap.contains(t)?t.dataset.sq:null;if(s!==this.hov){this.hov=s;this.h.hover(s)}}return}
  if(e.pointerId!==p.id)return;
  if(!p.drag){if(!p.can||Math.hypot(e.clientX-p.x,e.clientY-p.y)<9)return;p.drag=true;if(this.sel!==p.s)this.select(p.s);const pc=this.sq[p.s].firstChild,g=document.createElement('div');g.className=pc.className+' ghost held';pc.classList.add('drag');this.wrap.appendChild(g);p.g=g}
  const r=this.wrap.getBoundingClientRect(),bw=this.wrap.clientLeft,sz=(r.width-2*bw)/8,touch=p.type!=='mouse';
  p.g.style.transform=`translate(${e.clientX-r.left-bw-sz/2}px,${e.clientY-r.top-bw-sz/2-(touch?sz*.8:0)}px) scale(${touch?1.7:1.15})`;
  const over=this.at(e.clientX,e.clientY);if(over!==p.over){if(p.over&&this.sq[p.over])this.sq[p.over].classList.remove('over');p.over=over;if(over&&over!==p.s)this.sq[over].classList.add('over')}},
 up(e){const p=this.press;if(!p||e.pointerId!==p.id)return;this.press=null;this.lastTap=Date.now();
  if(p.drag){const to=this.at(e.clientX,e.clientY);this.endDrag(p);if(to&&to!==p.s){if(this.targets.some(m=>m.to===to))this.tryMove(p.s,to);else this.select(null)}return}
  if(this.at(e.clientX,e.clientY)===p.s)this.tap(p.s)},
 endDrag(p){if(p.g)p.g.remove();this.sq[p.s].firstChild.classList.remove('drag');if(p.over&&this.sq[p.over])this.sq[p.over].classList.remove('over')},
 cancel(){const p=this.press;if(!p)return;this.press=null;if(p.drag)this.endDrag(p)},
 tap(s){if(this.pOpen)return;if(this.h.tap&&this.h.tap(s)===true)return;if(this.locked||!this.game)return;
  if(this.sel){if(s===this.sel){this.select(null);return}if(this.targets.some(m=>m.to===s)){this.tryMove(this.sel,s);return}}
  this.select(this.canPick(s)?s:null)},
 select(s){this.sel=s;this.targets=s?this.game.moves({square:s,verbose:true}):[];this.marks();if(s){SFX.tick();hap(BUZZ[this.game.get(s).type])}if(this.h.select)this.h.select(s)},
 async tryMove(from,to){const p=this.game.get(from);let promotion;
  if(p&&p.type==='p'&&(to[1]==='8'||to[1]==='1')){promotion=await this.promo(p.color);if(!promotion){this.select(null);return}}
  this.sel=null;this.targets=[];this.marks();if(this.h.move)this.h.move({from,to,promotion})},
 promo(c){return new Promise(res=>{const box=$('#promo');box.innerHTML=['q','n','r','b'].map(t=>`<button type="button" data-p="${t}" aria-label="${NAME[t]}"><span class="pc on ${c+t.toUpperCase()}"></span></button>`).join('');box.hidden=false;this.pOpen=true;
  const done=v=>{box.hidden=true;box.onclick=null;this.pOpen=false;document.removeEventListener('keydown',onKey);res(v)},onKey=e=>{if(e.key==='Escape')done(null)};
  document.addEventListener('keydown',onKey);box.onclick=e=>{const b=e.target.closest('button');if(b)done(b.dataset.p)};box.querySelector('button').focus()})},
 key(e){const b=e.target.closest&&e.target.closest('.sq');if(!b)return;const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
  if(d){e.preventDefault();let [x,y]=this.xy(b.dataset.sq);x=Math.max(0,Math.min(7,x+d[0]));y=Math.max(0,Math.min(7,y+d[1]));const n=this.el.children[y*8+x];$$('.sq[tabindex="0"]',this.el).forEach(q=>{q.tabIndex=-1});n.tabIndex=0;n.focus()}
  else if(e.key==='Escape'&&this.sel)this.select(null)},
 // show a move that has just been made on the game
 show(m,o){o=o||{};this.sel=null;this.targets=[];this.last=m;this.render();const cap=m.flags.includes('c')||m.flags.includes('e');
  if(!o.quiet){if(cap)SFX.capture();else SFX.move();if(m.san.includes('+')||m.san.includes('#'))SFX.check();hap(cap?[20,30,20]:12)}
  if(!calm()&&!o.instant){this.fly(m.color+m.piece.toUpperCase(),m.from,m.to,o.ms);if(m.flags.includes('k')||m.flags.includes('q')){const r=m.color==='w'?'1':'8',k=m.flags.includes('k');this.fly(m.color+'R',(k?'h':'a')+r,(k?'f':'d')+r,o.ms)}}
  this.look(m.to);if(XR)xray();announce((m.color==='w'?'White: ':'Black: ')+moveWords(m))},
 fly(cls,from,to,ms){ms=ms||210;const pc=this.sq[to].firstChild,[a,b]=this.xy(from),[c,d]=this.xy(to),g=document.createElement('div');g.className='pc on '+cls+' ghost mv';g.style.transform=`translate(${a*100}%,${b*100}%)`;this.wrap.appendChild(g);pc.style.visibility='hidden';
  g.getBoundingClientRect();g.style.transition=`transform ${ms}ms cubic-bezier(.2,.8,.3,1)`;g.style.transform=`translate(${c*100}%,${d*100}%)`;
  setTimeout(()=>{if(!g.isConnected)return;g.remove();pc.style.visibility='';if(this.alive){const q=this.sq[to];q.classList.add('hop');setTimeout(()=>q.classList.remove('hop'),470)}},ms+25)},
 ctr(s){const [x,y]=this.xy(s);return [x*100+50,y*100+50]},
 arrows(list){let h='';for(const a of list||[]){const [x1,y1]=this.ctr(a.from),[x2,y2]=this.ctr(a.to),dx=x2-x1,dy=y2-y1,len=Math.hypot(dx,dy)||1,ux=dx/len,uy=dy/len,w=a.w||(a.kind==='g'?17:12),hl=w*2.2,hw=w*1.5,col=KCOL[a.kind]||a.kind;
   const sx=x1+ux*26,sy=y1+uy*26,tx=x2-ux*4,ty=y2-uy*4,ex=tx-ux*hl,ey=ty-uy*hl;
   const dash=a.kind==='r'?` stroke-dasharray="${w*1.5} ${w*1.4}"`:'';h+=`<g class="a" opacity="${a.o||.9}"><line x1="${sx}" y1="${sy}" x2="${ex}" y2="${ey}" stroke="#000" stroke-width="${w+6}" stroke-linecap="round"${dash}/><polygon points="${tx},${ty} ${ex-uy*hw},${ey+ux*hw} ${ex+uy*hw},${ey-ux*hw}" fill="${col}" stroke="#000" stroke-width="3.5" stroke-linejoin="round"/><line x1="${sx}" y1="${sy}" x2="${ex+ux*2}" y2="${ey+uy*2}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${dash}/>`;
   if(a.label!=null){const lx=Math.max(34,Math.min(766,x2+ux*30)),ly=Math.max(21,Math.min(779,y2+uy*30));h+=`<g transform="translate(${lx},${ly})"><rect x="-33" y="-20" width="66" height="40" rx="11" fill="${col}" stroke="#000" stroke-width="3.5"/><text y="10.5" text-anchor="middle" font-size="29" font-weight="800" font-family="system-ui,-apple-system,sans-serif" fill="#000">${esc(a.label)}</text></g>`}
   h+='</g>'}
  $('#arrows').innerHTML=h},
 heat(map){for(const s in this.sq)this.sq[s].style.boxShadow=map&&map[s]?`inset 0 0 0 99px ${map[s]}`:''},
 setAlive(on){this.alive=!!on&&!calm();this.wrap.classList.toggle('alive',this.alive)},
 look(t){if(!this.alive||!t)return;const [tx,ty]=this.xy(t);for(const s in this.sq){const e=this.sq[s].firstChild.firstChild,[x,y]=this.xy(s);e.style.setProperty('--lx',Math.sign(tx-x)*24+'%');e.style.setProperty('--ly',Math.sign(ty-y)*22+'%')}},
 wiggle(s,ms){const b=this.sq[s];if(!b)return;b.classList.add('wig');setTimeout(()=>b.classList.remove('wig'),ms||1700)},
 burst(t,s,cls){if(calm())return;const d=document.createElement('div');d.className='burst '+(cls||'');d.textContent=t;const [x,y]=s?this.xy(s):[3.5,3.5];d.style.left=Math.max(24,Math.min(76,x*12.5+6.25))+'%';d.style.top=Math.max(18,Math.min(82,y*12.5+6.25))+'%';this.wrap.appendChild(d);setTimeout(()=>d.remove(),1050)},
 // a comic speech balloon from the piece on a square
 say(sq,text,ms){$$('.balloon',this.wrap).forEach(b=>b.remove());if(!text||!this.sq[sq])return;const d=document.createElement('div');d.className='balloon';d.textContent=text;this.wrap.appendChild(d);const [x,y]=this.xy(sq),W=this.wrap.clientWidth,c=W/8,bw=d.offsetWidth,bh=d.offsetHeight,cx=(x+.5)*c,dn=y<2;let l=Math.max(2,Math.min(W-bw-2,cx-bw/2));
  if(dn)d.classList.add('dn');d.style.transform=`translate(${l}px,${dn?(y+1)*c+6:y*c-bh-6}px)`;d.style.setProperty('--tx',Math.max(12,Math.min(bw-12,cx-l))+'px');if(ms)setTimeout(()=>d.remove(),ms)},
 fx(n,ms){if(calm())return Promise.resolve();const w=this.wrap;w.classList.remove(n);void w.offsetWidth;w.classList.add(n);return new Promise(r=>setTimeout(()=>{w.classList.remove(n);r()},ms))},
 card(html){this.uncard();const d=document.createElement('div');d.className='card';d.innerHTML=html;this.wrap.appendChild(d);return d},
 uncard(){$$('.card',this.wrap).forEach(c=>c.remove())},
 ghost(cls,from,to){const g=document.createElement('div');g.className='pc on '+cls+' ghost fade';const [a,b]=this.xy(from),[c,d]=this.xy(to);g.style.transform=`translate(${a*100}%,${b*100}%)`;this.wrap.appendChild(g);g.getBoundingClientRect();g.style.transform=`translate(${c*100}%,${d*100}%)`;return g},
 clearGhosts(){$$('.ghost.fade',this.wrap).forEach(g=>g.remove())},
 clear(){this.arrows([]);this.heat(null);this.clearGhosts();this.uncard();this.say();this.sel=null;this.targets=[];for(const s in this.sq)this.sq[s].classList.remove('wig','hop')}
};

// ---- attack maps and a plain-words reason for any move ----
const VAL={p:1,n:3,b:3,r:5,q:9,k:100};
const A={
 grid(g){const b=g.board(),o={};for(let y=0;y<8;y++)for(let x=0;x<8;x++)if(b[y][x])o[FILES[x]+(8-y)]=b[y][x];return o},
 from(G,s){const p=G[s];if(!p)return [];const x=FILES.indexOf(s[0]),y=+s[1],out=[],add=(dx,dy)=>{const nx=x+dx,ny=y+dy;if(nx<0||nx>7||ny<1||ny>8)return null;const t=FILES[nx]+ny;out.push(t);return t},ray=(dx,dy)=>{for(let i=1;i<8;i++){const t=add(dx*i,dy*i);if(!t||G[t])break}};
  if(p.type==='p'){const d=p.color==='w'?1:-1;add(-1,d);add(1,d)}
  else if(p.type==='n')[[1,2],[2,1],[2,-1],[1,-2],[-1,-2],[-2,-1],[-2,1],[-1,2]].forEach(v=>add(v[0],v[1]));
  else if(p.type==='k')[[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]].forEach(v=>add(v[0],v[1]));
  else{if(p.type!=='b')[[1,0],[-1,0],[0,1],[0,-1]].forEach(v=>ray(v[0],v[1]));if(p.type!=='r')[[1,1],[1,-1],[-1,1],[-1,-1]].forEach(v=>ray(v[0],v[1]))}
  return out},
 by(G,t,c){const out=[];for(const s in G)if(G[s].color===c&&this.from(G,s).includes(t))out.push(s);return out},
 // first two pieces along the line from s through t
 behind(G,s,t){const dx=Math.sign(FILES.indexOf(t[0])-FILES.indexOf(s[0])),dy=Math.sign(+t[1]-+s[1]);let x=FILES.indexOf(t[0])+dx,y=+t[1]+dy;while(x>=0&&x<8&&y>=1&&y<=8){const q=FILES[x]+y;if(G[q])return q;x+=dx;y+=dy}return null}
};
function explain(fenBefore,m,prev){
 const b0=new Chess(fenBefore),G0=A.grid(b0),b1=new Chess(fenBefore);b1.move({from:m.from,to:m.to,promotion:m.promotion});const G1=A.grid(b1),me=m.color,op=me==='w'?'b':'w',pt=m.promotion||m.piece,cap=m.flags.includes('c')||m.flags.includes('e'),R=(t,k)=>({text:t,keys:k||[]});
 const cn=t=>NAME[t],K=t=>'pc-'+t.toUpperCase(),n0=Object.keys(G0).length,home=me==='w'?'1':'8';
 if(m.san.includes('#'))return R('',[]);
 if(m.flags.includes('k')||m.flags.includes('q'))return R('King to safety.',['x-safe']);
 const att=A.from(G1,m.to).filter(t=>G1[t]&&G1[t].color===op),chk=m.san.includes('+');
 if(chk){const kq=Object.keys(G1).find(s=>G1[s].type==='k'&&G1[s].color===op),ch=A.by(G1,kq,me);if(ch.length>1)return R('Double check.',['x-double']);if(ch.length===1&&ch[0]!==m.to)return R('Discovered check.',['x-discover'])}
 if(m.promotion==='q')return R('A new queen.',['x-newqueen']);
 if(b0.in_check()&&!cap&&m.piece!=='k')return R('Blocks the check.',['x-blocks']);
 const big=att.filter(t=>G1[t].type!=='p'&&(VAL[G1[t].type]>VAL[pt]||!A.by(G1,t,op).length)).sort((a,c)=>VAL[G1[c].type]-VAL[G1[a].type]);
 if(big.length>=2&&pt!=='q'&&pt!=='k'){const a=G1[big[0]].type,c=G1[big[1]].type;return R(`Forks the ${cn(a)} and the ${cn(c)}.`,['x-fork','the',K(a),'and-the',K(c)])}
 if(cap){const v=m.captured,defended=A.by(G1,m.to,op).length>0;
  if(prev&&prev.to===m.to&&(prev.flags.includes('c')||prev.flags.includes('e')))return R('Takes back.',['x-back']);
  if(VAL[m.piece]>VAL[v]+1&&defended)return R('A sacrifice.',['x-sac']);
  if(!defended||VAL[v]>VAL[m.piece])return R(`Wins the ${cn(v)}.`,['x-wins',K(v)])}
 if(!cap&&pt!=='k'&&pt!=='p'&&A.by(G1,m.to,op).some(s=>VAL[G1[s].type]<VAL[pt])&&!m.san.includes('+')){/* stepping on to an attacked square: say nothing clever */}
 if('brq'.includes(pt)){for(const t of att){const bh=A.behind(G1,m.to,t);if(bh&&G1[bh].color===op&&(G1[bh].type==='k'||(G1[bh].type==='q'&&G1[t].type!=='q'))&&G1[t].type!=='p'&&G1[t].type!=='k')return R(`Pins the ${cn(G1[t].type)} to the ${cn(G1[bh].type)}.`,['x-pins',K(G1[t].type),G1[bh].type==='k'?'x-toking':'x-toqueen'])}}
 if(big.length&&!chk){const t=G1[big[0]].type;if(m.piece==='p')return R(`Kicks the ${cn(t)}.`,['x-kicks',K(t)]);if(t!=='k')return R(`Attacks the ${cn(t)}.`,['x-attacks',K(t)])}
 if(!cap&&A.by(G0,m.from,op).length&&!A.by(G1,m.to,op).length&&m.piece!=='p'&&m.piece!=='k')return R('Steps out of danger.',['x-escapes']);
 if(m.piece==='p'&&!cap){const f=m.to[0],r=+m.to[1],adv=me==='w'?r:9-r;
  if('de'.includes(f)&&(r===4||r===5))return R('Takes the centre.',['x-centre']);
  if('cf'.includes(f)&&(r===4||r===5)&&adv===4)return R('Strikes at the centre from the side.',['x-side']);
  const passed=!Object.keys(G1).some(s=>G1[s].type==='p'&&G1[s].color===op&&Math.abs(FILES.indexOf(s[0])-FILES.indexOf(f))<=1&&(me==='w'?+s[1]>r:+s[1]<r));
  if(passed&&adv>=5)return R('The passed pawn marches.',['x-passed']);
  for(const t of ['b','q']){const s=Object.keys(G0).find(q=>G0[q].type===t&&G0[q].color===me&&q[1]===home&&A.from(G1,q).length>A.from(G0,q).length+1);if(s&&adv<=3)return R(`Opens a line for the ${cn(t)}.`,['x-opens',K(t)])}
  const kq=Object.keys(G1).find(s=>G1[s].type==='k'&&G1[s].color===me);if('gh'.includes(f)&&adv===3&&kq&&'gh'.includes(kq[0])&&kq[1]===home)return R('Gives the king a window.',['x-window']);
  if('cde'.includes(f)&&adv===3)return R('Supports the centre.',['x-supports']);
  return R('Gains space.',['x-space'])}
 if(pt==='b'&&'bg'.includes(m.to[0])&&(m.to[1]==='2'||m.to[1]==='7')&&m.from[1]===home)return R('On to the long diagonal.',['x-long']);
 if((pt==='b'||pt==='q'||pt==='n')&&n0>=24){const weak=me==='w'?'f7':'f2',ek=G1[me==='w'?'e8':'e1'];if(ek&&ek.type==='k'&&A.from(G1,m.to).includes(weak)&&(pt!=='n'||m.to[1]===(me==='w'?'5':'4')))return R(`Aims at ${weak}, the weakest square.`,['x-aims','sq-'+weak,'_','x-weak'])}
 if(pt==='q'&&m.from===(me==='w'?'d1':'d8'))return R('The queen comes out.',['x-queen-out']);
 if((pt==='n'||pt==='b')&&m.from[1]===home&&n0>=20)return R('Develops.',['x-develop']);
 if(pt==='r'){if(m.to[1]===(me==='w'?'7':'2'))return R('Lands on the seventh rank.',['x-seventh']);if(!Object.keys(G1).some(s=>G1[s].type==='p'&&s[0]===m.to[0])&&m.from[0]!==m.to[0])return R('Takes the open file.',['x-openfile'])}
 if(pt==='k'&&n0<=12&&(me==='w'?+m.to[1]>+m.from[1]:+m.to[1]<+m.from[1]))return R('The king steps up.',['x-kingup']);
 if(!cap){const newDef=A.from(G1,m.to).filter(t=>G1[t]&&G1[t].color===me&&G1[t].type!=='k'&&A.by(G1,t,op).length&&A.by(G0,t,me).length<A.by(G1,t,me).length);if(newDef.length){const t=G1[newDef[0]].type;return R(`Defends the ${cn(t)}.`,['x-defends',K(t)])}}
 return R('',[])}

// ===== the game, the coach strip, the story intro and every way of playing =====
let G=new Chess(),M=null,RUN=0,XR=false;
const Modes={};
const PT={p:'The Foot Soldier',n:'The Cavalier',b:'The Gunner',r:'The Tower',q:'The Queen',k:'The King'};
const strip=s=>s.replace(/[+#!?]/g,''), mvU=u=>({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]}), uci=m=>m.from+m.to+(m.promotion||'');
const lastMove=()=>{const h=G.history({verbose:true});return h.length?h[h.length-1]:null};
const sideName=c=>c==='w'?'White':'Black';
function setHead(t,s){$('#bttl').textContent=t;$('#bsub').textContent=s||''}
function coach(title,msg,o){o=o||{};$('#coach').classList.remove('open');$('#ctitle').textContent=title;$('#cmsg').textContent=msg||'';const p=$('#port');p.className='port '+(o.color||'w');p.innerHTML=`<svg viewBox="0 0 100 100" aria-hidden="true"><use href="#c-${o.piece||'k'}"/></svg>`}
function setActs(list){const el=$('#acts');el.classList.toggle('six',list.length>5);el.innerHTML=list.map((a,i)=>`<button type="button" data-i="${i}"${a.pri?' class="pri"':''}${a.on!=null?` aria-pressed="${!!a.on}"`:''}${a.aria?` aria-label="${esc(a.aria)}"`:''}>${a.emo?`<span class="emo" aria-hidden="true">${a.emo}</span>`:ic(a.icon)}<span>${esc(a.label)}</span></button>`).join('');el.onclick=e=>{const b=e.target.closest('button');if(b){ac();list[+b.dataset.i].fn()}}}
function evalBar(w){const e=$('#evb');e.style.visibility=w==null?'hidden':'';if(w==null)return;$('#evb i').style.width=Math.max(3,Math.min(97,w))+'%';$('#evb').setAttribute('aria-label',`Balance: White ${Math.round(w)} percent`)}
function bursts(m){if(m.san.includes('#'))Board.burst('MATE!',m.to,'red');else if(m.san.includes('+'))Board.burst('CHECK!',m.to,'red');else if(m.flags.includes('c')||m.flags.includes('e'))Board.burst(['POW!','BAM!','CRACK!','WHAM!'][(m.to.charCodeAt(0)+m.to.charCodeAt(1))%4],m.to)}
const BAL={'x-safe':'Safe at last!','x-double':'Double check!','x-discover':'Surprise! Check!','x-newqueen':'I am a queen now!','x-blocks':'I block the check!','x-fork':'Fork! Two at once!','x-back':'I take back!','x-sac':'A sacrifice!','x-wins':'Got the $!','x-pins':'Pinned! Do not move!','x-kicks':'Shoo, $!','x-attacks':'I am after the $!','x-escapes':'Out of danger!','x-centre':'The centre is mine!','x-side':'I hit the centre from the side!','x-passed':'Nobody can stop me!','x-opens':'Come out, $!','x-window':'Fresh air for the king!','x-supports':'I hold the centre!','x-space':'More room for us!','x-long':'The long diagonal is mine!','x-aims':'I see $!','x-queen-out':'Here I come!','x-develop':'Ready for battle!','x-seventh':'On the seventh rank!','x-openfile':'This file is mine!','x-kingup':'The king marches!','x-defends':'I have got you, $!'};
function balloon(ex,m){if(m.san.includes('#'))return 'Checkmate!';const k=ex.keys[0];if(!BAL[k])return m.san.includes('+')?'Check!':'';const a=ex.keys.find(x=>x.startsWith('pc-')||x.startsWith('sq-'));return BAL[k].replace('$',a?(a.startsWith('pc-')?NAME[a[3].toLowerCase()]:a.slice(3)):'you')}
// caption, character and voice for one move; resolves to the seconds of speech
function told(fen,m,prev,o){o=o||{};const ex=explain(fen,m,prev),h=G.history().length;if(!$('#bsub').hidden&&M!==Modes.explore)$('#bsub').textContent=Math.ceil(h/2)+(m.color==='w'?'. ':'… ')+m.san;coach(PT[m.piece],moveWords(m)+'.'+(ex.text?' '+ex.text:''),{piece:m.piece,color:m.color});if(Board.alive)bursts(m);Board.say(o.talk&&S.story?m.to:null,o.talk?balloon(ex,m):'');return Voice.say(o.brief?moveKeys(m):[...moveKeys(m),'_',...ex.keys],o.queue)}
function go(name,args){RUN++;Engine.boot();Voice.warm();['map','piece','end','play','tree','review'].forEach(g=>Engine.cancel(g));Voice.stop();Reader.stop();Story.drop();Board.clear();Board.locked=false;if(M&&M.leave)M.leave();M=Modes[name];Board.h=M.h||{};UI.screen('board',name==='hub'?args.k:M.tab);Board.setAlive(S.story&&name!=='setup');M.enter(args||{},RUN)}
const ORD={o:()=>DATA.openings.chapters.flatMap(c=>c.items),p:()=>DATA.plans.groups.flatMap(c=>c.items),e:()=>DATA.endings.groups.flatMap(c=>c.items)};
function nextId(k,after){const list=ORD[k]();if(after){const i=list.indexOf(after);for(let j=1;j<=list.length;j++){const id=list[(i+j)%list.length];if(!ST.done[k][id])return id}return list[(i+1)%list.length]}return list.find(id=>!ST.done[k][id])||list[0]}
const dueList=()=>Object.keys(ST.deck).filter(id=>ST.deck[id].due<=today()&&DATA.openings.items[id]).sort((a,b)=>ST.deck[a].due<ST.deck[b].due?-1:1);
function markDone(k,id,clean){ST.done[k][id]=(ST.done[k][id]||0)+1;if(k==='o'){const d=ST.deck[id]||{n:0};d.n=clean?Math.min(4,d.n+1):Math.max(1,d.n);d.due=addDays(today(),[1,3,7,30][d.n-1]);ST.deck[id]=d;day().reviews++}saveST()}
function wiggleHint(w,strong){if(!w)return;Board.wiggle(w.from);if(strong)Board.arrows([{from:w.from,to:w.to,kind:'g'}])}

// ---- the cinematic: rumble, twist, the pieces wake, then a title card ----
const Story={fin:null,seen:{},
 drop(){if(this.fin){const f=this.fin;this.fin=null;f(null)}},
 async open(o,t){Board.locked=true;
  if(o.auto)use('story');
  if(o.fx&&S.story&&!calm()){Board.setAlive(false);SFX.rumble();hap([70,40,70,40,140]);await Board.fx('rumble',620);if(t!==RUN)return null;
   SFX.whoosh();later(()=>{if(t===RUN){Board.setAlive(true);SFX.pop()}},500);await Board.fx('twist',960);if(t!==RUN)return null}
  else Board.setAlive(S.story);
  const card=Board.card(`${o.scene?`<svg class="scn" viewBox="0 0 240 96" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><use href="#sc-${o.scene}"/></svg>`:''}<small>${esc(o.kicker)}</small><h3${o.title.length>15?' class="long"':''}>${esc(o.title)}</h3><p${o.say?` data-say="${o.say}"`:''}>${esc(o.plot)}</p><div class="row">${o.btns.map((b,i)=>`<button type="button" class="btn${i?' plain':''}" data-k="${b[0]}">${esc(b[1])}</button>`).join('')}</div>`);
  if(o.scene){card.classList.add('has-scn');if(card.scrollHeight>card.clientHeight+2){card.classList.remove('has-scn');card.firstChild.remove()}}
  SFX.thud();announce(o.title+'. '+o.plot);
  return new Promise(res=>{let done=false;const fin=k=>{if(done)return;done=true;this.fin=null;Reader.stop();Board.uncard();res(t===RUN?k:null)};this.fin=fin;
   card.onclick=e=>{const b=e.target.closest('button');if(b){ac();fin(b.dataset.k)}};
   if(o.say&&S.sound&&S.speak&&Reader.has(o.say))Reader.one(o.say).then(ok=>{if(ok&&o.auto&&!done)later(()=>fin(o.btns[0][0]),450)})})}
};

// ---- section hubs: what each bottom tab opens on ----
Modes.hub={
 async enter(a,t){const k=this.k=a.k;this.tab=k;G=new Chess();Board.game=G;Board.setFlip(false);Board.last=null;Board.render();evalBar(null);setActs(HUB[k].acts());
  const first=!Story.seen[k];Story.seen[k]=1;const H=HUB[k],info=H.info();setHead(H.title,'');coach(H.title,info.line,{piece:H.piece});
  const pick=await Story.open({kicker:H.kicker,title:H.title,plot:TXT['ui-sec-'+k].replace(/^[^.]+\.\s*/,''),say:first?'ui-sec-'+k:null,scene:H.scene,btns:info.btns,fx:first},t);if(pick==null)return;H.pick(pick,info)}
};
const HUB={
 open:{title:'Cannon Fever',kicker:'Book one · 101 openings',piece:'b',scene:'italian',acts:()=>[{icon:'lib',label:'Library',pri:true,fn:()=>UI.library('o')},{icon:'map',label:'Free map',fn:()=>go('explore')},{icon:'more',label:'More',fn:()=>UI.more()}],
  info(){const due=dueList(),n=Object.keys(ST.done.o).length,id=due[0]||nextId('o'),it=DATA.openings.items[id];return {id,due:!!due.length,line:`${n} of 101 learned${due.length?`, ${due.length} due for review`:''}. Next: ${it.t}.`,btns:[['next',due.length?'Review: '+it.t:'Continue'],['lib','Library'],['map','Free map']]}},
  pick(p,i){if(p==='next')go('lesson',{id:i.id,review:i.due});else if(p==='map')go('explore');else{go('explore');UI.library('o')}}},
 mid:{title:'The Forge',kicker:'Book two · 50 plans and patterns',piece:'n',scene:'pieces',acts:()=>[{icon:'lib',label:'All plans',pri:true,fn:()=>UI.library('p')},{icon:'more',label:'More',fn:()=>UI.more()}],
  info(){const n=Object.keys(ST.done.p).length,id=nextId('p');return {id,line:`${n} of 50 done. Next: ${DATA.plans.items[id].t}.`,btns:[['next','Continue'],['lib','All plans']]}},
  pick(p,i){go('plan',{id:i.id,quiet:p!=='next'});if(p!=='next')UI.library('p')}},
 end:{title:"The King's Walk",kicker:'Book three · 47 endgames',piece:'k',scene:'pawns',acts:()=>[{icon:'lib',label:'All endings',pri:true,fn:()=>UI.library('e')},{icon:'more',label:'More',fn:()=>UI.more()}],
  info(){const n=Object.keys(ST.done.e).length,id=nextId('e');return {id,line:`${n} of 47 done. Next: ${DATA.endings.items[id].t}.`,btns:[['next','Continue'],['lib','All endings']]}},
  pick(p,i){go('ending',{id:i.id,quiet:p!=='next'});if(p!=='next')UI.library('e')}},
 play:{title:'The Table',kicker:'Play',piece:'q',scene:'mates',acts:()=>[{icon:'plus',label:'New game',pri:true,fn:()=>UI.newGame()},{icon:'star',label:'Puzzles',fn:()=>UI.puzzles()},{icon:'more',label:'More',fn:()=>UI.more()}],
  info(){const sv=LS.get('game',null);return {line:sv?'You have a game in progress.':'Pick a level and a colour.',btns:sv?[['resume','Resume game'],['new','New game']]:[['new','New game'],['puz','Puzzles']]}},
  pick(p){if(p==='resume')go('play',{resume:true});else if(p==='puz')UI.puzzles();else UI.newGame()}}
};

// ---- the opening map: move both sides, every move rated ----
Modes.explore={tab:'open',top:null,cache:{},
 h:{canPick:(s,p)=>p.color===G.turn(),move:mv=>Modes.explore.move(mv),select:s=>Modes.explore.select(s),hover:s=>Modes.explore.hover(s)},
 enter(a,t){G=new Chess();if(a.fen)G.load(a.fen);if(a.moves)for(const s of a.moves){if(!G.move(s))break}this.free=!!a.fen;Board.game=G;Board.setFlip(!!a.flip);Board.last=lastMove();Board.render();this.name='';
  setHead(this.free?'Analysis board':'Opening map','');this.acts();coach(this.free?'Analysis board':'The opening map',TXT['ui-map'].replace(/^[^.]+\.\s*/,''),{piece:'b'});this.pos()},
 acts(){setActs([{icon:'undo',label:'Back',fn:()=>this.back()},{icon:'bulb',label:'Best',fn:()=>this.hint()},{icon:'tree',label:'Branches',pri:true,fn:()=>UI.map()},{emo:'🕸️',label:'My web',aria:'My web: save, reopen, change, share or delete your own lines',fn:()=>UI.web()},{icon:'camera',label:'Photo',fn:()=>Vision.snap()},{icon:'more',label:'More',fn:()=>UI.more()}])},
 async pos(){const t=RUN,fen=G.fen();Board.arrows([]);this.top=null;this.tried=new Set();Engine.cancel('piece');Engine.cancel('tree');
  if(!this.free)loadNames().then(N=>{if(t!==RUN||fen!==G.fen())return;const h=G.history();let n='';for(let i=h.length;i>0;i--){if(N[h.slice(0,i).join(' ')]){n=N[h.slice(0,i).join(' ')];break}}this.name=n;setHead('Opening map',n)});
  if(G.game_over()){coach('Game over',G.in_checkmate()?'Checkmate.':'A draw.',{piece:'k'});UI.mapFill();return}
  const r=await Engine.run(fen,{multipv:5,ms:800,depth:16,group:'map',pri:1,requeue:true});if(t!==RUN||fen!==G.fen()||!r||!r.length)return;
  this.top=r.map(l=>({uci:l.uci,p:wpct(l),cp:cpOf(l)}));evalBar(G.turn()==='w'?this.top[0].p:100-this.top[0].p);if(!Board.sel&&!Board.hov)this.topArrows();UI.mapFill()},
 topArrows(){if(!this.top)return;const tp=this.top[0].p;Board.arrows(this.top.slice(0,3).map(x=>({from:x.uci.slice(0,2),to:x.uci.slice(2,4),kind:kind(x.p,tp),label:x.p+'%'})))},
 async piece(s){const fen=G.fen(),t=RUN,key=fen+s,ms=G.moves({square:s,verbose:true});if(!ms.length){Board.arrows([]);return}
  let r=this.cache[key];if(!r){Engine.cancel('piece');const u=[...new Set(ms.filter(m=>!m.promotion||m.promotion==='q').map(uci))];r=await Engine.run(fen,{multipv:u.length,searchmoves:u,ms:Math.min(1000,260+70*u.length),depth:12,group:'piece',pri:2});if(!r||!r.length)return;this.cache[key]=r}
  if(t!==RUN||fen!==G.fen()||(Board.sel||Board.hov)!==s)return;const tp=this.top?this.top[0].p:Math.max(...r.map(wpct));
  Board.arrows(r.map(l=>({from:l.uci.slice(0,2),to:l.uci.slice(2,4),kind:kind(wpct(l),tp),label:wpct(l)+'%'})));
  if(this.top&&this.top[0].uci.slice(0,2)!==s){this.tried.add(s);if(this.tried.size>=2)Board.wiggle(this.top[0].uci.slice(0,2),1400)}},
 select(s){if(s)this.piece(s);else this.topArrows()},
 hover(s){if(Board.sel)return;if(s&&Board.canPick(s))this.piece(s);else this.topArrows()},
 move(mv){const fen=G.fen(),prev=lastMove(),m=G.move(mv);if(!m)return;if(this.top){const i=this.top.findIndex(x=>x.uci===uci(m));day().moves++;if(i>=0&&kind(this.top[i].p,this.top[0].p)==='g')day().good++;saveST()}
  Board.show(m);told(fen,m,prev);if(Object.keys(this.cache).length>60)this.cache={};this.pos()},
 play(u){if(M!==this)return;const m=G.moves({verbose:true}).find(x=>uci(x)===u);if(m)this.move(m)},
 back(){if(!G.undo())return;Board.last=lastMove();Board.sel=null;Board.targets=[];Board.render();SFX.tick();this.pos()},
 hint(){if(!this.top){toast('Still thinking…');return}const u=this.top[0].uci;Voice.say(['fb-hint']);wiggleHint({from:u.slice(0,2),to:u.slice(2,4)},true)}
};

// ---- an opening lesson: story, watch, then play it from memory ----
Modes.lesson={tab:'open',
 h:{canPick:(s,p)=>p.color===Modes.lesson.it.s&&p.color===G.turn(),move:mv=>Modes.lesson.move(mv)},
 async enter(a,t){const cu=this.custom=a.custom||null,it=this.it=cu?{t:cu.name,f:'mine',s:cu.s||'w',m:cu.moves,idea:'Your own line from My 🕸️. Play it from memory.',plot:'You spun this thread yourself. Watch it once, then walk it from memory.'}:DATA.openings.items[a.id];this.id=cu?null:a.id;const ch=DATA.openings.chapters.find(c=>c.id===it.f)||{title:'My 🕸️'};this.phase='intro';this.hinted=-1;
  G=new Chess();Board.game=G;Board.setFlip(it.s==='b');Board.last=null;Board.render();Board.locked=true;evalBar(null);setHead(it.t,ch.title);this.acts();coach(it.t,it.idea,{piece:'k',color:it.s});if(this.id)LS.set('last-o',a.id);
  let pick='try';if(!a.review&&!a.quiet){pick=await Story.open({kicker:ch.title,title:it.t,plot:it.plot,say:this.id?'o-'+a.id:null,scene:it.f,btns:[['watch','Watch'],['try','My turn']],fx:true,auto:true},t);if(pick==null)return}
  if(pick==='watch'){await this.watch(t);if(t!==RUN)return}
  this.practice(t)},
 acts(done){const cu=this.custom;setActs([{icon:'restart',label:'Replay',fn:()=>go('lesson',cu?{custom:cu}:{id:this.id})},{icon:'bulb',label:'Hint',fn:()=>this.hint()},cu?{emo:'🕸️',label:'My web',pri:!!done,fn:()=>UI.web()}:{icon:'lib',label:'Library',fn:()=>UI.library('o')},cu?{icon:'map',label:'Map',fn:()=>Web.open(cu)}:{icon:'next',label:'Next',pri:!!done,fn:()=>go('lesson',{id:nextId('o',this.id)})},{icon:'more',label:'More',fn:()=>UI.more()}])},
 async watch(t){const it=this.it;this.phase='watch';G.reset();Board.last=null;Board.render();coach('Watch first','The pieces show you the line.',{piece:'k',color:it.s});const d0=await Voice.say(['fb-watch']);await sleep(d0*1000+350);if(t!==RUN)return;let prev=null;
  for(let i=0;i<it.m.length;i++){const fen=G.fen(),m=G.move(it.m[i]);if(!m)break;Board.show(m,{ms:380});const d=await told(fen,m,prev,{talk:true});await sleep(Math.max(1150,d*1000+380));if(t!==RUN)return;prev=m}
  await sleep(500)},
 practice(t){const it=this.it;this.phase='play';G.reset();Board.last=null;Board.arrows([]);Board.render();this.i=0;this.errs=0;this.clean=true;
  coach('Your turn',`You are ${sideName(it.s)}. ${it.idea}`,{piece:'k',color:it.s});Voice.say(['fb-your']);this.auto(t)},
 want(){const w=strip(this.it.m[this.i]||'');return G.moves({verbose:true}).find(x=>strip(x.san)===w)},
 auto(t){const it=this.it;if(this.i>=it.m.length){this.finish();return}if((this.i%2===0)===(it.s==='w')){Board.locked=false;return}
  Board.locked=true;later(()=>{if(t!==RUN)return;const fen=G.fen(),prev=lastMove(),m=G.move(it.m[this.i]);this.i++;if(m){Board.show(m);told(fen,m,prev,{brief:true,queue:true})}this.auto(t)},this.i?800:1200)},
 move(mv){const it=this.it,w=this.want(),fen=G.fen(),prev=lastMove(),m=G.move(mv);if(!m)return;day().moves++;
  if(w&&uci(m)===uci(w)){day().good++;saveST();this.i++;this.errs=0;Board.arrows([]);Board.show(m);told(fen,m,prev,{brief:true});this.auto(RUN)}
  else{G.undo();Board.render();SFX.bad();hap([30,40,30]);this.errs++;this.clean=false;saveST();coach('Not that one',this.errs>=2&&w?`Hint: it is a ${NAME[w.piece]} move.`:'Try again. Remember the story.',{piece:'k',color:it.s});Voice.say(['fb-try']);if(this.errs>=2)wiggleHint(w,this.errs>=3)}},
 hint(){if(this.phase!=='play'||Board.locked)return;const w=this.want();if(!w)return;this.clean=false;Voice.say(['fb-hint']);wiggleHint(w,this.hinted===this.i);this.hinted=this.i},
 finish(){Board.locked=true;this.phase='done';if(this.custom){const w=Web.get(this.custom.id);if(w){w.ok=(w.ok||0)+1;Web.store()}day().reviews++;saveST();hap([40,60,40,60,140]);later(()=>{SFX.win();Board.burst('LEARNED!',null,'green');Voice.say(['fb-learned'],true)},650);coach('Your line is learned',`${this.clean?'A clean run. ':''}Tap My web to practise another, or Map to change this one.`,{piece:'k',color:this.it.s});this.acts(true);return}markDone('o',this.id,this.clean);const d=ST.deck[this.id],n=[1,3,7,30][d.n-1];hap([40,60,40,60,140]);later(()=>{SFX.win();Board.burst('LEARNED!',null,'green');Voice.say(['fb-learned'],true)},650);
  coach('Line learned',`${this.clean?'A clean run. ':''}It comes back for review in ${n} day${n>1?'s':''}. Tap Next for the next story.`,{piece:'k',color:this.it.s});this.acts(true)}
};

// ---- middlegame: a plan shown with ghost moves, or a knock-out to find ----
Modes.plan={tab:'mid',
 h:{canPick:(s,p)=>p.color===G.turn()&&p.color===Modes.plan.it.s,move:mv=>Modes.plan.move(mv)},
 async enter(a,t){const it=this.it=DATA.plans.items[a.id];this.id=a.id;const gr=DATA.plans.groups.find(g=>g.id===it.g),shot=!!it.line;this.i=0;this.errs=0;this.phase='intro';this.hinted=-1;
  G=new Chess(it.fen);Board.game=G;Board.setFlip(it.s==='b');Board.last=null;Board.render();Board.locked=true;evalBar(null);setHead(it.t,gr.title);this.acts();coach(it.t,it.idea,{piece:'k',color:it.s});
  let pick='try';if(!a.quiet){pick=await Story.open({kicker:'The Forge · '+gr.title,title:it.t,plot:it.idea,say:'p-'+a.id,scene:it.g,btns:shot?[['try','Find it']]:[['watch','Show the plan'],['try','My move']],fx:true,auto:true},t);if(pick==null)return}
  if(pick==='watch'&&!shot){await this.demo(t);if(t!==RUN)return}
  this.phase='play';Board.locked=false;coach('Your move',`${sideName(it.s)} to play. ${shot?'Find the knock-out.':'Make the move that starts the plan.'}`,{piece:'k',color:it.s});Voice.say([it.s==='w'?'fb-wmove':'fb-bmove'])},
 acts(done){const shot=this.it&&this.it.line;setActs([{icon:'restart',label:'Replay',fn:()=>go('plan',{id:this.id})},{icon:'bulb',label:'Hint',fn:()=>this.hint()},{icon:'lib',label:'Plans',fn:()=>UI.library('p')},{icon:'next',label:'Next',pri:!!done,fn:()=>go('plan',{id:nextId('p',this.id)})},{icon:'more',label:'More',fn:()=>UI.more()}])},
 async demo(t){const it=this.it,B=it.beats.length,N=it.ghost.length,virt={},arr=[];this.phase='demo';
  for(let j=0;j<B;j++){let lead={piece:'k',color:it.s};const mine=it.ghost.map((u,i)=>[u,i]).filter(x=>Math.min(B-1,Math.floor(x[1]*B/Math.max(N,B)))===j);
   if(mine.length){const p=virt[mine[0][0].slice(0,2)]||G.get(mine[0][0].slice(0,2));if(p)lead={piece:p.type,color:p.color}}
   coach(`The plan · ${j+1} of ${B}`,it.beats[j],lead);
   for(const [u] of mine){const from=u.slice(0,2),to=u.slice(2,4),p=virt[from]||G.get(from);if(!p)continue;virt[to]=p;arr.push({from,to,kind:'b',w:11,o:.8});Board.arrows(arr);Board.ghost(p.color+p.type.toUpperCase(),from,to);SFX.whoosh();hap(15);await sleep(1100);if(t!==RUN)return}
   await sleep(1700);if(t!==RUN)return}
  Board.clearGhosts();Board.arrows([])},
 want(){const it=this.it,w=strip(it.line?it.line[this.i]:it.accept[0]);return G.moves({verbose:true}).find(x=>strip(x.san)===w)},
 move(mv){const it=this.it,fen=G.fen(),prev=lastMove(),m=G.move(mv);if(!m)return;day().moves++;
  if(it.line){const want=it.line[this.i];if(!(strip(m.san)===strip(want)||(want.includes('#')&&m.san.includes('#')))){this.wrong(false);return}
   day().good++;saveST();this.i++;Board.arrows([]);Board.show(m);told(fen,m,prev);if(this.i>=it.line.length||G.game_over()){this.finish('fb-solved');return}
   Board.locked=true;const t=RUN;later(()=>{if(t!==RUN)return;const f2=G.fen(),r=G.move(it.line[this.i]);this.i++;if(r){Board.show(r);told(f2,r,m,{brief:true,queue:true})}if(this.i>=it.line.length||G.game_over())this.finish('fb-solved');else Board.locked=false},1000)}
  else if(it.accept.map(strip).includes(strip(m.san))){day().good++;saveST();Board.show(m);told(fen,m,prev);this.finish('fb-plan')}
  else this.wrong(true)},
 wrong(plan){G.undo();const w=this.want();Board.render();SFX.bad();hap([30,40,30]);this.errs++;saveST();
  coach(plan?'A different idea':'Not that one',this.errs>=2&&w?`Hint: look at the ${NAME[w.piece]} on ${w.from}.`:(plan?'That is not the plan. Think about the story and try again.':'Try again. Look at checks and captures first.'),{piece:'k',color:this.it.s});Voice.say([plan&&this.errs===1?'fb-notplan':'fb-try']);if(this.errs>=2)wiggleHint(w,this.errs>=3)},
 hint(){if(this.phase!=='play'||Board.locked)return;const w=this.want();if(!w)return;this.errs=Math.max(this.errs,1);Voice.say(['fb-hint']);wiggleHint(w,this.hinted===this.i);this.hinted=this.i},
 finish(k){const it=this.it;Board.locked=true;this.phase='done';markDone('p',this.id,!this.errs);hap([40,60,40,60,140]);later(()=>{SFX.win();Board.burst(it.line?'SOLVED!':'THE PLAN!',null,'green');Voice.say([k],true)},700);
  coach(it.line?'Solved':'That is the plan',(it.beats?it.beats.join(' '):it.idea)+' Tap Next.',{piece:'k',color:it.s});this.acts(true)}
};

// ---- endgames: you play, the engine defends ----
const GOAL={mate:'Checkmate the king.',promote:'Get a pawn safely to the far side.',strip:'Win the last enemy piece.'};
Modes.ending={tab:'end',
 h:{canPick:(s,p)=>p.color===G.turn()&&p.color===Modes.ending.it.s,move:mv=>Modes.ending.move(mv)},
 async enter(a,t){const it=this.it=DATA.endings.items[a.id];this.id=a.id;const gr=DATA.endings.groups.find(g=>g.id===it.g);this.phase='intro';
  G=new Chess(it.fen);Board.game=G;Board.setFlip(it.s==='b');Board.last=null;Board.render();Board.locked=true;evalBar(50);setHead(it.t,gr.title);this.acts();coach(it.t,it.idea,{piece:'k',color:it.s});
  let pick='try';if(!a.quiet){pick=await Story.open({kicker:"The King's Walk · "+gr.title,title:it.t,plot:it.plot,say:'e-'+a.id,scene:it.g==='queens'?'queens-e':it.g,btns:[['watch','Watch'],['try','My turn']],fx:true,auto:true},t);if(pick==null)return}
  if(pick==='watch'){await this.demo(t);if(t!==RUN)return}
  this.practice(t)},
 acts(done){setActs([{icon:'undo',label:'Undo',fn:()=>this.undo()},{icon:'bulb',label:'Hint',fn:()=>this.hint()},{icon:'lib',label:'Endings',fn:()=>UI.library('e')},done?{icon:'next',label:'Next',pri:true,fn:()=>go('ending',{id:nextId('e',this.id)})}:{icon:'restart',label:'Restart',fn:()=>go('ending',{id:this.id,quiet:true})},{icon:'more',label:'More',fn:()=>UI.more()}])},
 async demo(t){const it=this.it;this.phase='watch';coach('Watch first','The engine shows how the first moves go.',{piece:'k',color:it.s});Voice.say(['fb-watch']);
  const r=await Engine.run(it.fen,{ms:1500,depth:24,group:'end',pri:2,fb:true,wait:9000});if(t!==RUN)return;let prev=null;
  if(r&&r[0]&&r[0].fb){coach('Engine still loading','Try it yourself first. The engine will show the way once it is ready.',{piece:'k',color:it.s});await sleep(2200);return}
  for(const u of (r&&r[0]?r[0].pv.slice(0,8):[])){const fen=G.fen(),m=G.move(mvU(u));if(!m)break;Board.show(m,{ms:380});const d=await told(fen,m,prev,{talk:true});await sleep(Math.max(1150,d*1000+380));if(t!==RUN)return;prev=m;if(G.game_over())break}
  await sleep(700)},
 practice(t){const it=this.it;this.phase='play';G.load(it.fen);Board.last=null;Board.arrows([]);Board.render();this.n=0;this.slips=0;this.base=null;this.hinted=null;
  coach('Your turn',`You are ${sideName(it.s)}. ${it.goal==='win'?GOAL[it.how]:'Hold the draw.'} ${it.idea}`,{piece:'k',color:it.s});Voice.say(['fb-your']);
  if(G.turn()!==it.s)this.reply(t,null);else{Board.locked=false;this.prep(t)}},
 async prep(t){const fen=G.fen(),r=await Engine.run(fen,{ms:450,depth:18,group:'end',pri:1});if(t!==RUN||fen!==G.fen()||!r||!r[0])return;this.base={fen,cp:cpOf(r[0]),uci:r[0].uci};const p=wpct(r[0]);evalBar(G.turn()==='w'?p:100-p)},
 bare(){const g=A.grid(G),s=this.it.s;return !Object.values(g).some(p=>p.color!==s&&p.type!=='k')&&Object.values(g).some(p=>p.color===s&&'qr'.includes(p.type))},
 async move(mv){const it=this.it,t=RUN,fen=G.fen(),prev=lastMove(),known=this.base&&this.base.fen===fen,before=known?this.base.cp:null,isBest=known&&this.base.uci===mv.from+mv.to+(mv.promotion||''),m=G.move(mv);if(!m)return;day().moves++;Board.arrows([]);Board.show(m);told(fen,m,prev);Board.locked=true;
  if(G.in_checkmate()){day().good++;this.win(false);return}
  if(G.game_over()){if(it.goal==='draw')this.win(true);else this.slip(G.in_stalemate()?'Stalemate! The king has no move and is not in check, so it is only a draw.':'That is only a draw now.',m,t);return}
  if(it.goal==='win'&&it.how!=='mate'&&this.bare()){day().good++;this.win(false);return}
  this.reply(t,m,before,isBest)},
 async reply(t,m,before,isBest){const it=this.it;Board.locked=true;const fen=G.fen(),r=await Engine.run(fen,{ms:650,depth:20,group:'end',pri:3,fb:true});if(t!==RUN||fen!==G.fen())return;let l=r&&r[0];if(!l){Board.locked=false;return}
  if(m){let mine=-cpOf(l),bad;
   // a slip is only called when a second, longer look agrees; the engine's own first choice is never called a slip
   if(it.goal==='win')bad=it.how==='mate'?(!!G.get(l.uci.slice(2,4))&&mine<150):(mine<150&&(before==null||before>=300));else bad=mine<=-350&&(before==null||before-mine>=250);
   if(bad&&(isBest||l.fb))bad=false;
   if(bad){const r2=await Engine.run(fen,{ms:1300,depth:26,group:'end',pri:3});if(t!==RUN||fen!==G.fen())return;if(r2&&r2[0]){l=r2[0];mine=-cpOf(l);bad=it.goal==='win'?mine<150:mine<=-350}}
   if(bad){this.slip(it.goal==='win'?(it.how==='mate'?'That loses a piece, and the checkmate with it.':'After that move the win is gone.'):'After that move the game is lost.',m,t);return}
   if(it.goal==='win'&&it.how==='promote'&&m.promotion&&mine>=400){day().good++;this.win(false);return}
   day().good++;this.n++;saveST();if(it.goal==='draw'&&this.n>=(it.n||8)){this.win(true);return}
   await sleep(380);if(t!==RUN)return}
  const rm=G.move(mvU(l.uci));if(!rm){Board.locked=false;return}Board.show(rm);told(fen,rm,m,{brief:true,queue:true});
  if(G.in_checkmate()){this.lose('Checkmate. Start again and try a different way.');return}
  if(G.game_over()){if(it.goal==='draw')this.win(true);else this.lose('It ended in a draw. Start again.');return}
  if(it.goal==='win'&&!Object.values(A.grid(G)).some(p=>p.color===it.s&&p.type!=='k')){this.lose('Your last piece is gone. Start again.');return}
  Board.locked=false;this.prep(t)},
 async slip(msg,m,t){const it=this.it;this.slips++;SFX.bad();hap([30,40,30]);Board.burst('SLIP!',m.to,'red');coach('That lets it slip',msg+' Taking it back. Try another move.',{piece:'k',color:it.s});Voice.say([it.goal==='win'?'fb-slip':'fb-try'],true);await sleep(1700);if(t!==RUN)return;G.undo();Board.last=lastMove();Board.render();Board.locked=false;this.prep(t)},
 win(held){const it=this.it;Board.locked=true;this.phase='done';markDone('e',this.id,!this.slips);hap([40,60,40,60,140]);later(()=>{SFX.win();Board.burst(held?'HELD!':'WON!',null,'green');Voice.say([held?'fb-held':'fb-won'],true)},700);coach(held?'You held the draw':'You won it',it.idea+' Tap Next.',{piece:'k',color:it.s});this.acts(true)},
 lose(msg){Board.locked=true;this.phase='lost';SFX.bad();coach('Not this time',msg,{piece:'k',color:this.it.s})},
 undo(){if(this.phase!=='play'||Board.locked)return;const h=G.history().length;if(h<2)return;G.undo();G.undo();Board.last=lastMove();Board.render();SFX.tick();this.prep(RUN)},
 async hint(){if(this.phase!=='play'||Board.locked)return;if(!this.base||this.base.fen!==G.fen())await this.prep(RUN);const b=this.base;if(!b||b.fen!==G.fen()){toast('Still thinking…');return}this.slips=Math.max(this.slips,1);Voice.say(['fb-hint']);wiggleHint(mvU(b.uci),this.hinted===b.fen);this.hinted=b.fen}
};

// ---- play the computer or a friend ----
const LEVELS=[['New player',0,1,.35],['Beginner',0,2,.15],['Casual',3,4,0],['Club',6,6,0],['Strong club',9,8,0],['Expert',13,10,0],['Master',17,13,0],['Full engine',20,0,0]];
const CLOCKS=[[0,'No clock'],[5,'5 minutes'],[10,'10 minutes'],[15,'15 min + 10 s']];
let clockT=0;
const fmtT=s=>{s=Math.max(0,Math.ceil(s));return Math.floor(s/60)+':'+pad2(s%60)};
Modes.play={tab:'play',cfg:Object.assign({vs:'cpu',level:1,colour:'w',clock:0},LS.get('play',{})),on:false,
 h:{canPick:(s,p)=>{const P=Modes.play;return P.on&&p.color===G.turn()&&(P.cfg.vs==='friend'||p.color===P.me)},move:mv=>Modes.play.move(mv)},
 enter(a,t){const c=this.cfg,sv=a.resume?LS.get('game',null):null;G=new Chess();
  if(sv){G.load_pgn(sv.pgn);this.me=sv.me;c.vs=sv.vs;c.level=sv.level;this.time=sv.time;this.inc=sv.inc||0}
  else{if(a.fen)G.load(a.fen);this.me=c.vs==='friend'?'w':(a.fen?G.turn():(c.colour==='r'?(Math.random()<.5?'w':'b'):c.colour));this.time=c.clock?[c.clock*60,c.clock*60]:null;this.inc=c.clock===15?10:0;LS.set('play',c)}
  Board.game=G;Board.setFlip(this.me==='b');Board.last=lastMove();Board.render();this.on=true;evalBar(null);
  setHead('The Table',c.vs==='cpu'?`Level ${c.level+1} · ${LEVELS[c.level][0]}`:'Two players');this.acts();this.clock();
  coach('Game on',c.vs==='cpu'?`You are ${sideName(this.me)}. Good luck.`:'White moves first. Pass the screen after each move.',{piece:'k',color:this.me});Voice.say([G.turn()==='w'?'fb-wmove':'fb-bmove']);
  if(!this.end()&&c.vs==='cpu'&&G.turn()!==this.me)this.cpu(t)},
 leave(){clearInterval(clockT);$('#clocks').classList.remove('on');$('#bsub').hidden=false;this.save()},
 save(){if(this.on&&G.history().length)LS.set('game',{pgn:G.pgn(),me:this.me,vs:this.cfg.vs,level:this.cfg.level,time:this.time,inc:this.inc});else if(!this.on)LS.set('game',null)},
 acts(){setActs([{icon:'plus',label:'New',fn:()=>UI.newGame()},{icon:'undo',label:'Undo',fn:()=>this.undo()},{icon:'bulb',label:'Hint',fn:()=>this.hint()},{icon:'chart',label:'Review',pri:!this.on,fn:()=>UI.review(G.pgn(),this.cfg.vs==='cpu'?this.me:null)},{icon:'more',label:'More',fn:()=>UI.more()}])},
 clock(){clearInterval(clockT);const box=$('#clocks');if(!this.time){box.classList.remove('on');$('#bsub').hidden=false;return}box.classList.add('on');$('#bsub').hidden=true;let last=Date.now();
  const draw=()=>{const top=this.me==='w'?1:0;$('#ck0').textContent=fmtT(this.time[top]);$('#ck1').textContent=fmtT(this.time[1-top]);const tw=G.turn()==='w'?0:1;$('#ck0').classList.toggle('act',this.on&&tw===top);$('#ck1').classList.toggle('act',this.on&&tw!==top)};draw();
  clockT=setInterval(()=>{const now=Date.now(),dt=(now-last)/1000;last=now;if(!this.on||!G.history().length)return;const i=G.turn()==='w'?0:1;this.time[i]-=dt;if(this.time[i]<=0){this.time[i]=0;draw();this.finish(`${sideName(i?'w':'b')} wins on time.`,i?'fb-wwin':'fb-bwin');return}draw()},250)},
 move(mv){const fen=G.fen(),prev=lastMove(),m=G.move(mv);if(!m)return;Board.arrows([]);Board.show(m);this.after(fen,m,prev,true)},
 after(fen,m,prev,mine){if(this.time&&this.inc)this.time[m.color==='w'?0:1]+=this.inc;told(fen,m,prev,{brief:mine,queue:!mine});if(XR)xray();this.save();if(this.end())return;if(this.cfg.vs==='cpu'&&G.turn()!==this.me)this.cpu(RUN)},
 async cpu(t){Board.locked=true;const L=LEVELS[this.cfg.level],fen=G.fen();await sleep(420);if(t!==RUN||fen!==G.fen())return;let u=null;
  if(Math.random()<L[3]){const ms=G.moves({verbose:true});u=uci(ms[Math.floor(Math.random()*ms.length)])}
  else{const r=await Engine.run(fen,{skill:L[1],depth:L[2]||0,ms:L[2]?1500:1200,group:'play',pri:3,fb:true});if(t!==RUN||fen!==G.fen())return;u=r&&r[0]&&r[0].uci}
  Board.locked=false;if(!u)return;const prev=lastMove(),m=G.move(mvU(u));if(!m)return;Board.show(m);this.after(fen,m,prev,false)},
 end(){let msg=null,key=null;if(G.in_checkmate()){const w=G.turn()==='b';msg=sideName(w?'w':'b')+' wins by checkmate.';key=w?'fb-wwin':'fb-bwin'}else if(G.in_stalemate()){msg='Stalemate. The game is a draw.';key='fb-stale'}else if(G.in_draw()||G.in_threefold_repetition()){msg='The game is a draw.';key='fb-draw'}
  if(!msg)return false;this.finish(msg,key);return true},
 finish(msg,key){this.on=false;Board.locked=true;clearInterval(clockT);ST.last={pgn:G.pgn(),me:this.cfg.vs==='cpu'?this.me:null,d:today()};saveST();LS.set('game',null);later(()=>{SFX.win();Voice.say([key],true)},800);coach('Game over',msg+' Tap Review to see where it turned.',{piece:'k',color:this.me});this.acts()},
 undo(){if(!this.on||Board.locked)return;const n=this.cfg.vs==='cpu'?2:1;if(G.history().length<n)return;for(let i=0;i<n;i++)G.undo();Board.last=lastMove();Board.render();SFX.tick();this.save()},
 async hint(){if(!this.on||Board.locked)return;const fen=G.fen(),r=await Engine.run(fen,{ms:600,depth:16,group:'play',pri:2});if(fen!==G.fen()||!r||!r[0])return;Voice.say(['fb-hint']);wiggleHint(mvU(r[0].uci),true)}
};

// ---- puzzles made from your own mistakes ----
Modes.puzzle={tab:'play',
 h:{canPick:(s,p)=>p.color===G.turn(),move:mv=>Modes.puzzle.move(mv)},
 enter(a,t){use('puzzles');const list=ST.puzzles;this.k=((a.k||0)%list.length+list.length)%list.length;const p=this.p=list[this.k];G=new Chess(p.fen);Board.game=G;Board.setFlip(G.turn()==='b');Board.last=null;Board.render();this.errs=0;this.solved=false;setHead('Your puzzles',`${this.k+1} of ${list.length}`);evalBar(null);
  setActs([{icon:'prev',label:'Back',fn:()=>go('puzzle',{k:this.k-1})},{icon:'bulb',label:'Hint',fn:()=>{Voice.say(['fb-hint']);wiggleHint(mvU(p.best),this.errs>1);this.errs++}},{icon:'next',label:'Next',fn:()=>go('puzzle',{k:this.k+1})},{icon:'more',label:'More',fn:()=>UI.more()}]);
  coach('From your own game',`${sideName(G.turn())} to move. You played ${p.played} here. Find the better move.`,{piece:'k',color:G.turn()});Voice.say([G.turn()==='w'?'fb-wmove':'fb-bmove'])},
 async move(mv){const p=this.p,t=RUN,fen=G.fen(),m=G.move(mv);if(!m)return;Board.show(m);let ok=uci(m)===p.best;
  if(!ok){Board.locked=true;const r=await Engine.run(G.fen(),{ms:500,depth:14,group:'play',pri:3,fb:true,wait:5000});if(t!==RUN)return;Board.locked=false;ok=!!(r&&r[0])&&!r[0].fb&&-cpOf(r[0])>=p.cp-40}
  if(ok){Board.locked=true;p.ok=(p.ok||0)+1;saveST();SFX.win();Board.burst('SOLVED!',null,'green');Voice.say(['fb-solved'],true);coach('Solved',`${m.san} is the move. Tap Next.`,{piece:m.piece,color:m.color})}
  else{await sleep(500);if(t!==RUN)return;G.undo();Board.last=null;Board.render();SFX.bad();this.errs++;coach('Not that one','There is something better. Try again.',{piece:'k',color:G.turn()});Voice.say(['fb-better']);if(this.errs>=2)wiggleHint(mvU(p.best),this.errs>=3)}}
};

// ---- set up any position (also where a photo lands) ----
Modes.setup={tab:'open',
 h:{tap:s=>{Modes.setup.put(s);return true}},
 enter(a,t){const fen=a.fen||G.fen();G=new Chess();if(a.empty)G.clear();else if(!G.load(fen))G.clear();this.turn=a.turn||'w';this.tool='wP';Board.game=G;Board.setFlip(false);Board.last=null;Board.render();Board.locked=true;setHead('Set up a position','');evalBar(null);
  $('#coach').hidden=true;const pal=$('#pal');pal.hidden=false;this.pal();
  pal.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.t==='turn')this.turn=this.turn==='w'?'b':'w';else this.tool=b.dataset.t;this.pal()};
  setActs([{icon:'x',label:'Clear',fn:()=>{G.clear();Board.render()}},{icon:'restart',label:'Start',fn:()=>{G.reset();Board.render()}},{icon:'camera',label:'Photo',fn:()=>Vision.snap()},{icon:'flip',label:'Flip',fn:()=>Board.setFlip(!Board.flip)},{icon:'check',label:'Done',pri:true,fn:()=>this.done()}])},
 pal(){const row=c=>['K','Q','R','B','N','P'].map(t=>`<button type="button" data-t="${c+t}" aria-pressed="${this.tool===c+t}" aria-label="${sideName(c)} ${NAME[t.toLowerCase()]}"><span class="pc on ${c+t}"></span></button>`).join('');
  $('#pal').innerHTML=row('w')+`<button type="button" data-t="x" aria-pressed="${this.tool==='x'}" aria-label="Eraser">${ic('x')}</button>`+row('b')+`<button type="button" data-t="turn" aria-label="${sideName(this.turn)} to move. Tap to change."><span class="dot ${this.turn==='b'?'bk':''}"></span></button>`},
 put(s){const t=this.tool,cur=G.get(s);G.remove(s);if(t!=='x'&&!(cur&&cur.color+cur.type.toUpperCase()===t)){if(!G.put({type:t[1].toLowerCase(),color:t[0]},s)){if(cur)G.put(cur,s);toast('Only one king for each side.')}}Board.render();SFX.tick()},
 fen(){const g=A.grid(G),at=(s,t,c)=>g[s]&&g[s].type===t&&g[s].color===c;let cast='';if(at('e1','k','w')){if(at('h1','r','w'))cast+='K';if(at('a1','r','w'))cast+='Q'}if(at('e8','k','b')){if(at('h8','r','b'))cast+='k';if(at('a8','r','b'))cast+='q'}return G.fen().split(' ')[0]+' '+this.turn+' '+(cast||'-')+' - 0 1'},
 done(){const g=A.grid(G),ks=c=>Object.values(g).filter(p=>p.type==='k'&&p.color===c).length;if(ks('w')!==1||ks('b')!==1){toast('Each side needs exactly one king.');return}
  if(Object.keys(g).some(s=>g[s].type==='p'&&(s[1]==='1'||s[1]==='8'))){toast('Pawns cannot stand on the first or last row.');return}
  const fen=this.fen();if(!new Chess().validate_fen(fen).valid){toast('That position is not legal.');return}
  const o=this.turn==='w'?'b':'w',other=new Chess(fen.replace(' '+this.turn+' ',' '+o+' '));if(other.in_check()){toast(`${sideName(o)} is in check, so ${sideName(o)} must be the one to move.`);return}
  go('explore',{fen})},
 leave(){$('#pal').hidden=true;$('#coach').hidden=false}
};

// ---- small tools that work on whatever is on the board ----
function xray(){const g=A.grid(G),map={};for(const f of FILES)for(let r=1;r<=8;r++){const s=f+r,d=A.by(g,s,'w').length-A.by(g,s,'b').length;if(d>0)map[s]=`rgba(47,191,113,${Math.min(.62,.2+.14*d)})`;else if(d<0)map[s]=`rgba(226,72,61,${Math.min(.62,.2-.14*d)})`}Board.heat(map)}
async function song(sans,fen){use('song');const t=RUN,g=new Chess();if(fen)g.load(fen);const sc=[0,2,4,5,7,9,11,12];for(const s of sans){const m=g.move(s);if(!m||t!==RUN)break;const f=196*Math.pow(2,(sc[FILES.indexOf(m.to[0])]+12*Math.floor((+m.to[1]-1)/3))/12);tone(f,.3,m.color==='w'?'triangle':'sine',.2);if(m.flags.includes('c'))tone(f/2,.3,'square',.07);const b=Board.sq[m.to];b.classList.add('sel');later(()=>b.classList.remove('sel'),240);await sleep(300)}}
const SPOKEN={knight:'N',night:'N',nite:'N',horse:'N',bishop:'B',rook:'R',brook:'R',castle:'R',queen:'Q',king:'K',pawn:''},LET={a:'a',ay:'a',hey:'a',b:'b',be:'b',bee:'b',c:'c',see:'c',sea:'c',d:'d',dee:'d',e:'e',f:'f',ef:'f',g:'g',gee:'g',h:'h',aitch:'h',age:'h'},NUM={one:1,won:1,two:2,to:2,too:2,three:3,tree:3,four:4,for:4,five:5,six:6,seven:7,eight:8,ate:8};
function parseSpoken(t){t=' '+t.toLowerCase().replace(/[^a-z0-9 ]/g,' ')+' ';const legal=G.moves({verbose:true}).filter(m=>Board.canPick(m.from));
 if(/castle|castles|castling/.test(t)&&!/[a-h] ?[1-8]/.test(t)){const long=/long|queen/.test(t);return legal.find(m=>m.flags.includes(long?'q':'k'))||null}
 const w=t.trim().split(/\s+/);let piece=null,files=[],rank=null,sq=null;
 for(const x of w){if(x in SPOKEN&&piece==null){piece=SPOKEN[x];continue}const mm=x.match(/^([a-h])([1-8])$/);if(mm){sq=x;continue}if(/^[1-8]$/.test(x)){rank=+x;continue}if(x in NUM&&files.length){rank=NUM[x];continue}if(x in LET){files.push(LET[x])}}
 if(!sq&&files.length&&rank)sq=files[files.length-1]+rank;if(!sq)return null;const from=sq&&files.length>1?files[0]:null;
 let c=legal.filter(m=>m.to===sq&&(piece==null||m.piece===(piece||'P').toLowerCase())&&(!from||m.from[0]===from)&&(!m.promotion||m.promotion==='q'));if(piece==null&&c.length>1){const p=c.filter(m=>m.piece==='p');if(p.length)c=p}
 return c.length===1?c[0]:null}
function listen(){use('mic');const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){toast('Speaking a move is not available in this browser.');return}if(Board.locked){toast('Wait for your turn.');return}
 let r;try{r=new SR()}catch(e){toast('Speaking a move is not available in this browser.');return}r.lang='en-US';r.maxAlternatives=5;
 r.onresult=e=>{const alts=[...e.results[0]].map(a=>a.transcript);for(const a of alts){const m=parseSpoken(a);if(m){if(Board.h.move)Board.h.move({from:m.from,to:m.to,promotion:m.promotion});return}}toast(`I heard "${alts[0]}". Try "knight f3" or "e4".`,4200)};
 r.onerror=()=>toast('I could not hear a move.');try{r.start();toast('Listening. Say a move, like "knight f3".',4000)}catch(e){toast('The microphone is busy.')}}
const Tilt={on:false,fn:null,
 async toggle(){const w=$('#bw');if(this.on){this.on=false;window.removeEventListener('deviceorientation',this.fn);w.style.transform='';return false}
  if(typeof DeviceOrientationEvent==='undefined'){toast('This device has no motion sensor.');return false}
  try{if(DeviceOrientationEvent.requestPermission){const p=await DeviceOrientationEvent.requestPermission();if(p!=='granted'){toast('Motion was not allowed.');return false}}}catch(e){toast('Motion is not available here.');return false}
  let base=null;this.fn=e=>{if(e.beta==null)return;if(!base)base=[e.beta,e.gamma];const c=v=>Math.max(-11,Math.min(11,v*.55));w.style.transform=`perspective(800px) rotateX(${-c(e.beta-base[0])}deg) rotateY(${c(e.gamma-base[1])}deg)`};
  window.addEventListener('deviceorientation',this.fn);this.on=true;use('tilt');toast('Tilt the phone and the board leans with it.');return true}};

// ===== drawers, tabs, the story page, reports and the outside world =====
const RATE={beginner:'1000,1200',club:'1400,1600',strong:'1800,2000'};
const START_FEN='rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const Lichess={cache:{},down:false,err:0,who:null,redir:location.origin+location.pathname,hosts:['https://explorer.lichess.org','https://explorer.lichess.ovh'],
 async connect(){const a=new Uint8Array(48);crypto.getRandomValues(a);const v=[...a].map(x=>'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'[x%62]).join('');LS.set('pkce',v);const d=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(v)),ch=btoa(String.fromCharCode(...new Uint8Array(d))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
  location.href=`https://lichess.org/oauth?response_type=code&client_id=great-divan&redirect_uri=${encodeURIComponent(this.redir)}&code_challenge_method=S256&code_challenge=${ch}&state=gd`},
 async finish(){const q=new URLSearchParams(location.search);if(!q.get('code')||q.get('state')!=='gd')return;try{const r=await fetch('https://lichess.org/api/token',{method:'POST',body:new URLSearchParams({grant_type:'authorization_code',code:q.get('code'),code_verifier:LS.get('pkce',''),redirect_uri:this.redir,client_id:'great-divan'})}),j=await r.json();if(j.access_token){S.ltok=j.access_token;saveS();this.down=false;this.status().then(s=>toast(s,8000))}else toast('Lichess did not finish the connection. Tap Connect again.',6000)}catch(e){toast('Lichess could not be reached. Tap Connect again.',6000)}history.replaceState(null,'',location.pathname)},
 // the numbers moved to explorer.lichess.org in 2026; the old address is only tried if the new one cannot be reached
 async get(path){let last=0;for(const h of this.hosts){try{const ctl=new AbortController(),tm=setTimeout(()=>ctl.abort(),7000),r=await fetch(h+path,{signal:ctl.signal,headers:{Authorization:'Bearer '+S.ltok}});clearTimeout(tm);if(r.ok)return {ok:true,j:await r.json()};last=r.status;if(r.status!==404&&r.status<500)break}catch(e){}}return {ok:false,status:last}},
 q(fen,moves){return `/lichess?variant=standard&speeds=blitz,rapid,classical&ratings=${RATE[S.hlvl]||RATE.club}&moves=${moves}&topGames=0&recentGames=0&fen=${encodeURIComponent(fen)}`},
 async explorer(fen){if(!S.ltok||this.down)return null;const k=S.hlvl+fen;if(this.cache[k])return this.cache[k];const r=await this.get(this.q(fen,12));if(r.ok){this.err=0;return this.cache[k]=r.j}
  this.err=r.status;if(r.status===401&&await this.account()===false){S.ltok=null;saveS()}this.down=true;setTimeout(()=>{this.down=false},45000);return null},
 // the account name; false when Lichess says the saved connection is not valid; null when Lichess cannot be reached
 async account(){try{const r=await fetch('https://lichess.org/api/account',{headers:{Authorization:'Bearer '+S.ltok}});if(r.status===401)return false;if(!r.ok)return null;const j=await r.json();return this.who=j.username||j.id||null}catch(e){return null}},
 async status(){if(!S.ltok)return 'Lichess is not connected on this device, so real-player numbers are off.';const a=await this.account();if(a===false){S.ltok=null;saveS();return 'Lichess no longer accepts the saved connection. Connect again to get real-player numbers.'}
  const r=await this.get(this.q(START_FEN,1));if(r.ok){this.err=0;this.down=false;const n=(r.j.white||0)+(r.j.draws||0)+(r.j.black||0);return `Lichess is connected${a?' as '+a:''}. Real-player numbers are working: ${n.toLocaleString()} games at the starting position.`}
  this.err=r.status;return `Lichess is connected${a?' as '+a:''}, but the real-player service ${r.status?'answered '+r.status:'did not answer'}. Everything else works as usual.`}
};
const Sheet={opener:null,low:false,
 init(){const sh=$('#sheet'),g=$('#sgrab');$('#sclose').onclick=()=>this.close();$('#sbg').onclick=()=>this.close();document.addEventListener('keydown',e=>{if(e.key==='Escape'&&sh.classList.contains('on')&&!Board.pOpen)this.close()});
  let d=null;g.addEventListener('pointerdown',e=>{if(e.target.closest('button')||innerWidth>=900)return;d={y:e.clientY,id:e.pointerId,dy:0};sh.classList.add('drag')});
  window.addEventListener('pointermove',e=>{if(!d||e.pointerId!==d.id)return;d.dy=Math.max(0,e.clientY-d.y);sh.style.transform=`translateY(${d.dy}px)`},{passive:true});
  const end=e=>{if(!d||(e.pointerId!=null&&e.pointerId!==d.id))return;const dy=d.dy;d=null;sh.classList.remove('drag');sh.style.transform='';if(dy>70)this.close()};window.addEventListener('pointerup',end);window.addEventListener('pointercancel',end);
  // swipe up on the coach strip opens the drawer that belongs to this screen
  let c=null;const co=$('#coach');co.addEventListener('pointerdown',e=>{c={y:e.clientY,x:e.clientX}});co.addEventListener('pointerup',e=>{if(c&&c.y-e.clientY>34&&Math.abs(e.clientX-c.x)<70)UI.drawer();c=null});co.style.touchAction='pan-x'},
 open(title,html,after,o){o=o||{};const sh=$('#sheet');this.opener=document.activeElement;this.low=!!o.low&&innerWidth<900;Reader.stop();$('#sttl').textContent=title;const b=$('#sbody');b.innerHTML=html;b.onclick=null;b.scrollTop=0;
  sh.style.maxHeight=this.low?Math.max(200,innerHeight-$('#bw').getBoundingClientRect().bottom-10)+'px':'';sh.classList.add('on');$('#sbg').classList.toggle('on',!o.low);if(after)after(b);setTimeout(()=>{if(!o.low)$('#sclose').focus()},80)},
 close(){const sh=$('#sheet');if(!sh.classList.contains('on'))return;sh.classList.remove('on');$('#sbg').classList.remove('on');Reader.stop();if(this.opener&&this.opener.focus&&document.contains(this.opener))try{this.opener.focus()}catch(e){}},
 isOpen(){return $('#sheet').classList.contains('on')}
};
const row=(icon,label,act,sub)=>`<li><button type="button" class="item" data-a="${act}">${ic(icon)}<span><b>${esc(label)}</b>${sub?`<small>${esc(sub)}</small>`:''}</span></button></li>`;
const UI={tab:'story',rv:null,
 init(){Sheet.init();$$('.tabs button').forEach(b=>{b.onclick=()=>{ac();this.goTab(b.dataset.tab)}});$('#btnMenu').onclick=()=>this.menu();$('#btnCam').onclick=()=>{ac();Sheet.close();Vision.snap()};$('#home').onclick=()=>this.goTab('story');$('#csay').onclick=()=>{ac();if(!S.sound){toast('Sound is off. Turn it on in the menu.');return}const k=!M?null:M===Modes.lesson?'o-'+M.id:M===Modes.plan?'p-'+M.id:M===Modes.ending?'e-'+M.id:M===Modes.hub?'ui-sec-'+M.k:M===Modes.explore&&!G.history().length?'ui-map':null,m=lastMove(),busy=M&&(M.phase==='play'||M.phase==='watch'||M.phase==='demo')&&m;if(k&&!busy&&Reader.has(k)){Voice.stop();Reader.one(k)}else if(m)Voice.say(moveKeys(m));else $('#coach').classList.toggle('open')};
  $('#ctext').onclick=()=>$('#coach').classList.toggle('open');$('#seat').onclick=()=>{ac();this.goTab('open')};$('#replay').onclick=()=>{ac();Hero.play(true)};$('#goNext').onclick=()=>{ac();const d=dueList();if(d.length)go('lesson',{id:d[0],review:true});else go('lesson',{id:nextId('o')})};$('#goDue').onclick=()=>{ac();const d=dueList();if(d.length)go('lesson',{id:d[0],review:true});else toast('Nothing is due today. New lines come back in 1, 3, 7 and 30 days.',4200)};
  window.addEventListener('resize',()=>this.layout());window.addEventListener('orientationchange',()=>setTimeout(()=>this.layout(),300));this.apply();this.story();this.layout()},
 apply(){const b=document.body;b.classList.toggle('easy',!!S.easy);b.classList.toggle('big',!!S.big);b.classList.toggle('calm',!S.story);b.classList.toggle('hc',S.profile==='low');this.layout()},
 layout(){const m=$('main'),W=m.clientWidth,H=m.clientHeight,b=document.body;if(!W)return;const wide=W>=900&&H>=560,land=!wide&&W>H*1.25&&W>=520,compact=!wide&&!land&&H<500;b.classList.toggle('land',land);b.classList.toggle('compact',compact);
  let bs;if(wide)bs=Math.min(H-86,W-500,760);else if(land)bs=Math.min(H-18,W-290);else bs=Math.min(W-20,H-(compact?150:b.classList.contains('big')?236:218));bs=Math.max(compact||land?200:232,Math.floor(bs/8)*8);document.documentElement.style.setProperty('--bs',bs+'px')},
 screen(name,tab){this.tab=tab||'story';$('#scr-story').classList.toggle('on',name==='story');$('#scr-board').classList.toggle('on',name==='board');$$('.tabs button').forEach(b=>{if(b.dataset.tab===this.tab)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});Sheet.close();if(name==='story'){use('report');Hero.show()}else{Hero.hide();this.layout()}$('main').scrollTop=0},
 goTab(t){if(t==='story'){RUN++;Voice.stop();Reader.stop();Story.drop();if(M&&M.leave)M.leave();M=null;this.screen('story','story');this.report();return}
  if(t==='play'&&LS.get('game',null)&&!(M&&M===Modes.play)){go('play',{resume:true});return}
  if(M&&M.tab===t&&M!==Modes.hub&&this.tab===t)return;go('hub',{k:t})},
 drawer(){if(!M)return;if(M===Modes.explore)this.map();else if(M===Modes.lesson)this.library('o');else if(M===Modes.plan)this.library('p');else if(M===Modes.ending)this.library('e');else this.more()},

 // ---- the story page ----
 story(){const O=Object.keys(DATA.openings.items).length,P=Object.keys(DATA.plans.items).length,E=Object.keys(DATA.endings.items).length;
  $('#hcap').textContent=TXT['ui-hero'];$('#capSign').textContent=TXT['ui-sign'];$('#capPlaque').textContent=TXT['ui-plaque'];
  $('#books').innerHTML=[['open','o','Book one · Openings','Cannon Fever',O],['mid','m','Book two · Middlegame','The Forge',P],['end','e','Book three · Endgame',"The King's Walk",E]].map(b=>`<div class="panel book"><small>${b[2]}</small><h3>${b[3]}</h3><p data-say="ui-book-${b[1]}">${esc(TXT['ui-book-'+b[1]].replace(/^Book \w+\. [^.]+\. /,''))}</p><div class="t"><i id="bk-${b[0]}"></i></div><div class="row"><button type="button" class="btn" data-tab="${b[0]}">Open</button><span class="note" id="bn-${b[0]}"></span></div></div>`).join('');
  $('#books').onclick=e=>{const b=e.target.closest('button');if(b){ac();this.goTab(b.dataset.tab)}};
  $('#castp').textContent=TXT['ui-cast'];
  $('#cast').innerHTML=['p','n','b','r','q','k'].map(t=>{const s=TXT['ui-c-'+t],i=s.indexOf('. ');return `<div class="panel" data-say="ui-c-${t}"><svg viewBox="0 0 100 100" class="port w" aria-hidden="true"><use href="#c-${t}"/></svg><b>${esc(s.slice(0,i))}</b>${esc(s.slice(i+2))}</div>`}).join('');this.report()},
 report(){if(!DATA||!$('#nStreak'))return;const t=today();let streak=0,d=ST.days[t]&&ST.days[t].moves?t:addDays(t,-1);while(ST.days[d]&&ST.days[d].moves){streak++;d=addDays(d,-1)}
  const dy=ST.days[t]||{moves:0,good:0},due=dueList().length;$('#nStreak').textContent=streak;$('#nDue').textContent=due;$('#nAcc').textContent=dy.moves?Math.round(100*dy.good/dy.moves)+'%':'–';
  const tot={o:Object.keys(DATA.openings.items).length,p:Object.keys(DATA.plans.items).length,e:Object.keys(DATA.endings.items).length},dn={o:Object.keys(ST.done.o).length,p:Object.keys(ST.done.p).length,e:Object.keys(ST.done.e).length};
  $('#rbars').innerHTML=[['Openings','o','#8f2b25'],['Middlegame','p','#b9831f'],['Endgame','e','#1f5c44']].map(r=>`<div class="rbar"><span>${r[0]}</span><div class="t"><i style="background:${r[2]}" data-w="${Math.round(100*dn[r[1]]/tot[r[1]])}"></i></div><b>${dn[r[1]]}/${tot[r[1]]}</b></div>`).join('');
  [['open','o'],['mid','p'],['end','e']].forEach(x=>{const el=$('#bk-'+x[0]);if(el){el.dataset.w=Math.round(100*dn[x[1]]/tot[x[1]]);$('#bn-'+x[0]).textContent=`${dn[x[1]]} of ${tot[x[1]]}`}});
  requestAnimationFrame(()=>requestAnimationFrame(()=>$$('#scr-story [data-w]').forEach(i=>{i.style.width=i.dataset.w+'%'})));
  $('#goDue').hidden=!due;$('#goNext').textContent=due?`Review ${due} due line${due>1?'s':''}`:(dn.o?'Continue the story':'Start the story');this.forecast()},
 forecast(){const svg=$('#fc'),t=today(),pts=[];for(let i=13;i>=0;i--){const d=ST.days[addDays(t,-i)];if(d&&d.moves>=3)pts.push([13-i,100*d.good/d.moves])}
  const W=320,H=150,L=26,B=20,X=x=>L+(x+.5)*(W-L-4)/21,Y=y=>6+(100-y)*(H-B-6)/100;let h=`<g font-family="system-ui,sans-serif" font-size="9" fill="#140c08">`;
  for(const y of [0,50,100])h+=`<line x1="${L}" x2="${W-4}" y1="${Y(y)}" y2="${Y(y)}" stroke="#140c08" stroke-opacity=".18"/><text x="${L-4}" y="${Y(y)+3}" text-anchor="end">${y}%</text>`;
  h+=`<text x="${X(13)}" y="${H-6}" text-anchor="middle">today</text><text x="${X(20)}" y="${H-6}" text-anchor="end">+7 days</text>`;
  for(const p of pts)h+=`<rect x="${X(p[0])-4.5}" width="9" y="${Y(p[1])}" height="${Y(0)-Y(p[1])}" fill="#8f2b25" rx="2"><animate attributeName="height" from="0" to="${Y(0)-Y(p[1])}" dur=".7s" fill="freeze"/><animate attributeName="y" from="${Y(0)}" to="${Y(p[1])}" dur=".7s" fill="freeze"/></rect>`;
  let note='Play on three different days and a forecast appears here.';
  if(pts.length>=3&&!this.fcUsed){this.fcUsed=1;use('forecast')}
  if(pts.length>=3){const n=pts.length,mx=pts.reduce((a,p)=>a+p[0],0)/n,my=pts.reduce((a,p)=>a+p[1],0)/n,sxx=pts.reduce((a,p)=>a+(p[0]-mx)**2,0)||1,b=pts.reduce((a,p)=>a+(p[0]-mx)*(p[1]-my),0)/sxx,a0=my-b*mx,sd=Math.sqrt(pts.reduce((s,p)=>s+(p[1]-(a0+b*p[0]))**2,0)/Math.max(1,n-2)),f=x=>Math.max(0,Math.min(100,a0+b*x)),band=x=>sd*Math.sqrt(1+1/n+(x-mx)**2/sxx);
   let up='',dn='';for(let x=13;x<=20;x++){up+=`${X(x)},${Y(Math.min(100,f(x)+band(x)))} `;dn=`${X(x)},${Y(Math.max(0,f(x)-band(x)))} `+dn}
   h+=`<polygon points="${up}${dn}" fill="#1f5c44" fill-opacity=".22"/><line x1="${X(pts[0][0])}" y1="${Y(f(pts[0][0]))}" x2="${X(13)}" y2="${Y(f(13))}" stroke="#140c08" stroke-width="2"/><line x1="${X(13)}" y1="${Y(f(13))}" x2="${X(20)}" y2="${Y(f(20))}" stroke="#1f5c44" stroke-width="2.5" stroke-dasharray="5 4"/><circle cx="${X(20)}" cy="${Y(f(20))}" r="4" fill="#1f5c44" stroke="#140c08"/>`;
   const lo=Math.round(Math.max(0,f(20)-band(20))),hi=Math.round(Math.min(100,f(20)+band(20)));note=`Forecast: about ${Math.round(f(20))}% best moves in a week, likely between ${lo}% and ${hi}%. Bars are your last 14 days.`}
  svg.style.display=pts.length?'':'none';svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.innerHTML=h+'</g>';$('#fct').textContent=note},

 // ---- libraries ----
 library(k){const D=k==='o'?DATA.openings:k==='p'?DATA.plans:DATA.endings,groups=k==='o'?D.chapters:D.groups,mode={o:'lesson',p:'plan',e:'ending'}[k],sayp={o:'ch-',p:'pg-',e:'eg-'}[k],cur=M&&M.id&&D.items[M.id]?M.id:nextId(k),due=k==='o'?dueList():[];
  const item=id=>{const it=D.items[id],dn=ST.done[k][id],isDue=due.includes(id),sub=k==='o'?it.m.slice(0,5).map((s,i)=>(i%2?'':(i/2+1)+'.')+s).join(' ')+(it.m.length>5?'…':''):k==='p'?(it.line?'Find the knock-out':'Plan'):(it.goal==='win'?'Win it':'Hold the draw');
   return `<li data-t="${esc(it.t.toLowerCase())}"><button type="button" class="item" data-id="${id}"><span class="dot ${it.s==='b'?'bk':''}" title="${sideName(it.s)}"></span><span><b>${esc(it.t)}</b><small>${esc(sub)}</small></span><span class="st ${isDue?'due':dn?'done':''}">${isDue?'Due':dn?(k==='o'?'Learned':'Done'):'New'}</span></button></li>`};
  let h='';if(k==='o'){const ood=ORD.o()[Math.floor(Date.now()/864e5)%101];h+=`<input type="search" id="lq" placeholder="Search the 101 openings" aria-label="Search the openings"><div class="chips"><button type="button" class="chip" data-id="${ood}">Opening of the day: ${esc(D.items[ood].t)}</button>${due.length?`<button type="button" class="chip" data-id="${due[0]}" data-rev="1">${due.length} due for review</button>`:''}</div>`;
}
  {const mine=LS.get('hw',[]).filter(x=>x[0]===k&&D.items[x.slice(2)]);if(mine.length)h+=`<details class="ch" open><summary><b>Homework</b><span>${mine.length}</span></summary><div><ul class="list">${mine.map(x=>item(x.slice(2))).join('')}</ul></div></details>`}
  groups.forEach((g,gi)=>{const dn=g.items.filter(id=>ST.done[k][id]).length;h+=`<details class="ch"${g.items.includes(cur)?' open':''}><summary><b>${gi+1}. ${esc(g.title)}</b><span>${dn}/${g.items.length}</span></summary><div><svg class="scn" viewBox="0 0 240 96" aria-hidden="true"><use href="#sc-${k==='e'&&g.id==='queens'?'queens-e':g.id}"/></svg><p data-say="${sayp+g.id}">${esc(g.story)}</p><ul class="list">${g.items.map(item).join('')}</ul></div></details>`});
  Sheet.open({o:'101 openings',p:'50 plans and patterns',e:'47 endgames'}[k],h,b=>{
   b.onclick=e=>{const x=e.target.closest('[data-id]');if(!x)return;ac();Sheet.close();go(mode,{id:x.dataset.id,review:!!x.dataset.rev})};
   const q=$('#lq',b);if(q)q.oninput=()=>{const v=q.value.trim().toLowerCase();$$('details.ch',b).forEach(d=>{let any=false;$$('li',d).forEach(li=>{const ok=!v||li.dataset.t.includes(v);li.hidden=!ok;any=any||ok});d.hidden=!any;if(v)d.open=true})};
   const op=$('details[open] .item[data-id="'+cur+'"]',b);if(op)setTimeout(()=>op.scrollIntoView({block:'center'}),120)})},

 // ---- branches: best moves, the likely replies, and what real players do ----
 map(){Sheet.open('Branches','<div id="mapbody"></div>',()=>this.mapFill(),{low:true})},
 mapFill(){const el=$('#mapbody');if(!el||!Sheet.isOpen())return;const E=Modes.explore;if(M!==E){el.innerHTML='<p>Branches belong to the opening map. Tap Openings, then Free map.</p>';return}
  const side=sideName(G.turn()),bar=(u,san,p,k,sub)=>`<button type="button" class="mv" data-u="${u}"><i style="background:${KCOL[k]}" data-w="${p}"></i><b>${esc(san)}</b><small>${esc(sub||'')}</small><em>${p}%</em></button>`;
  let h=`<p class="note"><b>${esc(E.name||(E.free?'Your position':'Starting position'))}</b> · ${side} to move. Tap a move to play it.</p>`;
  if(G.game_over())h+='<p>The game is over here. Tap Back.</p>';else if(!E.top)h+='<p class="note">The engine is thinking…</p>';
  else{const g=new Chess(G.fen()),tp=E.top[0].p;h+=`<h3>Best moves for ${side}</h3>`+E.top.map(x=>{const m=g.move(mvU(x.uci));g.undo();return m?bar(x.uci,m.san,x.p,kind(x.p,tp),''):''}).join('')+`<div id="hum"></div><h3>If they answer…</h3><div id="tree"><p class="note">Looking at the replies…</p></div>`}
  el.innerHTML=h;el.onclick=e=>{const b=e.target.closest('[data-u]');if(b){ac();const us=b.dataset.u.split(',');E.play(us[0]);if(us[1])setTimeout(()=>E.play(us[1]),450)}else if(e.target.closest('[data-a="lichess"]'))Lichess.connect()};
  requestAnimationFrame(()=>$$('[data-w]',el).forEach(i=>{i.style.width=i.dataset.w+'%'}));if(E.top&&!G.game_over()){this.tree();this.humans()}},
 async tree(){const E=Modes.explore,fen=G.fen(),t=RUN,box=$('#tree');if(!box)return;const N=E.free?{}:await loadNames(),hist=G.history(),me=sideName(G.turn());let h='';
  for(const x of E.top.slice(0,3)){const g=new Chess(fen),m=g.move(mvU(x.uci));if(!m)continue;if(g.game_over()){h+=`<div class="tree"><button type="button" class="mv" data-u="${x.uci}"><b>${esc(m.san)}</b><small>ends the game</small></button></div>`;continue}
   const r=await Engine.run(g.fen(),{multipv:3,ms:380,depth:12,group:'tree',pri:0});if(t!==RUN||fen!==G.fen()||!$('#tree'))return;if(!r)continue;
   h+=`<div class="tree"><button type="button" class="mv" data-u="${x.uci}"><b>${esc(m.san)}</b><small>${esc(N[[...hist,m.san].join(' ')]||'')}</small><em>${x.p}%</em></button><div class="kids">`+r.map(l=>{const rm=g.move(mvU(l.uci));g.undo();if(!rm)return '';const p=100-wpct(l),nm=N[[...hist,m.san,rm.san].join(' ')]||'';return `<button type="button" class="mv" data-u="${x.uci},${l.uci}"><i style="background:${KCOL[kind(p,x.p)]}" data-w="${p}"></i><b>…${esc(rm.san)}</b><small>${esc(nm)}</small><em>${me} ${p}%</em></button>`}).join('')+'</div></div>';
   box.innerHTML=h;$$('[data-w]',box).forEach(i=>{i.style.width=i.dataset.w+'%'})}
  if(!h)box.innerHTML='<p class="note">No replies to show.</p>'},
 async humans(){const box=$('#hum'),fen=G.fen(),E=Modes.explore;if(!box)return;if(!S.ltok){box.innerHTML=`<p class="note">Want to see what real players choose here, and where they fall into traps?</p><button type="button" class="btn plain" data-a="lichess">Connect Lichess (free)</button>`;return}
  const lk=`<p class="note"><a href="https://lichess.org/analysis/standard/${encodeURI(fen.replace(/ /g,'_'))}#explorer" target="_blank" rel="noopener">Open this position on Lichess</a></p>`,j=await Lichess.explorer(fen);if(!$('#hum')||fen!==G.fen())return;if(!j){box.innerHTML=S.ltok?`<p class="note">Real-player numbers are not answering right now${Lichess.err?' (Lichess said '+Lichess.err+')':''}.</p>${lk}`:'<p class="note">Lichess dropped the connection.</p><button type="button" class="btn plain" data-a="lichess">Connect Lichess again</button>';return}use('odds');
  const tot=j.moves.reduce((a,m)=>a+m.white+m.draws+m.black,0);if(tot<50){box.innerHTML='<p class="note">Few real games reach this position.</p>';return}
  const side=G.turn(),ms=j.moves.filter(m=>(m.white+m.draws+m.black)/tot>=.03).slice(0,6);let h=`<h3>What ${S.hlvl} players choose</h3>`+ms.map(m=>{const g=m.white+m.draws+m.black,sh=Math.round(100*g/tot);return `<button type="button" class="mv" data-u="${m.uci}"><i style="background:${KCOL.h}" data-w="${sh}"></i><b>${esc(m.san)}</b><small>scores ${Math.round(100*((side==='w'?m.white:m.black)+m.draws/2)/g)}%</small><em>${sh}%</em></button>`}).join('');
  h+=lk;box.innerHTML=h;$$('[data-w]',box).forEach(i=>{i.style.width=i.dataset.w+'%'});
  const r=await Engine.run(fen,{multipv:ms.length,ms:600,depth:12,searchmoves:ms.map(m=>m.uci),group:'tree',pri:0});if(!r||!$('#hum')||fen!==G.fen())return;
  for(const m of ms){const l=r.find(x=>x.uci===m.uci);if(!l)continue;const g=m.white+m.draws+m.black,hs=Math.round(100*((side==='w'?m.white:m.black)+m.draws/2)/g),es=wpct(l);
   if(hs-es>=7)h+=`<div class="trap"><b>${esc(m.san)}: a trap worth knowing.</b> The engine gives it ${es}%, but real players score ${hs}% with it. Opponents often go wrong.</div>`;else if(es-hs>=10)h+=`<div class="trap"><b>${esc(m.san)}: hard to handle.</b> The engine likes it (${es}%), but real players only score ${hs}%.</div>`}
  box.innerHTML=h;$$('[data-w]',box).forEach(i=>{i.style.width=i.dataset.w+'%'})},

 // ---- more: tools for the position on the board ----
 more(){const inBoard=!!M,ex=M===Modes.explore,h=`<ul class="list">${row('star','My 🕸️','web','Save, reopen, change, share or delete your own lines')}${row('lib','Lesson library','lib')}${row('flip','Flip the board','flip')}${row('eye',XR?'X-ray: on':'X-ray: who controls each square','xray','Green squares are White\'s, red are Black\'s')}${row('note','Play it as a song','song','Each move is a note. Tunes stick.')}${row('mic','Speak a move','mic','Say "knight f3"')}${row('star',Tilt.on?'Tilt: on':'Tilt the board with the phone','tilt')}${ex?'':row('map','Explore from here','explore','Every move rated by the engine')}${M===Modes.play?'':row('clock','Play the computer from here','playhere')}${row('plus','Set up a position','setup')}${row('camera','Photo of a board','photo','Turn a picture into a position')}${row('book','Share this','share','A link or code for a student')}</ul>`;
  Sheet.open('More',h,b=>{b.onclick=async e=>{const x=e.target.closest('[data-a]');if(!x)return;ac();const a=x.dataset.a,fen=G.fen();Sheet.close();
   if(a==='web'){UI.web();return}
   if(a==='lib'){this.library(M&&M.tab==='mid'?'p':M&&M.tab==='end'?'e':'o');return}
   if(a==='flip')Board.setFlip(!Board.flip);else if(a==='xray'){XR=!XR;if(XR){use('xray');xray()}else Board.heat(null)}else if(a==='song'){const h=M&&M.it&&M.it.m?M.it.m:G.history();if(!h.length)toast('Make some moves first, then play them as a song.');else song(h,M&&M.it&&M.it.m?null:(G.header().FEN||null))}
   else if(a==='mic')listen();else if(a==='tilt')Tilt.toggle();else if(a==='explore')go('explore',{fen});else if(a==='playhere'){if(new Chess(fen).game_over())toast('The game is already over here.');else{Modes.play.cfg.vs='cpu';go('play',{fen})}}
   else if(a==='setup')go('setup',{fen});else if(a==='photo')Vision.snap();else if(a==='share')this.teacher()}})},

 // ---- menu and settings ----
 menu(){const sw=(k,l)=>`<button type="button" class="sw" data-sw="${k}" aria-pressed="${!!S[k]}">${l}</button>`,PR=[['','Standard'],['focus','Short focus'],['dys','Dyslexia'],['calm','Calm'],['low','Low vision']];
  Sheet.open('Menu',`<div class="row"><button type="button" class="btn" data-a="read">${ic('speaker')}Read this screen</button><button type="button" class="btn plain" data-a="voice">Voice: ${VOX[S.voice][1]}</button></div>
  <h3>Reading</h3>${sw('easy','Easier reading')}${sw('big','Bigger text')}
  <h3>Sound and touch</h3>${sw('sound','Sound')}${sw('speak','Speak the moves')}${sw('haptic','Touch feedback')}${sw('story','Story animation and living pieces')}
  <h3>Learning profile</h3><div class="chips">${PR.map(p=>`<button type="button" class="chip" data-pr="${p[0]}" aria-pressed="${S.profile===p[0]}">${p[1]}</button>`).join('')}</div><p class="note">A profile sets the switches above in one tap. You can still change any of them.</p>
  <h3>Real players</h3><label for="hlvl">Compare with players at this level</label><select id="hlvl">${Object.keys(RATE).map(k=>`<option value="${k}"${S.hlvl===k?' selected':''}>${k[0].toUpperCase()+k.slice(1)} (${RATE[k].replace(',','–')})</option>`).join('')}</select>
  <div class="row" style="margin-top:8px"><button type="button" class="btn plain" data-a="lichess">${S.ltok?'Lichess connected · disconnect':'Connect Lichess (free)'}</button></div>
  <p class="note" id="lstat"></p>
  <h3>Tools</h3><ul class="list">${row('star','My 🕸️','web','Your own saved lines')}${row('lib','Add-ons','addons','All fifteen in one place, with how often you use them')}${row('chart','Review a game','review','Paste a game, see where it turned')}${row('star','Puzzles from my mistakes','puzzles')}${row('camera','Photo of a board','photo')}${row('plus','Set up a position','setup')}${row('book','Teacher codes and homework','teacher')}${row('check','Install as an app','install','Works offline')}${row('bulb','How it works','help')}${row('restart','Replay the opening scene','intro')}${row('lib','Credits','credits')}</ul>`,b=>{
   b.onclick=e=>{const x=e.target.closest('button');if(!x)return;ac();
    if(x.dataset.sw){const k=x.dataset.sw;S[k]=!S[k];saveS();x.setAttribute('aria-pressed',!!S[k]);this.apply();if(k==='sound'&&!S.sound){Voice.stop();Reader.stop()}if(k==='story')Board.setAlive(S.story&&!!M&&M!==Modes.setup);return}
    if(x.dataset.pr!=null){const p=x.dataset.pr;use('profile');S.profile=p;if(p==='focus')Object.assign(S,{story:true,speak:true,sound:true});if(p==='dys')Object.assign(S,{easy:true,big:true,speak:true,sound:true});if(p==='calm')Object.assign(S,{story:false,haptic:false});if(p==='low')Object.assign(S,{big:true,speak:true,sound:true});if(p==='')Object.assign(S,{easy:false,big:false,story:true});saveS();this.apply();Board.setAlive(S.story&&!!M&&M!==Modes.setup);this.menu();return}
    const a=x.dataset.a;if(!a)return;
    if(a==='web'){UI.web();return}if(a==='addons'){UI.addons();return}
    if(a==='read'){Sheet.close();setTimeout(()=>Reader.from(null),150)}else if(a==='voice'){S.voice=(S.voice+1)%VOX.length;saveS();x.textContent='Voice: '+VOX[S.voice][1];Voice.warm();Voice.say(['fb-well']);if(!Reader.full[VOX[S.voice][0]])toast(`${VOX[S.voice][1]} speaks the moves. The stories are read by Heart until ${VOX[S.voice][1]}'s recordings are finished.`,6000)}
    else if(a==='lichess'){if(S.ltok){S.ltok=null;saveS();this.menu()}else Lichess.connect()}
    else if(a==='review'){this.review(ST.last?ST.last.pgn:null,ST.last?ST.last.me:null)}else if(a==='puzzles'){Sheet.close();this.puzzles()}else if(a==='photo'){Sheet.close();Vision.snap()}else if(a==='setup'){Sheet.close();go('setup',{fen:M?G.fen():null})}
    else if(a==='teacher')this.teacher();else if(a==='install')this.install();else if(a==='help')Sheet.open('How it works',`<p data-say="ui-help">${esc(TXT['ui-help'].replace(/^How it works\. /,''))}</p><p class="note">Everything you learn is saved on this device only. Nothing is sent anywhere.</p>`);
    else if(a==='intro'){Sheet.close();this.goTab('story');Hero.play(true)}else if(a==='credits')this.credits()};
   $('#hlvl',b).onchange=e=>{S.hlvl=e.target.value;saveS();Lichess.cache={}};if(S.ltok)Lichess.status().then(s=>{const el=$('#lstat',b);if(el)el.textContent=s})})},
 credits(){Sheet.open('Credits',`<p>The Great Divan is free and has no adverts or tracking.</p><ul><li>Engine: <b>Stockfish 18</b> (GPL v3), running on your device.</li><li>Rules: <b>chess.js</b> (BSD).</li><li>Pieces: the <b>cburnett</b> set by Colin M.L. Burnett (GPL v2+ / CC BY-SA 3.0).</li><li>Opening names: the <b>Lichess</b> openings list (CC0). Real-player numbers come from the Lichess database when you connect.</li><li>Voices: recorded with <b>Kokoro</b> (Apache 2.0).</li><li>Fonts: Bangers, Source Sans 3 and Lexend (Open Font License).</li><li>The board, the brass sign and the plaque are drawn from photographs taken at <b>Simpson's-in-the-Strand</b>, London, where the original board has been in use since 1826.</li></ul><p class="note">Build ${BUILD}</p>`)},
 install(){if(this.deferred){this.deferred.prompt();this.deferred=null;return}const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);Sheet.open('Install as an app',ios?'<p>On iPhone or iPad, in Safari: tap the <b>Share</b> button, then <b>Add to Home Screen</b>. It then opens full screen and works offline.</p>':'<p>In Chrome or Edge: open the browser menu and choose <b>Install app</b> or <b>Add to Home screen</b>. It then works offline.</p>')},
 newGame(){const c=Modes.play.cfg,chip=(g,v,l)=>`<button type="button" class="chip" data-g="${g}" data-v="${v}" aria-pressed="${String(c[g])===String(v)}">${l}</button>`;
  Sheet.open('New game',`<label>Opponent</label><div class="chips">${chip('vs','cpu','Computer')}${chip('vs','friend','A friend, same screen')}</div>
  <div id="ngc"><label>Level</label><div class="chips">${LEVELS.map((l,i)=>chip('level',i,String(i+1))).join('')}</div><p class="note" id="lvn"></p><label>Your colour</label><div class="chips">${chip('colour','w','White')}${chip('colour','b','Black')}${chip('colour','r','Either')}</div></div>
  <label>Clock</label><div class="chips">${CLOCKS.map(k=>chip('clock',k[0],k[1])).join('')}</div><div class="row" style="margin-top:16px"><button type="button" class="btn" data-a="start">Start the game</button></div><p class="note" style="margin-top:12px">To play someone far away, <a href="https://lichess.org/" target="_blank" rel="noopener">Lichess</a> is free and has no adverts.</p>`,b=>{
   const upd=()=>{$('#ngc',b).hidden=c.vs!=='cpu';$('#lvn',b).textContent=`Level ${c.level+1}: ${LEVELS[c.level][0]}`;$$('[data-g]',b).forEach(x=>x.setAttribute('aria-pressed',String(c[x.dataset.g])===x.dataset.v))};upd();
   b.onclick=e=>{const x=e.target.closest('button');if(!x)return;ac();if(x.dataset.g){const g=x.dataset.g;c[g]=(g==='level'||g==='clock')?+x.dataset.v:x.dataset.v;upd()}else if(x.dataset.a==='start'){Sheet.close();LS.set('game',null);Modes.play.on=false;go('play',{})}}})},
 puzzles(){if(ST.puzzles.length){let k=ST.puzzles.findIndex(p=>!p.ok);go('puzzle',{k:k<0?0:k});return}const id=ORD.p().find(i=>DATA.plans.items[i].line&&!ST.done.p[i])||'fork-trick';go('plan',{id});toast('No puzzles of your own yet. Review a game and your mistakes become puzzles. Here is a classic for now.',5200)},

 // ---- game review ----
 review(pgn,me){Sheet.open('Game review',`<p id="rvs" class="note">${pgn?'Reading the game…':'Paste a game below, or play one on the Play tab.'}</p><svg id="rvg" viewBox="0 0 300 100" preserveAspectRatio="none" role="img" aria-label="Who was winning, move by move"></svg><div id="rvm"></div><h3>Paste a game</h3><textarea id="rvp" placeholder="Paste the moves or a PGN here" aria-label="Game moves"></textarea><div class="row" style="margin-top:8px"><button type="button" class="btn" data-a="go">Review it</button></div>`,b=>{
   b.onclick=e=>{const x=e.target.closest('button');if(!x)return;ac();if(x.dataset.a==='go'){const v=$('#rvp',b).value.trim();if(v)this.runReview(v,null)}else if(x.dataset.i!=null&&this.rv){const r=this.rv,i=+x.dataset.i;Sheet.close();go('explore',{fen:r.start||undefined,moves:r.hist.slice(0,i+1).map(m=>m.san),flip:r.me==='b'});if(!r.start)Modes.explore.free=false}};
   if(pgn){if(this.rv&&this.rv.pgn===pgn&&this.rv.done)this.drawReview();else this.runReview(pgn,me)}})},
 async runReview(pgn,me){use('review');const g=new Chess();if(!g.load_pgn(pgn,{sloppy:true})||!g.history().length){$('#rvs').textContent='That game could not be read. Paste the moves like: 1. e4 e5 2. Nf3 Nc6';return}
  const hist=g.history({verbose:true}),start=g.header().FEN||null,r=new Chess();if(start)r.load(start);const fens=[r.fen()];for(const m of hist){r.move(m);fens.push(r.fen())}
  const rv=this.rv={pgn,me,hist,start,fens,W:[],best:[],marks:[],done:false},tok=this.rvt=(this.rvt||0)+1;
  for(let i=0;i<fens.length;i++){const c=new Chess(fens[i]);if(c.game_over()){rv.W.push(c.in_checkmate()?(c.turn()==='w'?0:100):50);rv.best.push(null)}
   else{const x=await Engine.run(fens[i],{ms:170,depth:12,group:'review',pri:1});if(tok!==this.rvt)return;if(!x||!x[0]){if($('#rvs'))$('#rvs').textContent='The review was stopped.';return}const p=wpct(x[0]);rv.W.push(c.turn()==='w'?p:100-p);rv.best.push({uci:x[0].uci,cp:cpOf(x[0])})}
   if($('#rvs'))$('#rvs').textContent=`Checking move ${Math.ceil(i/2)+1} of ${Math.ceil(hist.length/2)}…`;if(i%4===0)this.drawReview()}
  const acc={w:[],b:[]};let added=0;for(let i=0;i<hist.length;i++){const m=hist[i],a=m.color==='w'?rv.W[i]:100-rv.W[i],z=m.color==='w'?rv.W[i+1]:100-rv.W[i+1],drop=Math.max(0,a-z);acc[m.color].push(Math.max(0,Math.min(100,103.1668*Math.exp(-.04354*drop)-3.1669)));rv.marks.push(drop>=30?'blun':drop>=20?'mist':drop>=10?'inacc':'');
   if(drop>=20&&rv.best[i]&&(!me||m.color===me)&&rv.best[i].uci!==uci(m)&&!ST.puzzles.some(p=>p.fen===fens[i])){ST.puzzles.unshift({fen:fens[i],best:rv.best[i].uci,cp:rv.best[i].cp,played:m.san});added++}}
  ST.puzzles=ST.puzzles.slice(0,60);saveST();const av=a=>a.length?Math.round(a.reduce((x,y)=>x+y,0)/a.length):0;rv.sum=`Accuracy: White ${av(acc.w)}%, Black ${av(acc.b)}%. ${added?added+` mistake${added>1?'s':''} saved as puzzle${added>1?'s':''}.`:'No big mistakes to turn into puzzles.'} Tap any move to see it on the board.`;rv.done=true;this.drawReview()},
 drawReview(){const rv=this.rv,svg=$('#rvg');if(!rv||!svg)return;const n=Math.max(1,rv.fens.length-1),X=i=>300*i/n;let pts='';rv.W.forEach((w,i)=>{pts+=`${X(i).toFixed(1)},${(100-w).toFixed(1)} `});
  svg.innerHTML=`<polygon points="0,100 ${pts}${X(rv.W.length-1).toFixed(1)},100" fill="#f4ead5"/><line x1="0" x2="300" y1="50" y2="50" stroke="#e3aa3c" stroke-width=".6" vector-effect="non-scaling-stroke"/>`+rv.marks.map((k,i)=>k==='blun'||k==='mist'?`<circle cx="${X(i+1).toFixed(1)}" cy="${(100-rv.W[i+1]).toFixed(1)}" r="2.4" fill="${k==='blun'?'#e2483d':'#f0a15a'}"/>`:'').join('');
  if(rv.done){$('#rvs').textContent=rv.sum;$('#rvm').innerHTML=rv.hist.map((m,i)=>`<button type="button" data-i="${i}" class="${rv.marks[i]}">${i%2?'':(i/2+1)+'. '}${esc(m.san)}${rv.marks[i]==='blun'?'??':rv.marks[i]==='mist'?'?':rv.marks[i]==='inacc'?'?!':''}</button>`).join('')}},

 // ---- teacher codes and homework ----
 teacher(){const base=location.origin+location.pathname,kind=M&&M.id?(M===Modes.lesson?'o':M===Modes.plan?'p':M===Modes.ending?'e':null):null,cur=kind?kind+'.'+M.id:null,title=cur?M.it.t:null,link=cur?`${base}#${kind}=${M.id}`:(M?`${base}#fen=${encodeURIComponent(G.fen())}`:base),hw=LS.get('hwmake',[]),nm=x=>{const D={o:DATA.openings,p:DATA.plans,e:DATA.endings}[x[0]].items[x.slice(2)];return D?D.t:x};
  Sheet.open('Teacher codes',`<h3>Share ${cur?esc(title):M?'this position':'the site'}</h3><input type="text" readonly id="tlink" value="${esc(link)}" aria-label="Link"><div class="row" style="margin-top:8px"><button type="button" class="btn" data-a="copy" data-v="${esc(link)}">Copy the link</button></div>
  <h3>Homework list</h3><p class="note">Add lessons one at a time, then send one link. Your student sees them at the top of the library.</p>${hw.length?`<ul class="list">${hw.map((x,i)=>`<li><button type="button" class="item" data-rm="${i}"><span><b>${esc(nm(x))}</b><small>Tap to remove</small></span></button></li>`).join('')}</ul>`:''}
  <div class="row">${cur&&!hw.includes(cur)?`<button type="button" class="btn plain" data-a="add">Add "${esc(title)}"</button>`:''}${hw.length?`<button type="button" class="btn" data-a="copy" data-v="${esc(base+'#hw='+hw.join(','))}">Copy homework link</button>`:''}</div>
  <h3>Have a code?</h3><input type="text" id="tcode" placeholder="Paste the link or code" aria-label="Code or link"><div class="row" style="margin-top:8px"><button type="button" class="btn plain" data-a="open">Open it</button></div>`,b=>{b.onclick=e=>{const x=e.target.closest('button');if(!x)return;ac();
   if(x.dataset.rm!=null){hw.splice(+x.dataset.rm,1);LS.set('hwmake',hw);this.teacher()}else if(x.dataset.a==='add'){hw.push(cur);LS.set('hwmake',hw);this.teacher()}
   else if(x.dataset.a==='copy'){use('teacher');const v=x.dataset.v;(navigator.clipboard?navigator.clipboard.writeText(v):Promise.reject()).then(()=>toast('Copied.'),()=>{const i=$('#tlink');i.value=v;i.select();toast('Select and copy the link above.')})}
   else if(x.dataset.a==='open'){const v=$('#tcode',b).value.trim(),h=v.includes('#')?v.slice(v.indexOf('#')):'#'+v;if(!UI.hash(h))toast('That code was not recognised.')}}})},
 // open a link such as #o=fried-liver, #fen=…, #hw=o.italian,e.lucena
 hash(h){h=(h||'').replace(/^#/,'');if(!h)return false;const i=h.indexOf('='),k=i<0?h:h.slice(0,i),v=i<0?'':decodeURIComponent(h.slice(i+1));
  if(k==='o'&&DATA.openings.items[v]){Sheet.close();go('lesson',{id:v});return true}if(k==='p'&&DATA.plans.items[v]){Sheet.close();go('plan',{id:v});return true}if(k==='e'&&DATA.endings.items[v]){Sheet.close();go('ending',{id:v});return true}
  if(k==='fen'&&new Chess().validate_fen(v).valid){Sheet.close();go('explore',{fen:v});return true}
  if(k==='hw'){const ok=v.split(',').filter(x=>/^[ope]\.[a-z0-9-]+$/.test(x)&&{o:DATA.openings,p:DATA.plans,e:DATA.endings}[x[0]].items[x.slice(2)]);if(!ok.length)return false;LS.set('hw',ok);const f=ok[0];Sheet.close();go({o:'lesson',p:'plan',e:'ending'}[f[0]],{id:f.slice(2),quiet:true});toast(`Homework loaded: ${ok.length} lesson${ok.length>1?'s':''}. They are at the top of the library.`,5000);return true}
  if(k==='web')return Web.fromHash(h.slice(i+1));if(k==='myweb'){go('explore');UI.web();return true}if(k==='addons'){UI.addons();return true}
  if(k==='connect-lichess'){if(!S.ltok)Lichess.connect();return true}if(['open','mid','end','play'].includes(k)){this.goTab(k);return true}return false}
};

// ===== My 🕸️: your own saved lines. And the add-ons list with usage counts kept on this device =====
const use=k=>{const u=ST.use||(ST.use={}),e=u[k]||(u[k]={n:0});e.n++;e.d=today();LS.set('stats2',ST)};
const fmtLine=(m,max)=>m.slice(0,max||999).map((s,i)=>(i%2?'':(i/2+1)+'.')+s).join(' ')+(m.length>(max||999)?' …':'');
const Web={list:LS.get('web',[]),cur:null,
 store(){LS.set('web',this.list)},
 now(){return {moves:G.history(),fen0:(M&&M!==Modes.hub&&M!==Modes.setup&&G.header().FEN)||null}},
 guess(){const E=Modes.explore;return (M===E&&E.name)||(M&&M.it&&M.it.t)||'My line '+(this.list.length+1)},
 get(id){return this.list.find(x=>x.id===id)},
 add(name){const n=this.now();if(!n.moves.length&&!n.fen0)return null;const e={id:Date.now().toString(36)+Math.floor(Math.random()*36).toString(36),name:(name||this.guess()).slice(0,40),moves:n.moves,fen0:n.fen0,s:Board.flip?'b':'w',made:today(),upd:today()};this.list.unshift(e);this.cur=e.id;this.store();use('web');return e},
 update(id){const e=this.get(id),n=this.now();if(!e)return;e.moves=n.moves;e.fen0=n.fen0;e.s=Board.flip?'b':'w';e.upd=today();this.store()},
 del(id){this.list=this.list.filter(x=>x.id!==id);if(this.cur===id)this.cur=null;this.store()},
 open(e,upTo){Sheet.close();go('explore',{fen:e.fen0||undefined,moves:upTo!=null?e.moves.slice(0,upTo):e.moves,flip:e.s==='b'});if(e.id)this.cur=e.id},
 link(e){return location.origin+location.pathname+'#web='+encodeURIComponent(e.name.replace(/~/g,'-'))+'~'+e.moves.map(encodeURIComponent).join('_')+(e.fen0?'~'+encodeURIComponent(e.fen0):'')},
 share(e){const url=this.link(e),text=e.name+': '+fmtLine(e.moves);use('share');
  if(navigator.share)navigator.share({title:e.name,text,url}).catch(()=>{});
  else (navigator.clipboard?navigator.clipboard.writeText(url):Promise.reject()).then(()=>toast('Link copied. Paste it into a message.'),()=>Sheet.open('Share this line',`<p class="note">Copy this link and send it:</p><input type="text" readonly value="${esc(url)}" aria-label="Link" onfocus="this.select()">`))},
 // a shared link: show the line on the map and offer to keep it
 fromHash(v){const p=v.split('~');if(p.length<2)return false;const name=decodeURIComponent(p[0]).slice(0,40),moves=p[1]?p[1].split('_').map(decodeURIComponent):[],fen0=p[2]?decodeURIComponent(p[2]):null,g=new Chess();
  if(fen0&&(!g.validate_fen(fen0).valid||!g.load(fen0)))return false;for(const m of moves)if(!g.move(m))return false;if(!moves.length&&!fen0)return false;
  this.cur=null;Sheet.close();go('explore',{fen:fen0||undefined,moves});UI.web(name);toast('A shared line. Tap "Save to My 🕸️" to keep it.',5000);return true},
 // every saved line joined where they share moves, drawn as threads
 svg(){const root={k:{}};let n=0;for(const e of this.list){if(e.fen0||!e.moves.length)continue;n++;let t=root;e.moves.forEach((m,i)=>{t=t.k[m]||(t.k[m]={k:{},san:m,ply:i+1,path:e.moves.slice(0,i+1)})});(t.ends||(t.ends=[])).push(e.name)}
  if(!n)return '';let rows=0,maxd=0;const nodes=[],links=[],DX=46,DY=34,walk=(t,d)=>{const ks=Object.values(t.k);if(ks.length){ks.forEach(c=>walk(c,d+1));t.y=(ks[0].y+ks[ks.length-1].y)/2}else t.y=rows++;t.x=d;if(d>maxd)maxd=d;if(t.san)nodes.push(t);ks.forEach(c=>links.push([t,c]))};walk(root,0);
  const X=d=>26+d*DX,Y=y=>20+y*DY,W=X(maxd)+190,H=Y(rows-1)+22;let h=`<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Your saved lines drawn as a web">`;
  for(const [a,b] of links){const x1=X(a.x)+(a.san?19:8),x2=X(b.x)-19;h+=`<path d="M${x1} ${Y(a.y)}C${x1+12} ${Y(a.y)} ${x2-12} ${Y(b.y)} ${x2} ${Y(b.y)}" fill="none" stroke="#8d7a66" stroke-width="2"/>`}
  h+=`<text x="${X(0)-12}" y="${Y(root.y)+7}" font-size="20" text-anchor="middle">🕸️</text>`;
  for(const t of nodes){const w=t.ply%2===1;h+=`<g class="wn" data-p="${esc(t.path.map(encodeURIComponent).join('_'))}" tabindex="0" role="button" aria-label="Go to ${esc(fmtLine(t.path))}"><rect x="${X(t.x)-19}" y="${Y(t.y)-11}" width="38" height="22" rx="8" fill="${w?'#fffaf0':'#2b2622'}" stroke="#140c08" stroke-width="2"/><text x="${X(t.x)}" y="${Y(t.y)+4}" font-size="11" font-weight="700" text-anchor="middle" fill="${w?'#140c08':'#f4ead5'}" font-family="system-ui,sans-serif">${esc(t.san)}</text></g>`;
   if(t.ends)h+=`<text x="${X(t.x)+25}" y="${Y(t.y)+(Object.keys(t.k).length?-14:4)}" font-size="11.500" font-weight="700" fill="#8f2b25" font-family="system-ui,sans-serif">${esc(t.ends.join(', ').slice(0,26))}</text>`}
  return h+'</svg>'}
};
UI.web=function(prefill){const n=Web.now(),has=n.moves.length>0||!!n.fen0,cur=Web.cur&&Web.get(Web.cur);
 let h=`<p class="note" data-say="ui-web">${esc(TXT["ui-web"].replace(/^My web\. /,""))}</p>`;
 if(has)h+=`<div class="wsave"><label for="wname">Save the moves on the board</label><p class="note">${esc(fmtLine(n.moves,8))||'A set-up position'} · ${n.moves.length} move${n.moves.length===1?'':'s'}</p><input type="text" id="wname" maxlength="40" value="${esc(prefill||(cur?cur.name:Web.guess()))}" aria-label="Name for this line"><div class="row" style="margin-top:8px"><button type="button" class="btn" data-a="save">${cur?'Save as new':'Save to My 🕸️'}</button>${cur?`<button type="button" class="btn plain" data-a="update">Update “${esc(cur.name)}”</button>`:''}</div></div>`;
 else h+=`<p class="trap">No moves on the board yet. Open the map, play some moves for both sides, then come back here to save them.</p><div class="row"><button type="button" class="btn" data-a="map">Open the map</button></div>`;
 if(Web.list.length){const tr=Web.svg();if(tr)h+=`<h3>The web</h3><p class="note">Your lines, joined where they share moves. Tap any move to go there.</p><div class="webv">${tr}</div>`;
  h+=`<h3>Saved lines (${Web.list.length})</h3><ul class="list">`+Web.list.map(e=>`<li class="wl" data-id="${e.id}"><div class="wl1"><b>${esc(e.name)}</b><small>${esc(fmtLine(e.moves,10))||'Set-up position'} · ${e.moves.length} move${e.moves.length===1?'':'s'} · ${e.upd}</small></div><div class="wl2"><button type="button" class="chip" data-a="open">Open</button>${e.fen0||e.moves.length<2?'':'<button type="button" class="chip" data-a="drill">Practise</button>'}<button type="button" class="chip" data-a="rename">Rename</button><button type="button" class="chip" data-a="share">Share</button><button type="button" class="chip" data-a="del">Delete</button></div></li>`).join('')+'</ul>'}
 else h+=`<p class="note">Nothing saved yet.</p>`;
 Sheet.open('My 🕸️',h,b=>{let arm=null;
  b.onkeydown=e=>{if(e.key==='Enter'&&e.target.id==='wname'){e.preventDefault();$('[data-a="save"]',b).click()}else if(e.key==='Enter'&&e.target.classList.contains('wren')){e.preventDefault();e.target.nextElementSibling.click()}else if((e.key==='Enter'||e.key===' ')&&e.target.closest('.wn')){e.preventDefault();e.target.closest('.wn').dispatchEvent(new MouseEvent('click',{bubbles:true}))}};
  b.onclick=ev=>{const wn=ev.target.closest('.wn');if(wn){ac();Web.cur=null;Sheet.close();go('explore',{moves:wn.dataset.p.split('_').map(decodeURIComponent)});return}
   const x=ev.target.closest('button');if(!x)return;ac();const a=x.dataset.a,li=x.closest('.wl'),e=li&&Web.get(li.dataset.id);
   if(a==='map'){Sheet.close();go('explore')}
   else if(a==='save'){const s=Web.add($('#wname',b).value.trim());if(s){toast('Saved to My 🕸️.');UI.web()}}
   else if(a==='update'&&cur){Web.update(cur.id);toast(`“${cur.name}” now holds the moves on the board.`);UI.web()}
   else if(!e)return;
   else if(a==='open'){Web.open(e);toast(`“${e.name}” is on the board. Back steps through it.`,3500)}
   else if(a==='drill'){Sheet.close();go('lesson',{custom:e})}
   else if(a==='share')Web.share(e);
   else if(a==='rename'){$('.wl1',li).innerHTML=`<input type="text" class="wren" maxlength="40" value="${esc(e.name)}" aria-label="New name"><button type="button" class="chip" data-a="rename-ok">OK</button>`;const i=$('.wren',li);i.focus();i.select()}
   else if(a==='rename-ok'){const v=$('.wren',li).value.trim();if(v){e.name=v.slice(0,40);e.upd=today();Web.store()}UI.web()}
   else if(a==='del'){if(arm===e.id){Web.del(e.id);toast('Deleted.');UI.web()}else{arm=e.id;x.textContent='Tap again to delete';x.setAttribute('aria-pressed','true');setTimeout(()=>{if(arm===e.id){arm=null;if(x.isConnected){x.textContent='Delete';x.removeAttribute('aria-pressed')}}},3500)}}}})};

// ---- the fifteen add-ons in one list: where each one lives, and how often this device has used it
const ADDONS=[
 ['odds','Real-player odds and traps','Openings › Free map › Branches','Needs Lichess connected',()=>{go('explore');UI.map()}],
 ['report','Daily report bars','Story page, "Today at the table"','',()=>UI.goTab('story')],
 ['forecast','Accuracy forecast','Story page, under the bars','Appears after three days of play',()=>UI.goTab('story')],
 ['song','Opening songs','Any board › More › Play it as a song','',()=>UI.more()],
 ['buzz','Touch feel','Automatic when you pick up a piece','Switch: Menu › Touch feedback',null],
 ['mic','Speak a move','Any board › More › Speak a move','',()=>listen()],
 ['tilt','Tilt the board','Any board › More › Tilt','',()=>UI.more()],
 ['profile','Learning profiles','Menu › Learning profile','',()=>UI.menu()],
 ['story','Story chapters','Every lesson, and each library drawer','',()=>UI.library('o')],
 ['review','Game review','Play › Review, or Menu › Review a game','',()=>UI.review(ST.last?ST.last.pgn:null,ST.last?ST.last.me:null)],
 ['puzzles','Puzzles from your mistakes','Play › Puzzles, or Menu','Filled by Game review',()=>UI.puzzles()],
 ['xray','X-ray','Any board › More › X-ray','',()=>UI.more()],
 ['photo','Set up or photograph a position','📸 in the top bar, and Photo on the map','',()=>Vision.snap()],
 ['teacher','Teacher codes and homework','Any board › More › Share this, or Menu','',()=>UI.teacher()],
 ['offline','Offline app','Menu › Install as an app','',()=>UI.install()]
];
UI.addons=function(){const u=ST.use||{},inst=(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;
 const li=ADDONS.map((a,i)=>{const c=u[a[0]],st=a[0]==='buzz'?(S.haptic?'On':'Off'):a[0]==='offline'?(inst?'Installed on this device':'Not installed on this device'):c?`Used ${c.n} time${c.n===1?'':'s'}, last ${c.d}`:'Not used yet on this device';
  return `<li><button type="button" class="item" data-i="${i}"${a[4]?'':' disabled'}><span><b>${i+1}. ${esc(a[1])}</b><small>${esc(a[2])}${a[3]?' · '+esc(a[3]):''}</small><small class="ust">${esc(st)}</small></span></button></li>`}).join('');
 const w=u.web,extra=`<li><button type="button" class="item" data-x="web"><span><b>My 🕸️</b><small>On the map toolbar, and any board › More</small><small class="ust">${Web.list.length} line${Web.list.length===1?'':'s'} saved${w?`, last ${w.d}`:''}</small></span></button></li>`;
 Sheet.open('Add-ons',`<p class="note">All fifteen in one place. Tap one to go to it. The counts are kept on this device only; nothing is sent anywhere.</p><div id="lst" class="trap" hidden></div><ul class="list">${li}${extra}</ul>`,b=>{
  b.onclick=e=>{const x=e.target.closest('button');if(!x)return;ac();if(x.dataset.x==='web'){UI.web();return}const a=ADDONS[+x.dataset.i];if(a&&a[4]){Sheet.close();a[4]()}};
  Lichess.status().then(s=>{const el=$('#lst',b);if(el&&s){el.hidden=false;el.textContent=s}})})};

// ===== the opening scene: the board spins down, the pieces fall, the table shakes =====
const HP={wF:240,wN:330,yF:520,yN:880,cx:800};HP.yH=(HP.yF-HP.yN*HP.wF/HP.wN)/(1-HP.wF/HP.wN);
function hproj(X,Y,Z){const v=(4-Y)/8,w=1/((1-v)/HP.wF+v/HP.wN),u=w/4;return {x:HP.cx+X*u,y:HP.yH+(HP.yN-HP.yH)*w/HP.wN-(Z||0)*u*.78,u}}
const Hero={cv:null,ctx:null,img:{},ready:false,raf:0,t0:0,played:false,vis:false,drops:null,
 init(){this.cv=$('#hcv');this.ctx=this.cv.getContext('2d');let n=0;const names=['wK','wQ','wR','wB','wN','wP','bK','bQ','bR','bB','bN','bP'];
  names.push('wl','wd');names.forEach(k=>{const i=new Image();i.onload=i.onerror=()=>{if(++n===names.length){this.ready=true;if(this.vis){if(this.played||calm())this.frame(99);else this.play()}}};i.src=k==='wl'?'img/wood-l.jpg':k==='wd'?'img/wood-d.jpg':'img/p/'+k+'.svg';this.img[k]=i});
  window.addEventListener('resize',()=>{if(this.vis&&!this.raf)this.frame(99)});
  const back='rnbqkbnr';this.drops=[];for(let r=7;r>=0;r--)for(let f=0;f<8;f++){let k=null;if(r===7)k='b'+back[f].toUpperCase();else if(r===6)k='bP';else if(r===1)k='wP';else if(r===0)k='w'+back[f].toUpperCase();if(k)this.drops.push({k,X:f-3.5,Y:r-3.5})}
  this.drops.forEach((d,i)=>{d.t=1.95+((i*7)%32)*.085;d.h=13+((i*5)%7)}) },
 show(){this.vis=true;if(!this.ready)return;if(this.played||calm())this.frame(99);else this.play()},
 hide(){this.vis=false;cancelAnimationFrame(this.raf);this.raf=0;clearTimeout(this.pt);const hb=$('#hero');if(hb.classList.contains('preroll')){hb.classList.remove('preroll');hb.onclick=null;this.frame(99)}},
 play(sound){if(!this.ready)return;cancelAnimationFrame(this.raf);clearTimeout(this.pt);this.raf=0;this.played=true;this.snd=!!sound;this.fired={};const hb=$('#hero');hb.classList.remove('preroll');if(calm()){this.frame(99);return}
  // two comic panels first: the sign on the Strand, then the plaque on the old board
  this.frame(-1);void hb.offsetWidth;hb.classList.add('preroll');if(this.snd){SFX.pop();setTimeout(()=>{if(hb.classList.contains('preroll'))SFX.pop()},2350)}
  const start=()=>{clearTimeout(this.pt);hb.classList.remove('preroll');hb.onclick=null;if(!this.vis){this.frame(99);return}this.t0=performance.now();const step=now=>{const t=(now-this.t0)/1000;this.frame(t);if(t<5.6&&this.vis)this.raf=requestAnimationFrame(step);else{this.raf=0;this.frame(99)}};this.raf=requestAnimationFrame(step)};
  this.pt=setTimeout(start,4650);hb.onclick=e=>{if(!e.target.closest('button'))start()}},
 fit(){const cv=this.cv,r=cv.getBoundingClientRect(),d=Math.min(2,window.devicePixelRatio||1),w=Math.round(r.width*d),h=Math.round(r.height*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}const s=Math.max(w/1600,h/1000);this.ctx.setTransform(s,0,0,s,(w-1600*s)/2,(h-1000*s)/2)},
 once(k,fn){if(!this.fired[k]){this.fired[k]=1;fn()}},
 board(c){const q=(a,b,d,e,fill,stroke,lw)=>{c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.lineTo(d.x,d.y);c.lineTo(e.x,e.y);c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw||2;c.lineJoin='round';c.stroke()}},P=hproj;
  q(P(-4.62,4.62),P(4.62,4.62),P(4.62,-4.62,-.32),P(-4.62,-4.62,-.32),'#1c0f08','#000',5);q(P(-4.62,4.62),P(4.62,4.62),P(4.62,-4.62),P(-4.62,-4.62),'#5a3219','#000',4);q(P(-4.1,4.1),P(4.1,4.1),P(4.1,-4.1),P(-4.1,-4.1),'#140c08',null);
  for(let r=0;r<8;r++)for(let f=0;f<8;f++){const a=P(f-4,r-3),b=P(f-3,r-3),d=P(f-3,r-4),e=P(f-4,r-4),light=(f+r)%2===1,im=this.img[light?'wl':'wd'];
   if(im&&im.naturalWidth){c.save();c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.lineTo(d.x,d.y);c.lineTo(e.x,e.y);c.closePath();c.clip();const i=r*8+f,n=im.naturalWidth/6;c.drawImage(im,(i*7%6)*n*.83,((i*5+3)%6)*n*.83,n,n,e.x-1,a.y-1,d.x-e.x+2,e.y-a.y+2);c.restore()}else q(a,b,d,e,light?'#d09a58':'#3a2518',null)}
  q(P(-4,4),P(4,4),P(4,-4),P(-4,-4),null,'#000',3)},
 piece(c,d,Z,sq,rot){const p=hproj(d.X,d.Y,Z),g=hproj(d.X,d.Y,0),sz=p.u*1.22,im=this.img[d.k];c.fillStyle='rgba(0,0,0,'+Math.max(.08,.36-Z*.03)+')';c.beginPath();c.ellipse(g.x,g.y+g.u*.06,g.u*.36*(1+Z*.04),g.u*.15,0,0,7);c.fill();
  if(im&&im.naturalWidth){const sy=sq||1;if(d.k[0]==='b'){c.shadowColor='#f6ead0';c.shadowBlur=p.u*.07}if(rot){c.save();c.translate(p.x,p.y-sz*.4);c.rotate(rot);c.drawImage(im,-sz/2,-sz*.46,sz,sz);c.restore()}else c.drawImage(im,p.x-sz/2,p.y-sz*.86*sy,sz,sz*sy);c.shadowBlur=0}},
 frame(t){this.fit();const c=this.ctx,w=this.cv.width,h=this.cv.height;c.save();c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,w,h);c.restore();if(t<0)return;const land=1.7,ctr=hproj(0,0,0);
  if(t<land){const k=t/land,e=k*k,dy=-(1-e)*1150,rot=(1-k)*(1-k)*9.5,flip=Math.cos((1-k)*(1-k)*11),s=.42+.58*e;c.save();c.translate(ctr.x,ctr.y+dy);c.rotate(rot);c.scale(s,s*(Math.abs(flip)*.8+.2));c.translate(-ctr.x,-ctr.y);this.board(c);c.restore();
   c.strokeStyle='rgba(255,240,210,.5)';c.lineWidth=5;c.lineCap='round';for(let i=0;i<7;i++){const x=ctr.x-300+i*100,l=140+((i*53)%120);c.beginPath();c.moveTo(x,ctr.y+dy-240-l);c.lineTo(x,ctr.y+dy-240);c.stroke()}return}
  this.once('thud',()=>{if(this.snd){SFX.thud();hap([60,30,90])}const hb=$('#hero');hb.classList.remove('shake');void hb.offsetWidth;hb.classList.add('shake')});
  this.board(c);
  if(t<land+.75){const k=(t-land)/.75;c.save();c.translate(ctr.x,ctr.y-150-k*40);c.rotate(-.12);c.globalAlpha=Math.min(1,(1-k)*3);const sc=.55+Math.min(1,k*5)*.5;c.scale(sc,sc);c.font='140px Bangers, Impact, sans-serif';c.textAlign='center';c.lineJoin='round';c.lineWidth=18;c.strokeStyle='#000';c.strokeText('THUD!',0,0);c.fillStyle='#f2b830';c.fillText('THUD!',0,0);c.restore()}
  for(const d of this.drops){const a=t-d.t;if(a<0)continue;const T=.5;let Z=0,sq=1;
   if(a<T){Z=d.h*(1-(a/T)*(a/T));const p=hproj(d.X,d.Y,Z);c.strokeStyle='rgba(255,240,210,.55)';c.lineWidth=p.u*.07;c.lineCap='round';for(const o of [-.3,0,.3]){c.beginPath();c.moveTo(p.x+o*p.u,p.y-p.u*1.2);c.lineTo(p.x+o*p.u,p.y-p.u*(2.4+Math.abs(o)*2));c.stroke()}}
   else{const b=a-T;this.once('p'+d.X+d.Y,()=>{if(this.snd){noise(.05,.35,1500,1.2,0,'bandpass');tone(130+d.Y*8,.07,'sine',.18)}});if(b<.3){const k=b/.3;Z=.55*4*k*(1-k);sq=1-.16*Math.max(0,1-k*6)}else if(b<.48){const k=(b-.3)/.18;Z=.16*4*k*(1-k)}}
   if(a>=T&&a<T+.34){const k=(a-T)/.34,g=hproj(d.X,d.Y,0);c.fillStyle='rgba(246,234,208,'+(.55*(1-k))+')';for(let i=0;i<6;i++){const an=i*1.047+d.X;c.beginPath();c.ellipse(g.x+Math.cos(an)*g.u*(.3+k*.5),g.y+Math.sin(an)*g.u*(.12+k*.2),g.u*.09*(1+k),g.u*.06*(1+k),0,0,7);c.fill()}}
   this.piece(c,d,Z,sq,a<T?(1-a/T)*(1-a/T)*(d.X>0?1.5:-1.5):0)}}
};

// ===== photo to position: you mark the four corners, it reads the squares, you check the result =====
const Vision={im:null,pts:null,sc:1,whiteBottom:true,tpl:null,
 snap(){if(calm()){this.open();return}if($('.snap'))return;const d=document.createElement('div');d.className='snap';d.setAttribute('aria-hidden','true');
  d.innerHTML='<div class="fl"></div><div class="cam"><div class="pola"><i></i></div><svg viewBox="0 0 200 160"><g stroke="#140c08" stroke-width="5" stroke-linejoin="round"><rect x="62" y="6" width="50" height="28" rx="6" fill="#4a4440"/><rect x="8" y="26" width="184" height="126" rx="18" fill="#8f2b25"/><rect x="8" y="56" width="184" height="20" fill="#e3aa3c" stroke-width="4"/><rect x="142" y="34" width="36" height="15" rx="4" fill="#fff3c9" stroke-width="4"/><circle cx="34" cy="42" r="8" fill="#e3aa3c" stroke-width="4"/><circle cx="100" cy="98" r="46" fill="#2b2622"/><circle cx="100" cy="98" r="33" fill="#9fd3ff"/><circle cx="100" cy="98" r="33" fill="#140c08" class="iris"/><circle cx="100" cy="98" r="12" fill="#140c08"/></g><circle cx="88" cy="86" r="7" fill="#fff" opacity=".85"/></svg></div><b class="clk">CLICK!</b>';
  document.body.appendChild(d);SFX.whoosh();setTimeout(()=>{noise(.03,.7,3200,2,0,'bandpass');tone(1700,.03,'square',.08);noise(.06,.5,900,1,.07,'bandpass');hap([15,40,25])},440);setTimeout(()=>{d.remove();this.open()},1260)},
 open(){Sheet.open('Photo of a board',`<p class="note">Take a picture of a chess diagram or of a real board from straight above, or upload one you already have. It becomes a position on the map, and you check it first.</p><div class="row"><label class="btn" for="vcam">${ic('camera')}Take a photo</label><label class="btn plain" for="vfile">Upload a picture</label><input type="file" id="vcam" accept="image/*" capture="environment" class="sr"><input type="file" id="vfile" accept="image/*" class="sr"></div><canvas id="vis" hidden></canvas><p class="note" id="vhelp" hidden>Drag the four dots on to the corners of the board.</p><div class="row" id="vrow" hidden><button type="button" class="btn plain" data-a="side">White at the bottom</button><button type="button" class="btn" data-a="read">Read the board</button></div>`,b=>{
  const pick=e=>{const f=e.target.files&&e.target.files[0];if(f)this.load(URL.createObjectURL(f))};$('#vfile',b).onchange=pick;$('#vcam',b).onchange=pick;
  b.onclick=e=>{const x=e.target.closest('button');if(!x)return;if(x.dataset.a==='side'){this.whiteBottom=!this.whiteBottom;x.textContent=(this.whiteBottom?'White':'Black')+' at the bottom'}else if(x.dataset.a==='read')this.read()}})},
 load(url){const im=new Image();im.onload=()=>{this.im=im;const cv=$('#vis');if(!cv)return;const W=Math.min(900,im.naturalWidth),H=Math.round(W*im.naturalHeight/im.naturalWidth);cv.width=W;cv.height=H;cv.hidden=false;$('#vhelp').hidden=false;$('#vrow').hidden=false;
   const g=this.guess(W,H),m=Math.min(W,H)*.06;this.pts=g||[[m,m],[W-m,m],[W-m,H-m],[m,H-m]];this.draw();this.bind(cv)};im.onerror=()=>toast('That picture could not be opened.');im.src=url},
 // a tight crop of a diagram often fills the picture: start with the corners at the edges of the non-blank area
 guess(W,H){try{const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.drawImage(this.im,0,0,W,H);const d=x.getImageData(0,0,W,H).data,bg=[d[0],d[1],d[2]],diff=i=>Math.abs(d[i]-bg[0])+Math.abs(d[i+1]-bg[1])+Math.abs(d[i+2]-bg[2])>60;let x0=W,x1=0,y0=H,y1=0;
   for(let y=0;y<H;y+=3)for(let xx=0;xx<W;xx+=3)if(diff((y*W+xx)*4)){if(xx<x0)x0=xx;if(xx>x1)x1=xx;if(y<y0)y0=y;if(y>y1)y1=y}
   if(x1-x0<W*.3||y1-y0<H*.3||(x0<4&&y0<4&&x1>W-5&&y1>H-5))return null;return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]]}catch(e){return null}},
 draw(){const cv=$('#vis');if(!cv)return;const c=cv.getContext('2d'),p=this.pts;c.drawImage(this.im,0,0,cv.width,cv.height);c.lineWidth=Math.max(3,cv.width/200);c.strokeStyle='#3f98f5';c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.stroke();
  const r=Math.max(12,cv.width/34);p.forEach(q=>{c.beginPath();c.arc(q[0],q[1],r,0,7);c.fillStyle='rgba(63,152,245,.45)';c.fill();c.strokeStyle='#fff';c.stroke()})},
 bind(cv){let k=-1;const pos=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*cv.width/r.width,(e.clientY-r.top)*cv.height/r.height]};
  cv.onpointerdown=e=>{const q=pos(e);let best=1e9;this.pts.forEach((p,i)=>{const d=Math.hypot(p[0]-q[0],p[1]-q[1]);if(d<best){best=d;k=i}});if(best>cv.width*.25)k=-1;else{try{cv.setPointerCapture(e.pointerId)}catch(_){}}e.preventDefault()};
  cv.onpointermove=e=>{if(k<0)return;const q=pos(e);this.pts[k]=[Math.max(0,Math.min(cv.width,q[0])),Math.max(0,Math.min(cv.height,q[1]))];this.draw()};cv.onpointerup=cv.onpointercancel=()=>{k=-1}},
 // the 3x3 matrix that carries the unit square on to the four marked corners
 homog(p){const [x0,y0]=p[0],[x1,y1]=p[1],[x2,y2]=p[2],[x3,y3]=p[3],dx1=x1-x2,dx2=x3-x2,dx3=x0-x1+x2-x3,dy1=y1-y2,dy2=y3-y2,dy3=y0-y1+y2-y3,den=dx1*dy2-dx2*dy1||1e-9,g=(dx3*dy2-dx2*dy3)/den,h=(dx1*dy3-dx3*dy1)/den;
  return [x1-x0+g*x1,x3-x0+h*x3,x0,y1-y0+g*y1,y3-y0+h*y3,y0,g,h]},
 warp(N){const cv=document.createElement('canvas');cv.width=$('#vis').width;cv.height=$('#vis').height;const c=cv.getContext('2d');c.drawImage(this.im,0,0,cv.width,cv.height);const src=c.getImageData(0,0,cv.width,cv.height),d=src.data,W=cv.width,H=cv.height,M=this.homog(this.pts),out=new Uint8Array(N*N);
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const u=(i+.5)/N,v=(j+.5)/N,w=M[6]*u+M[7]*v+1,x=Math.max(0,Math.min(W-1,Math.round((M[0]*u+M[1]*v+M[2])/w))),y=Math.max(0,Math.min(H-1,Math.round((M[3]*u+M[4]*v+M[5])/w))),k=(y*W+x)*4;out[j*N+i]=(d[k]*299+d[k+1]*587+d[k+2]*114)/1000}
  return out},
 // each square is compared with the twelve pieces drawn on a light and on a dark square (brightness and contrast do not matter)
 patch(px,C,x0,y0){const n=24,out=new Float32Array(n*n),m=C*.08,st=(C-2*m)/n;let sum=0;for(let j=0;j<n;j++)for(let i=0;i<n;i++){const v=px(Math.round(x0+m+(i+.5)*st),Math.round(y0+m+(j+.5)*st));out[j*n+i]=v;sum+=v}
  const mean=sum/(n*n);let sd=0;for(let i=0;i<out.length;i++){out[i]-=mean;sd+=out[i]*out[i]}sd=Math.sqrt(sd)||1;for(let i=0;i<out.length;i++)out[i]/=sd;return out},
 templates(){if(this.tpl)return this.tpl;const C=60,T=[],c=document.createElement('canvas');c.width=c.height=C;const x=c.getContext('2d',{willReadFrequently:true});
  for(const col of ['w','b'])for(const t of ['K','Q','R','B','N','P']){const im=Hero.img[col+t];if(!im||!im.naturalWidth)continue;for(const bg of ['#f0d9b5','#b58863','#ffffff','#769656','#d09a58','#3a2518']){x.fillStyle=bg;x.fillRect(0,0,C,C);if(col==='b'&&bg==='#3a2518'){x.shadowColor='#f6ead0';x.shadowBlur=2.4;x.drawImage(im,0,0,C,C)}x.drawImage(im,0,0,C,C);x.shadowBlur=0;const d=x.getImageData(0,0,C,C).data;T.push({col,t,v:this.patch((a,b)=>(d[(b*C+a)*4]*299+d[(b*C+a)*4+1]*587+d[(b*C+a)*4+2]*114)/1000,C,0,0)})}}
  return this.tpl=T},
 read(){if(!this.im)return;const N=480,C=N/8,g=this.warp(N),px=(x,y)=>g[Math.min(N-1,y)*N+Math.min(N-1,x)],T=this.templates(),found=[];
  for(let r=0;r<8;r++)for(let f=0;f<8;f++){const x0=f*C,y0=r*C,cs=[];for(const [a,b] of [[C*.3,3],[C*.6,3],[3,C*.45],[C-9,C*.45],[C*.3,C-9],[C*.6,C-9]])for(let y=0;y<6;y++)for(let x=0;x<6;x++)cs.push(px(Math.round(x0+a+x),Math.round(y0+b+y)));cs.sort((a,b)=>a-b);const bg=cs[cs.length>>1];
   let diff=0,dark=0,bright=0,n=0;for(let y=9;y<C-9;y++)for(let x=9;x<C-9;x++){const v=px(x0+x,y0+y);n++;if(Math.abs(v-bg)>38)diff++;if(v<bg-38&&v<105)dark++;if(v>bg+80)bright++}
   if(diff/n<.04)continue;const v=this.patch(px,C,x0,y0);let best=-1,hit=null;for(const t of T){let s=0;for(let i=0;i<v.length;i++)s+=v[i]*t.v[i];if(s>best){best=s;hit=t}}
   if(diff/n<.1&&best<.55)continue;const sure=best>=.5&&hit;found.push({f,r,col:sure?hit.col:(bg<90?(bright/n>.2?'w':'b'):(dark/n>.25?'b':'w')),type:sure?hit.t:null})}
  if(found.length<2||found.length>32){toast(found.length?'That does not look like a chess position. Check the four corners.':'No pieces found. Check the four corners.',4500);return}
  const g2=new Chess();g2.clear();const home='RNBQKBNR';let sure=0;
  for(const p of found){const file=this.whiteBottom?p.f:7-p.f,rank=this.whiteBottom?8-p.r:p.r+1,s=FILES[file]+rank;let t=p.type;if(t)sure++;else t=(rank===(p.col==='w'?1:8))?home[file]:'P';if(t==='P'&&(rank===1||rank===8))t='R';
   if(!g2.put({type:t.toLowerCase(),color:p.col},s))g2.put({type:'q',color:p.col},s)}
  use('photo');Sheet.close();go('setup',{fen:g2.fen().split(' ')[0]+' w - - 0 1'});toast(`I placed ${found.length} pieces${sure<found.length?', and guessed the kind for '+(found.length-sure):''}. Check each one, fix any that are wrong, then tap Done.`,7000)}
};

// ===== start =====
async function boot(){
 const b=document.body;b.classList.toggle('easy',!!S.easy);b.classList.toggle('big',!!S.big);b.classList.toggle('calm',!S.story);
 window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();UI.deferred=e});
 let unlocked=false;const unlock=()=>{const c=ac();if(unlocked)return;if(c&&c.state==='running')unlocked=true;try{const a=Reader.au;if(a&&a.paused&&!Reader.on&&!Reader.single){a.src=SIL;const p=a.play();if(p&&p.then)p.then(()=>{if(a.src===SIL)a.pause()}).catch(()=>{})}}catch(e){}if(M)Voice.warm()};
 ['pointerdown','pointerup','touchend','click','keydown'].forEach(ev=>document.addEventListener(ev,unlock,{capture:true,passive:true}));
 try{await Promise.all([loadData(),Voice.init(),Reader.init()])}catch(e){$('#hcap').innerHTML='The lessons could not be loaded. Check the connection. <button type="button" class="btn" onclick="location.reload()">Try again</button>';return}
 Board.init();Hero.init();UI.init();Lichess.finish();
 // coming back from the lock screen or another app: wake the sound, and never let one failed step end a lesson without a word
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)ac()});
 let lastErr=0;const oops=e=>{const r=e&&e.reason;if(r&&(r.name==='AbortError'||r.name==='NotAllowedError'))return;const now=Date.now();if(now-lastErr<8000)return;lastErr=now;try{console.error(r||(e&&(e.error||e.message)))}catch(_){}toast('That did not load properly. Tap Replay, or pick another lesson.',5000)};
 window.addEventListener('unhandledrejection',oops);window.addEventListener('error',e=>{if(e&&e.message&&!/ResizeObserver|Script error/.test(e.message))oops(e)});
 if(!UI.hash(location.hash))UI.screen('story','story');
 window.addEventListener('hashchange',()=>UI.hash(location.hash));
 if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
 if(/[?&]test/.test(location.search))window.__gd={get G(){return G},get M(){return M},get ST(){return ST},get DATA(){return DATA},go,speed(v){SPD=v},mvU,uci,Board,Engine,UI,Modes,Voice,Reader,Story,Vision,explain,parseSpoken,Web,Lichess,get S(){return S}};
}
boot();

})();
