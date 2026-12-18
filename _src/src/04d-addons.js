// ===== ten add-ons (18 Dec 2026): Cool Head, Describe the Board, Table Mode, Champions' Table, Pocket Cards =====
// (Blindfold Ladder, Memory Palace, My Leaks, The Regulars and A Friend at the Table are in 04e)

// ---- Cool Head: after two slips in a row, thirty seconds of slow breathing with a long out-breath
const Cool={n:0,on:false,tm:[],last:0,
 slip(w){if(S.cool===false)return;this.n+=w||1;if(this.n<2)return;this.n=0;if(Date.now()-this.last<6e5)return;later(()=>{if(M&&!Sheet.isOpen()&&!Story.fin)this.open(true)},1300)},
 good(){this.n=0},
 stop(){this.tm.forEach(clearTimeout);this.tm=[];this.on=false},
 open(auto){use('cool');this.stop();this.on=true;this.last=Date.now();const P=[['In',4,'Breathe in'],['Hold',2,'Hold'],['Out',6,'Breathe out, slowly']];
  Sheet.open('Cool Head',`<p class="note">${auto?'<b>Two slips in a row.</b> ':''}Thirty seconds, then back to the board. Follow the ring.</p>
<div class="cool"><div class="cring" id="cring"><b id="cnum">4</b></div><div class="cword" id="cword" aria-live="polite">Breathe in</div><div class="cpace">${P.map((p,i)=>`<span id="cp${i}">${p[0]} · ${p[1]}</span>`).join('')}</div></div>
<p class="note"><b>How do you feel now?</b></p><div class="chips" id="cfeel">${['Calm','Tense','Annoyed'].map(f=>`<button type="button" class="chip" data-f="${f}" aria-pressed="false">${f}</button>`).join('')}</div>
<div class="row"><button type="button" class="btn plain" data-x="1">Skip</button><button type="button" class="btn" data-x="1">Back to the board</button></div>`,b=>{
   let cyc=0;const step=i=>{if(!this.on)return;const p=P[i],ring=$('#cring',b);if(!ring)return;$('#cword',b).textContent=p[2];P.forEach((_,j)=>$('#cp'+j,b).classList.toggle('on',j===i));ring.style.setProperty('--d',p[1]+'s');ring.className='cring '+['in','hold','out'][i];
     tone([330,392,262][i],i===1?.3:1.1,'sine',.06);hap(12);let n=p[1];$('#cnum',b).textContent=n;
     const tick=()=>{if(!this.on||!document.contains(ring))return;n--;if(n>0){$('#cnum',b).textContent=n;this.tm.push(setTimeout(tick,1000))}else{const ni=(i+1)%3;if(ni===0&&++cyc>=2){this.on=false;ring.className='cring';$('#cword',b).textContent='Good. Back to the board when you are ready.';$('#cnum',b).textContent='✓';return}step(ni)}};this.tm.push(setTimeout(tick,1000))};
   step(0);
   b.onclick=e=>{const f=e.target.closest('[data-f]'),x=e.target.closest('[data-x]');if(f){$$('#cfeel .chip',b).forEach(c=>c.setAttribute('aria-pressed',String(c===f)));(ST.cool=ST.cool||[]).push([today(),f.dataset.f]);if(ST.cool.length>60)ST.cool.shift();saveST()}if(x)Sheet.close()}})}
};

// ---- Describe the Board: the whole position read aloud, piece by piece, and three questions
const Describe={
 side(){return M===Modes.play&&Modes.play.cfg.vs==='cpu'?Modes.play.me:(M&&M.it&&M.it.s)||G.turn()},
 all(who){const keys=[],txt=[],me=this.side();
  for(const c of ['w','b']){if(who==='mine'&&c!==me)continue;const parts=[];keys.push(c==='w'?'white':'black','_');
   for(const t of 'kqrbnp'){const sq=[];for(const f of FILES)for(let r=1;r<=8;r++){const p=G.get(f+r);if(p&&p.color===c&&p.type===t)sq.push(f+r)}if(!sq.length)continue;keys.push('pc-'+t.toUpperCase());sq.forEach(s=>keys.push('sq-'+s));keys.push('_');parts.push(NAME[t]+(sq.length>1?'s ':' ')+sq.join(', '))}
   txt.push(`<b>${sideName(c)}:</b> ${parts.join(', ')}.`)}
  const V={p:1,n:3,b:3,r:5,q:9,k:0};let d=0;for(const f of FILES)for(let r=1;r<=8;r++){const p=G.get(f+r);if(p)d+=(p.color==='w'?1:-1)*V[p.type]}
  keys.push(G.turn()==='w'?'fb-wmove':'fb-bmove');txt.push(`${sideName(G.turn())} to move. ${d?`${sideName(d>0?'w':'b')} is ahead by ${Math.abs(d)}.`:'Material is level.'}`);return {keys,html:txt.join('<br>')}},
 // every piece of mine that is attacked and either undefended or attacked by something cheaper
 threats(){const g=A.grid(G),me=this.side(),op=me==='w'?'b':'w',V={p:1,n:3,b:3,r:5,q:9,k:99},keys=[],txt=[];
  for(const s in g){const p=g[s];if(p.color!==me||p.type==='k')continue;const at=A.by(g,s,op);if(!at.length)continue;const df=A.by(g,s,me),low=at.slice().sort((a,b)=>V[g[a].type]-V[g[b].type])[0];
   if(df.length&&V[g[low].type]>=V[p.type])continue;keys.push('pc-'+g[low].type.toUpperCase(),'sq-'+low,'x-attacks','pc-'+p.type.toUpperCase(),'sq-'+s,'_');txt.push(`The ${NAME[g[low].type]} on ${low} attacks your ${NAME[p.type]} on ${s}${df.length?'':', and nothing defends it'}.`)}
  if(G.in_check())txt.unshift('Your king is in check.');return {keys,html:txt.length?txt.join('<br>'):'Nothing of yours is hanging.'}},
 ask(q){const g=A.grid(G),me=this.side();
  if(q==='queen'){const s=Object.keys(g).find(x=>g[x].color===me&&g[x].type==='q');return s?{keys:['pc-Q','on','sq-'+s],html:`Your queen is on <b>${s}</b>.`}:{keys:[],html:'You have no queen on the board.'}}
  if(q==='changed'){const m=lastMove();return m?{keys:moveKeys(m),html:`The last move was <b>${moveWords(m)}</b>.`}:{keys:[],html:'No move has been played yet.'}}
  const m=lastMove(),s=q||(m&&m.to)||'e4',p=g[s],keys=[],t=[];for(const c of ['w','b'])for(const a of A.by(g,s,c)){keys.push('pc-'+g[a].type.toUpperCase(),'sq-'+a,'_');t.push(`${sideName(c)}'s ${NAME[g[a].type]} on ${a}`)}
  return {keys,html:`<b>${s}</b>${p?` holds ${sideName(p.color)}'s ${NAME[p.type]}`:' is empty'}. ${t.length?'It is attacked by '+t.join(', ')+'.':'Nothing attacks it.'}`}},
 say(r){$('#dtxt').innerHTML=r.html;announce($('#dtxt').textContent);if(r.keys.length)Voice.say(r.keys)},
 open(){use('describe');if(!M){toast('Open a board first.');return}const m=lastMove(),sq=(m&&m.to)||'e4';
  Sheet.open('Describe the Board',`<div class="chips" id="dwho"><button type="button" class="chip" data-w="all" aria-pressed="true">Whole board</button><button type="button" class="chip" data-w="mine" aria-pressed="false">My pieces</button><button type="button" class="chip" data-w="thr" aria-pressed="false">Threats</button></div>
<p class="dtxt" id="dtxt" aria-live="polite"></p><div class="row"><button type="button" class="btn" data-q="again">${ic('speaker')} Read it again</button></div>
<h3>Or ask</h3><ul class="list"><li><button type="button" class="item" data-q="queen"><span><b>Where is my queen?</b></span></button></li><li><button type="button" class="item" data-q="sq"><span><b>What attacks ${sq}?</b><small>The square of the last move</small></span></button></li><li><button type="button" class="item" data-q="changed"><span><b>What changed since my move?</b></span></button></li></ul>
<p class="note">Works with VoiceOver. To make a move by voice, use More › Speak a move.</p>`,b=>{
   let who='all';const read=()=>this.say(who==='thr'?this.threats():this.all(who));read();
   b.onclick=e=>{const w=e.target.closest('[data-w]'),q=e.target.closest('[data-q]');if(w){who=w.dataset.w;$$('#dwho .chip',b).forEach(c=>c.setAttribute('aria-pressed',String(c===w)));read()}else if(q){const k=q.dataset.q;if(k==='again')read();else this.say(this.ask(k==='sq'?sq:k))}}},{low:true})}
};

// ---- Table Mode: the phone lies beside a real board; each move in huge type and by voice; say next, back or again
Modes.table={tab:'open',h:{canPick:()=>false},rec:null,lock:null,
 enter(a,t){use('table');const cu=a.custom||null,it=this.it=cu?{t:cu.name,s:cu.s||'w',m:cu.moves}:DATA.openings.items[a.id];this.id=cu?null:a.id;this.cu=cu;this.i=0;
  G=new Chess();Board.game=G;Board.setFlip(it.s==='b');Board.last=null;Board.render();Board.locked=true;evalBar(null);setHead(it.t,'Table mode');$('#big').hidden=false;$('#coach').hidden=true;this.acts();this.draw(false);
  try{if(navigator.wakeLock)navigator.wakeLock.request('screen').then(l=>{this.lock=l}).catch(()=>{})}catch(e){}},
 leave(){$('#big').hidden=true;$('#coach').hidden=false;this.hear(false);try{if(this.lock)this.lock.release()}catch(e){}this.lock=null},
 acts(){setActs([{icon:'prev',label:'Back',fn:()=>this.step(-1)},{icon:'restart',label:'Again',fn:()=>this.draw(true)},{icon:'next',label:'Next',pri:true,fn:()=>this.step(1)},{icon:'mic',label:this.rec?'Listening':'Listen',on:!!this.rec,fn:()=>this.hear(!this.rec)},{icon:'x',label:'Done',fn:()=>this.cu?go('lesson',{custom:this.cu}):go('lesson',{id:this.id,quiet:true})}])},
 step(d){const n=this.it.m.length;if(d>0&&this.i>=n){toast('That is the whole line. Tap Done to play it from memory.');return}this.i=Math.max(0,Math.min(n,this.i+d));this.draw(true)},
 draw(speak){const it=this.it,n=it.m.length;G.reset();let prev=null,m=null,fen=G.fen();for(let k=0;k<this.i;k++){prev=m;fen=G.fen();m=G.move(it.m[k]);if(!m)break}Board.last=m;Board.render();
  const ex=m?explain(fen,m,prev):null,who=m?sideName(m.color):sideName(it.s),dots=Array.from({length:n},(_,k)=>`<i${k<this.i?' class="on"':''}></i>`).join('');
  $('#big').innerHTML=m?`<small>${esc(it.t)} · move ${Math.ceil(this.i/2)} · ${who}</small><b>${esc(moveWords(m))}</b><span>${esc(ex.text||'')}</span><div class="bdots" role="img" aria-label="Move ${this.i} of ${n}">${dots}</div>`
   :`<small>${esc(it.t)}</small><b>Set up the board</b><span>All the pieces on their starting squares. Then tap Next, or say &ldquo;next&rdquo;.</span><div class="bdots">${dots}</div>`;
  if(speak&&m){Voice.say([...moveKeys(m),'_',...ex.keys]);announce(moveWords(m)+'. '+(ex.text||''))}},
 hear(on){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(this.rec){const r=this.rec;this.rec=null;try{r.onend=null;r.stop()}catch(e){}}
  if(on){if(!SR){toast('Listening is not available in this browser. Use the buttons.');return}const r=new SR();r.continuous=true;r.interimResults=false;r.lang='en-US';
   r.onresult=e=>{const s=e.results[e.results.length-1][0].transcript.toLowerCase();if(/\b(next|forward|go on|continue)\b/.test(s))this.step(1);else if(/\b(back|previous|undo)\b/.test(s))this.step(-1);else if(/\b(again|repeat|what)\b/.test(s))this.draw(true)};
   r.onerror=e=>{if(e.error==='not-allowed'||e.error==='service-not-allowed'){this.rec=null;toast('The microphone is not allowed. Use the buttons.');if(M===this)this.acts()}};r.onend=()=>{if(this.rec===r)try{r.start()}catch(e){}};
   try{r.start();this.rec=r;toast('Listening. Say "next", "back" or "again".',3500)}catch(e){toast('The microphone is busy.')}}
  if(M===this)this.acts()}
};

// ---- The Champions' Table: guess the move in famous games of the masters
const GAMES=[
 {id:'immortal',t:'The Immortal Game',w:'Adolf Anderssen',b:'Lionel Kieseritzky',y:'London, 1851',s:'w',from:16,m:'e4 e5 f4 exf4 Bc4 Qh4+ Kf1 b5 Bxb5 Nf6 Nf3 Qh6 d3 Nh5 Nh4 Qg5 Nf5 c6 g4 Nf6 Rg1 cxb5 h4 Qg6 h5 Qg5 Qf3 Ng8 Bxf4 Qf6 Nc3 Bc5 Nd5 Qxb2 Bd6 Bxg1 e5 Qxa1+ Ke2 Na6 Nxg7+ Kd8 Qf6+ Nxf6 Be7#',n:{34:'Both rooks are left to be taken.',42:'The queen goes too. Three small pieces are enough.'}},
 {id:'opera',t:'The Opera Game',w:'Paul Morphy',b:'Duke Karl and Count Isouard',y:'Paris, 1858',s:'w',from:10,m:'e4 e5 Nf3 d6 d4 Bg4 dxe5 Bxf3 Qxf3 dxe5 Bc4 Nf6 Qb3 Qe7 Nc3 c6 Bg5 b5 Nxb5 cxb5 Bxb5+ Nbd7 O-O-O Rd8 Rxd7 Rxd7 Rd1 Qe6 Bxd7+ Nxd7 Qb8+ Nxb8 Rd8#',n:{18:'A knight for two pawns, to keep the king in the middle.',30:'The queen is given up so the rook can mate.'}},
 {id:'evergreen',t:'The Evergreen Game',w:'Adolf Anderssen',b:'Jean Dufresne',y:'Berlin, 1852',s:'w',from:14,m:'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 exd4 O-O d3 Qb3 Qf6 e5 Qg6 Re1 Nge7 Ba3 b5 Qxb5 Rb8 Qa4 Bb6 Nbd2 Bb7 Ne4 Qf5 Bxd3 Qh5 Nf6+ gxf6 exf6 Rg8 Rad1 Qxf3 Rxe7+ Nxe7 Qxd7+ Kxd7 Bf5+ Ke8 Bd7+ Kf8 Bxe7#',n:{36:'A quiet rook move with mate hanging over his own king.',40:'The queen is thrown in to pull the king out.'}},
 {id:'hastings',t:'The Hastings Rook',w:'Wilhelm Steinitz',b:'Curt von Bardeleben',y:'Hastings, 1895',s:'w',from:20,m:'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 d5 exd5 Nxd5 O-O Be6 Bg5 Be7 Bxd5 Bxd5 Nxd5 Qxd5 Bxe7 Nxe7 Re1 f6 Qe2 Qd7 Rac1 c6 d5 cxd5 Nd4 Kf7 Ne6 Rhc8 Qg4 g6 Ng5+ Ke8 Rxe7+ Kf8 Rf7+ Kg8 Rg7+ Kh8 Rxh7+',n:{32:'A pawn is given to clear d4 for the knight.',42:'The rook cannot be taken by king or queen, and it keeps checking.'}}
];
Modes.guess={tab:'play',
 h:{canPick:(s,p)=>Modes.guess.phase==='play'&&p.color===Modes.guess.g.s&&p.color===G.turn(),move:mv=>Modes.guess.move(mv)},
 async enter(a,t){use('champ');const g=this.g=GAMES.find(x=>x.id===a.id)||GAMES[0];this.ms=g.m.split(' ');this.i=0;this.hit=0;this.tot=0;this.phase='intro';
  G=new Chess();Board.game=G;Board.setFlip(g.s==='b');Board.last=null;Board.render();Board.locked=true;evalBar(null);setHead(g.t,g.y);this.acts();coach(g.t,`${g.w} against ${g.b}. ${g.y}.`,{piece:'k',color:g.s});
  const pick=await Story.open({kicker:"The Champions' Table",title:g.t,plot:`${g.w} against ${g.b}. ${g.y}. The opening moves play themselves. Then you sit in ${g.s==='w'?g.w.split(' ').pop():g.b.split(' ').pop()}'s chair: guess each of his moves.`,scene:'mates',btns:[['go','Take his chair'],['list','Other games']],fx:true},t);if(pick==null)return;if(pick==='list'){UI.champ();return}
  for(;this.i<g.from;this.i++){const m=G.move(this.ms[this.i]);if(!m)break;Board.show(m,{ms:200});await sleep(330);if(t!==RUN)return}this.turn(t)},
 acts(done){setActs([{icon:'bulb',label:'Hint',fn:()=>this.hint()},{icon:'eye',label:'Show move',fn:()=>this.reveal()},{icon:'lib',label:'Games',fn:()=>UI.champ()},done?{icon:'next',label:'Next game',pri:true,fn:()=>{const k=(GAMES.indexOf(this.g)+1)%GAMES.length;go('guess',{id:GAMES[k].id})}}:{icon:'restart',label:'Restart',fn:()=>go('guess',{id:this.g.id})},{icon:'more',label:'More',fn:()=>UI.more()}])},
 want(){const w=strip(this.ms[this.i]||'');return G.moves({verbose:true}).find(x=>strip(x.san)===w)},
 score(){return `${this.hit} of ${this.tot} matched`},
 turn(t){const g=this.g;if(this.i>=this.ms.length||G.game_over()){this.finish();return}
  if((G.turn()===g.s)){this.phase='play';Board.locked=false;setHead(g.t,this.score());coach('Your guess',`Move ${Math.floor(this.i/2)+1}. What did ${(g.s==='w'?g.w:g.b).split(' ').pop()} play?${g.n&&g.n[this.i]?' Clue: '+g.n[this.i]:''}`,{piece:'k',color:g.s});return}
  this.phase='wait';Board.locked=true;later(()=>{if(t!==RUN)return;const fen=G.fen(),prev=lastMove(),m=G.move(this.ms[this.i]);this.i++;if(m){Board.show(m);told(fen,m,prev,{brief:true,queue:true})}this.turn(t)},900)},
 async move(mv){const t=RUN,w=this.want(),fen=G.fen(),prev=lastMove(),m=G.move(mv);if(!m||!w)return;day().moves++;this.tot++;this.phase='wait';Board.locked=true;
  if(uci(m)===uci(w)){this.hit++;day().good++;saveST();Board.show(m);Board.burst('MATCHED!',m.to,'green');SFX.pop();told(fen,m,prev,{brief:true});this.i++;setHead(this.g.t,this.score());await sleep(900);if(t!==RUN)return;this.turn(t);return}
  // not the master's move: is it nearly as good? (a quick engine look; skipped if the engine is not ready)
  Board.show(m);const r=await Engine.run(fen,{multipv:2,searchmoves:[uci(m),uci(w)],ms:500,depth:14,group:'play',pri:3,fb:true,wait:2500});if(t!==RUN)return;
  const mine=r&&r.find(x=>x.uci===uci(m)),his=r&&r.find(x=>x.uci===uci(w)),close=mine&&his&&!mine.fb&&cpOf(mine)>=cpOf(his)-40;if(close)this.hit+=.5;
  await sleep(500);if(t!==RUN)return;G.undo();const real=G.move(this.ms[this.i]);this.i++;Board.show(real);told(fen,real,prev,{brief:true});
  coach(close?'A good move too':'Not this time',`He played ${moveWords(real)}.${close?' Yours was about as strong: half a point.':''}`,{piece:real.piece,color:real.color});setHead(this.g.t,this.score());saveST();await sleep(1700);if(t!==RUN)return;this.turn(t)},
 hint(){if(this.phase!=='play')return;const w=this.want();if(w){Voice.say(['fb-hint']);Board.wiggle(w.from)}},
 reveal(){if(this.phase!=='play')return;const t=RUN,w=this.want();if(!w)return;this.tot++;const fen=G.fen(),prev=lastMove(),m=G.move(w);this.i++;Board.show(m);told(fen,m,prev,{brief:true});this.phase='wait';Board.locked=true;later(()=>{if(t===RUN)this.turn(t)},1300)},
 finish(){const g=this.g;this.phase='done';Board.locked=true;const pc=this.tot?Math.round(100*this.hit/this.tot):0;ST.champ=ST.champ||{};ST.champ[g.id]=Math.max(ST.champ[g.id]||0,pc);saveST();hap([40,60,40,60,140]);later(()=>{SFX.win();Board.burst(pc>=60?'MASTERLY!':'WELL PLAYED',null,'green')},600);
  coach('The game is over',`You matched ${this.hit} of ${this.tot} moves, ${pc} percent. Tap Next game, or Restart to beat your score.`,{piece:'k',color:g.s});setHead(g.t,this.score());this.acts(true)}
};
UI.champ=function(){const c=ST.champ||{};Sheet.open("The Champions' Table",`<p class="note">Sit in the master's chair and guess each move. A match scores one, a move about as strong scores a half.</p><ul class="list">${GAMES.map(g=>`<li><button type="button" class="item" data-id="${g.id}"><span><b>${esc(g.t)}</b><small>${esc(g.w)} against ${esc(g.b)} · ${esc(g.y)}</small><small class="ust">${c[g.id]!=null?'Best: '+c[g.id]+' percent':'Not played yet'}</small></span></button></li>`).join('')}</ul>`,b=>{b.onclick=e=>{const x=e.target.closest('[data-id]');if(x){ac();Sheet.close();go('guess',{id:x.dataset.id})}}})};

// ---- Pocket Cards: print your lines as fold-over flash cards (question outside, answer inside)
const Cards={
 dia(fen,flip){const g=new Chess(fen);let h='';for(let y=0;y<8;y++)for(let x=0;x<8;x++){const fx=flip?7-x:x,ry=flip?y+1:8-y,s=FILES[fx]+ry,p=g.get(s);h+=`<rect x="${x*10}" y="${y*10}" width="10" height="10" fill="${(fx+ry)%2?'#b9814a':'#f1dcb6'}"/>`;if(p)h+=`<image href="img/p/${p.color}${p.type.toUpperCase()}.svg" x="${x*10}" y="${y*10}" width="10" height="10"/>`}
  return `<svg class="dia" viewBox="0 0 80 80" role="img" aria-label="Chess diagram"><rect width="80" height="80" fill="#f1dcb6"/>${h}<rect x=".4" y=".4" width="79.2" height="79.2" fill="none" stroke="#140c08" stroke-width=".8"/></svg>`},
 line(ms){let o='';ms.forEach((s,i)=>{o+=(i%2?'':(i/2+1)+'. ')+s+' '});return o.trim()},
 list(o){const out=[];if(o.due)dueList().forEach(id=>out.push({k:'o-'+id,it:DATA.openings.items[id]}));if(o.done)Object.keys(ST.done.o).forEach(id=>{if(DATA.openings.items[id]&&!out.some(x=>x.k==='o-'+id))out.push({k:'o-'+id,it:DATA.openings.items[id]})});
  if(o.web)Web.list.forEach(w=>out.push({k:null,it:{t:w.name,s:w.s||'w',m:w.moves,idea:'Your own line from My web.'}}));if(!out.length)['italian','fried-liver','london','sicilian','queens-gambit','french'].forEach(id=>out.push({k:'o-'+id,it:DATA.openings.items[id]}));return out.slice(0,24)},
 card(c){const it=c.it,g=new Chess();(it.m||[]).forEach(s=>g.move(s));const mn=c.k?Mn.get(c.k):null;
  return `<div class="pcard"><div class="pc-q"><small>Question</small><b>${esc(it.t)}</b>${c.k?Mn.badge(c.k):''}<span>You are ${sideName(it.s)}. Say the picture, then play the moves from memory.</span></div><div class="pc-a"><small>Answer · fold here</small>${this.dia(g.fen(),it.s==='b')}<span class="pmv">${esc(this.line(it.m||[]))}</span>${mn?`<span class="pmn">${esc(mn.l)}</span>`:`<span class="pmn">${esc(it.idea||'')}</span>`}</div></div>`},
 open(){use('cards');const o={due:true,done:false,web:true};const fill=b=>{const L=this.list(o);$('#pcn',b).textContent=`${L.length} card${L.length===1?'':'s'}, ${Math.ceil(L.length/4)} sheet${L.length>4?'s':''}`;$('#pcprev',b).innerHTML=L.slice(0,2).map(c=>this.card(c)).join('')};
  Sheet.open('Pocket Cards',`<p class="note">Fold-over flash cards: the question on the outside, the answer inside. Print, cut along the lines, fold in the middle.</p>
<div class="chips" id="pcsel"><button type="button" class="chip" data-o="due" aria-pressed="true">Due this week (${dueList().length})</button><button type="button" class="chip" data-o="done" aria-pressed="false">All I have learned (${Object.keys(ST.done.o).length})</button><button type="button" class="chip" data-o="web" aria-pressed="true">My web (${Web.list.length})</button></div>
<p class="note"><b id="pcn"></b></p><div id="pcprev" class="pcprev"></div><div class="row"><button type="button" class="btn" data-x="print">Print the cards</button></div><p class="note">On iPhone: tap Print, then pinch the preview open to save it as a PDF.</p>`,b=>{fill(b);
   b.onclick=e=>{const c=e.target.closest('[data-o]'),x=e.target.closest('[data-x]');if(c){o[c.dataset.o]=!o[c.dataset.o];c.setAttribute('aria-pressed',String(o[c.dataset.o]));fill(b)}else if(x)this.print(this.list(o))}})},
 print(L){let p=$('#print');if(!p){p=document.createElement('div');p.id='print';document.body.appendChild(p)}p.innerHTML=`<h1>The Great Divan · pocket cards</h1>${L.map(c=>this.card(c)).join('')}`;setTimeout(()=>{try{window.print()}catch(e){toast('Printing is not available here.')}},250)}
};
