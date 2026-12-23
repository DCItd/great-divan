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
function bursts(m){if(m.san.includes('#'))Board.burst('MATE!',m.to,'red');else if(m.san.includes('+'))Board.burst('CHECK!',m.to,'red');}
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
  const mn=o.mn?Mn.get(o.mn):null;
  const card=Board.card(`${mn?Mn.html(o.mn):(o.scene?`<svg class="scn" viewBox="0 0 240 96" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><use href="#sc-${o.scene}"/></svg>`:'')}<small>${esc(o.kicker)}</small><h3${o.title.length>15?' class="long"':''}>${esc(o.title)}</h3>${mn?`<p class="mline" data-say="mn-${o.mn}">${esc(mn.l)}</p>`:''}<p class="plot"${o.say?` data-say="${o.say}"`:''}>${esc(o.plot)}</p><div class="row">${o.btns.map((b,i)=>`<button type="button" class="btn${i?' plain':''}" data-k="${b[0]}">${esc(b[1])}</button>`).join('')}</div>`);
  const over=()=>card.scrollHeight>card.clientHeight+2;
  if(mn){card.classList.add('has-scn','has-mn');if(over())card.classList.add('tight');if(over())card.classList.add('tighter')}
  else if(o.scene){card.classList.add('has-scn');if(over()){card.classList.remove('has-scn');card.firstChild.remove()}}
  SFX.thud();announce(o.title+'. '+(mn?mn.l+' ':'')+o.plot);
  return new Promise(res=>{let done=false;const fin=k=>{if(done)return;done=true;this.fin=null;Reader.stop();Board.uncard();res(t===RUN?k:null)};this.fin=fin;
   card.onclick=e=>{const b=e.target.closest('button');if(b){ac();fin(b.dataset.k)}};
   const says=[mn?'mn-'+o.mn:null,o.say].filter(k=>k&&Reader.has(k));
   if(says.length&&S.sound&&S.speak)Reader.seq(says).then(ok=>{if(ok&&o.auto&&!done)later(()=>fin(o.btns[0][0]),450)})})}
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
  let pick='try';if(!a.review&&!a.quiet){pick=await Story.open({kicker:ch.title,title:it.t,plot:it.plot,say:this.id?'o-'+a.id:null,mn:this.id?'o-'+a.id:null,scene:it.f,btns:[['watch','Watch'],['try','My turn']],fx:true,auto:true},t);if(pick==null)return}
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
  if(w&&uci(m)===uci(w)){Cool.good();day().good++;saveST();this.i++;this.errs=0;Board.arrows([]);Board.show(m);told(fen,m,prev,{brief:true});this.auto(RUN)}
  else{G.undo();Board.render();SFX.bad();hap([30,40,30]);this.errs++;this.clean=false;Cool.slip(.5);saveST();coach('Not that one',this.errs>=2&&w?`Hint: it is a ${NAME[w.piece]} move.`:'Try again. Remember the story.',{piece:'k',color:it.s});Voice.say(['fb-try']);if(this.errs>=2)wiggleHint(w,this.errs>=3)}},
 hint(){if(this.phase!=='play'||Board.locked)return;const w=this.want();if(!w)return;this.clean=false;Voice.say(['fb-hint']);wiggleHint(w,this.hinted===this.i);this.hinted=this.i},
 finish(){Board.locked=true;this.phase='done';if(this.custom){const w=Web.get(this.custom.id);if(w){w.ok=(w.ok||0)+1;Web.store()}day().reviews++;saveST();hap([40,60,40,60,140]);later(()=>{SFX.win();Board.burst('LEARNED!',null,'green');Voice.say(['fb-learned'],true)},650);coach('Your line is learned',`${this.clean?'A clean run. ':''}Tap My web to practise another, or Map to change this one.`,{piece:'k',color:this.it.s});this.acts(true);return}markDone('o',this.id,this.clean);const d=ST.deck[this.id],n=[1,3,7,30][d.n-1];hap([40,60,40,60,140]);later(()=>{SFX.win();Board.burst('LEARNED!',null,'green');Voice.say(['fb-learned'],true)},650);
  coach('Line learned',`${this.clean?'A clean run. ':''}It comes back for review in ${n} day${n>1?'s':''}. Tap Next for the next story.`,{piece:'k',color:this.it.s});this.acts(true)}
};

// ---- middlegame: a plan shown with ghost moves, or a knock-out to find ----
Modes.plan={tab:'mid',
 h:{canPick:(s,p)=>p.color===G.turn()&&p.color===Modes.plan.it.s,move:mv=>Modes.plan.move(mv)},
 async enter(a,t){const it=this.it=DATA.plans.items[a.id];this.id=a.id;const gr=DATA.plans.groups.find(g=>g.id===it.g),shot=!!it.line;this.i=0;this.errs=0;this.phase='intro';this.hinted=-1;
  G=new Chess(it.fen);Board.game=G;Board.setFlip(it.s==='b');Board.last=null;Board.render();Board.locked=true;evalBar(null);setHead(it.t,gr.title);this.acts();coach(it.t,it.idea,{piece:'k',color:it.s});
  let pick='try';if(!a.quiet){pick=await Story.open({kicker:'The Forge · '+gr.title,title:it.t,plot:it.idea,say:'p-'+a.id,mn:'p-'+a.id,scene:it.g,btns:shot?[['try','Find it']]:[['watch','Show the plan'],['try','My move']],fx:true,auto:true},t);if(pick==null)return}
  if(pick==='watch'&&!shot){await this.demo(t);if(t!==RUN)return}
  this.phase='play';Board.locked=false;coach('Your move',`${sideName(it.s)} to play. ${shot?'Find the knock-out.':'Make the move that starts the plan.'}`,{piece:'k',color:it.s});Voice.say([it.s==='w'?'fb-wmove':'fb-bmove'])},
 acts(done){const shot=this.it&&this.it.line;setActs([{icon:'restart',label:'Replay',fn:()=>go('plan',{id:this.id})},{icon:'bulb',label:'Hint',fn:()=>this.hint()},{icon:'lib',label:'Plans',fn:()=>UI.library('p')},{icon:'next',label:'Next',pri:!!done,fn:()=>go('plan',{id:nextId('p',this.id)})},{icon:'more',label:'More',fn:()=>UI.more()}])},
 nap(ms){return new Promise(r=>{const e=Date.now()+ms,k=()=>this.skip||Date.now()>=e?r():setTimeout(k,60);k()})},
 async demo(t){const it=this.it,B=it.beats.length,N=it.ghost.length,virt={},arr=[];this.phase='demo';this.skip=false;
  // the demo never holds the board: Skip (or a tap on the board) jumps straight to your move
  setActs([{icon:'next',label:'Skip',pri:true,fn:()=>{this.skip=true}},{icon:'lib',label:'Plans',fn:()=>UI.library('p')},{icon:'more',label:'More',fn:()=>UI.more()}]);
  const tap=()=>{if(this.phase==='demo')this.skip=true};Board.wrap.addEventListener('pointerdown',tap);
  for(let j=0;j<B;j++){let lead={piece:'k',color:it.s};const mine=it.ghost.map((u,i)=>[u,i]).filter(x=>Math.min(B-1,Math.floor(x[1]*B/Math.max(N,B)))===j);
   if(mine.length){const p=virt[mine[0][0].slice(0,2)]||G.get(mine[0][0].slice(0,2));if(p)lead={piece:p.type,color:p.color}}
   coach(`The plan · ${j+1} of ${B}`,it.beats[j],lead);
   for(const [u] of mine){const from=u.slice(0,2),to=u.slice(2,4),p=virt[from]||G.get(from);if(!p)continue;virt[to]=p;arr.push({from,to,kind:'b',w:11,o:.8});Board.arrows(arr);Board.ghost(p.color+p.type.toUpperCase(),from,to);SFX.whoosh();hap(15);await this.nap(850);if(t!==RUN||this.skip)break}
   if(this.skip)break;await this.nap(1200);if(t!==RUN||this.skip)break}
  Board.wrap.removeEventListener('pointerdown',tap);this.acts();Board.clearGhosts();Board.arrows([])},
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
  let pick='try';if(!a.quiet){pick=await Story.open({kicker:"The King's Walk · "+gr.title,title:it.t,plot:it.plot,say:'e-'+a.id,mn:'e-'+a.id,scene:it.g==='queens'?'queens-e':it.g,btns:[['watch','Watch'],['try','My turn']],fx:true,auto:true},t);if(pick==null)return}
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
   Cool.good();day().good++;this.n++;saveST();if(it.goal==='draw'&&this.n>=(it.n||8)){this.win(true);return}
   await sleep(380);if(t!==RUN)return}
  const rm=G.move(mvU(l.uci));if(!rm){Board.locked=false;return}Board.show(rm);told(fen,rm,m,{brief:true,queue:true});
  if(G.in_checkmate()){this.lose('Checkmate. Start again and try a different way.');return}
  if(G.game_over()){if(it.goal==='draw')this.win(true);else this.lose('It ended in a draw. Start again.');return}
  if(it.goal==='win'&&!Object.values(A.grid(G)).some(p=>p.color===it.s&&p.type!=='k')){this.lose('Your last piece is gone. Start again.');return}
  Board.locked=false;this.prep(t)},
 async slip(msg,m,t){const it=this.it;this.slips++;Cool.slip();SFX.bad();hap([30,40,30]);Board.burst('SLIP!',m.to,'red');coach('That lets it slip',msg+' Taking it back. Try another move.',{piece:'k',color:it.s});Voice.say([it.goal==='win'?'fb-slip':'fb-try'],true);await sleep(1700);if(t!==RUN)return;G.undo();Board.last=lastMove();Board.render();Board.locked=false;this.prep(t)},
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
 enter(a,t){const c=this.cfg,sv=a.resume?LS.get('game',null):null;G=new Chess();this.lcp=null;this.reg=a.reg?REG.find(x=>x.k===a.reg)||null:null;
  if(sv){G.load_pgn(sv.pgn);this.me=sv.me;c.vs=sv.vs;c.level=sv.level;this.time=sv.time;this.inc=sv.inc||0;this.reg=REG.find(x=>x.k===sv.reg)||null}
  else{if(a.fen)G.load(a.fen);this.me=c.vs==='friend'?'w':(a.fen?G.turn():(c.colour==='r'?(Math.random()<.5?'w':'b'):c.colour));this.time=c.clock?[c.clock*60,c.clock*60]:null;this.inc=c.clock===15?10:0;LS.set('play',c)}
  Board.game=G;Board.setFlip(this.me==='b');Board.last=lastMove();Board.render();this.on=true;evalBar(null);
  const R=c.vs==='cpu'?this.reg:null;setHead('The Table',R?`${R.n} · about ${R.elo}`:c.vs==='cpu'?`Level ${c.level+1} · ${LEVELS[c.level][0]}`:'Two players');this.acts();this.clock();
  if(R)coach(R.n,`“${R.q}” You are ${sideName(this.me)}.`,{piece:R.pc,color:this.me==='w'?'b':'w'});else coach('Game on',c.vs==='cpu'?`You are ${sideName(this.me)}. Good luck.`:'White moves first. Pass the screen after each move.',{piece:'k',color:this.me});Voice.say([G.turn()==='w'?'fb-wmove':'fb-bmove']);
  if(!this.end()&&c.vs==='cpu'&&G.turn()!==this.me)this.cpu(t)},
 leave(){clearInterval(clockT);$('#clocks').classList.remove('on');$('#bsub').hidden=false;this.save()},
 save(){if(this.on&&G.history().length)LS.set('game',{pgn:G.pgn(),me:this.me,vs:this.cfg.vs,level:this.cfg.level,time:this.time,inc:this.inc,reg:this.reg?this.reg.k:null});else if(!this.on)LS.set('game',null)},
 acts(){setActs([{icon:'plus',label:'New',fn:()=>UI.newGame()},{icon:'undo',label:'Undo',fn:()=>this.undo()},{icon:'bulb',label:'Hint',fn:()=>this.hint()},{icon:'chart',label:'Review',pri:!this.on,fn:()=>UI.review(G.pgn(),this.cfg.vs==='cpu'?this.me:null)},{icon:'more',label:'More',fn:()=>UI.more()}])},
 clock(){clearInterval(clockT);const box=$('#clocks');if(!this.time){box.classList.remove('on');$('#bsub').hidden=false;return}box.classList.add('on');$('#bsub').hidden=true;let last=Date.now();
  const draw=()=>{const top=this.me==='w'?1:0;$('#ck0').textContent=fmtT(this.time[top]);$('#ck1').textContent=fmtT(this.time[1-top]);const tw=G.turn()==='w'?0:1;$('#ck0').classList.toggle('act',this.on&&tw===top);$('#ck1').classList.toggle('act',this.on&&tw!==top)};draw();
  clockT=setInterval(()=>{const now=Date.now(),dt=(now-last)/1000;last=now;if(!this.on||!G.history().length||Cool.on)return;const i=G.turn()==='w'?0:1;this.time[i]-=dt;if(this.time[i]<=0){this.time[i]=0;draw();this.finish(`${sideName(i?'w':'b')} wins on time.`,i?'fb-wwin':'fb-bwin');return}draw()},250)},
 move(mv){const fen=G.fen(),prev=lastMove(),m=G.move(mv);if(!m)return;Board.arrows([]);Board.show(m);this.after(fen,m,prev,true)},
 after(fen,m,prev,mine){if(this.time&&this.inc)this.time[m.color==='w'?0:1]+=this.inc;told(fen,m,prev,{brief:mine,queue:!mine});if(XR)xray();this.save();if(this.end())return;if(this.cfg.vs==='cpu'&&G.turn()!==this.me)this.cpu(RUN)},
 async cpu(t){Board.locked=true;const L=LEVELS[this.cfg.level],fen=G.fen();await sleep(420);if(t!==RUN||fen!==G.fen())return;let u=null;
  if(this.reg){u=await Regulars.pick(fen,this.reg);if(t!==RUN||fen!==G.fen())return}
  else if(Math.random()<L[3]){const ms=G.moves({verbose:true});u=uci(ms[Math.floor(Math.random()*ms.length)])}
  else{const r=await Engine.run(fen,{skill:L[1],depth:L[2]||0,ms:L[2]?1500:1200,group:'play',pri:3,fb:true});if(t!==RUN||fen!==G.fen())return;u=r&&r[0]&&r[0].uci;
   // a big swing in the computer's favour right after your move is a slip; two in a row offer a Cool Head pause
   const cp=r&&r[0]&&!r[0].fb?cpOf(r[0]):null;if(cp!=null&&this.lcp!=null){if(cp-this.lcp>=250&&this.lcp<600)Cool.slip();else Cool.good()}this.lcp=cp}
  Board.locked=false;if(!u)return;const prev=lastMove(),m=G.move(mvU(u));if(!m)return;Board.show(m);this.after(fen,m,prev,false)},
 end(){let msg=null,key=null;if(G.in_checkmate()){const w=G.turn()==='b';msg=sideName(w?'w':'b')+' wins by checkmate.';key=w?'fb-wwin':'fb-bwin'}else if(G.in_stalemate()){msg='Stalemate. The game is a draw.';key='fb-stale'}else if(G.in_draw()||G.in_threefold_repetition()){msg='The game is a draw.';key='fb-draw'}
  if(!msg)return false;this.finish(msg,key);return true},
 finish(msg,key){this.on=false;Board.locked=true;clearInterval(clockT);if(this.reg){const w=/White wins/.test(msg)?'w':/Black wins/.test(msg)?'b':null,rg=ST.reg=ST.reg||{},r=rg[this.reg.k]||(rg[this.reg.k]={w:0,l:0,d:0});if(!w)r.d++;else if(w===this.me)r.w++;else r.l++}ST.last={pgn:G.pgn(),me:this.cfg.vs==='cpu'?this.me:null,d:today()};saveST();LS.set('game',null);later(()=>{SFX.win();Voice.say([key],true)},800);coach('Game over',msg+' Tap Review to see where it turned.',{piece:'k',color:this.me});this.acts()},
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
  else{await sleep(500);if(t!==RUN)return;G.undo();Board.last=null;Board.render();SFX.bad();this.errs++;Cool.slip(.5);coach('Not that one','There is something better. Try again.',{piece:'k',color:G.turn()});Voice.say(['fb-better']);if(this.errs>=2)wiggleHint(mvU(p.best),this.errs>=3)}}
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
