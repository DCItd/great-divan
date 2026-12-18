// ===== Set A, sharpen your eye: one drill board for found moves, the Woodpecker, the Mate Gallery, Missed Shots,
// ===== the Three Looks before every move, and the Loose Piece Radar =====
const MATES=MORE.mates,SKEL=MORE.skel;
function printHTML(title,html){let p=$('#print');if(!p){p=document.createElement('div');p.id='print';document.body.appendChild(p)}p.innerHTML=`<h1>The Great Divan · ${esc(title)}</h1>${html}`;setTimeout(()=>{try{window.print()}catch(e){toast('Printing is not available here.')}},250)}
const PV={p:1,n:3,b:3,r:5,q:9,k:100};
// the drill sets: each item is a position with the move to find
const DS={
 wood:{title:'Woodpecker Loop',items:()=>Wood.items(),after:(it,ok,ms)=>Wood.done(it,ok,ms),next:()=>Wood.next(),back:()=>Wood.open()},
 mate:{title:'The Mate Gallery',items:()=>Mates.queue(),after:(it,ok)=>Mates.done(it,ok),next:()=>Mates.next(),back:()=>Mates.open()},
 missed:{title:'Missed Shots',items:()=>(ST.missed||[]).filter(x=>!x.ok),after:(it,ok)=>Missed.done(it,ok),next:()=>Missed.next(),back:()=>Missed.open()}};
Modes.drill={tab:'play',
 h:{canPick:(s,p)=>{const D=Modes.drill;return !D.solved&&p.color===G.turn()},move:mv=>Modes.drill.move(mv)},
 enter(a,t){const S0=DS[a.set],it=this.it=a.it;this.set=a.set;this.errs=0;this.solved=false;this.t0=Date.now();this.first=true;
  G=new Chess(it.fen);Board.game=G;Board.setFlip(G.turn()==='b');Board.last=null;Board.render();evalBar(null);setHead(S0.title,it.head||'');
  setActs([{icon:'lib',label:'List',fn:()=>S0.back()},{icon:'bulb',label:'Hint',fn:()=>this.hint()},{icon:'next',label:'Next',pri:false,fn:()=>S0.next()},{icon:'more',label:'More',fn:()=>UI.more()}]);
  coach(it.t||'Find the move',(it.sub?it.sub+' ':'')+`${sideName(G.turn())} to play.`,{piece:'k',color:G.turn()});Voice.say([G.turn()==='w'?'fb-wmove':'fb-bmove'])},
 hint(){const w=this.want();this.errs++;this.first=false;if(w){Voice.say(['fb-hint']);wiggleHint(w,this.errs>1)}},
 want(){const it=this.it,g=new Chess(it.fen);let m=null;try{m=g.move(it.ans[0],{sloppy:true})}catch(e){}return m?{from:m.from,to:m.to}:null},
 async move(mv){const it=this.it,t=RUN,m=G.move(mv);if(!m)return;Board.show(m);const san=strip(m.san);let ok=it.ans.some(a=>strip(a)===san)||(it.mate&&G.in_checkmate());
  if(!ok&&!it.mate&&it.cp!=null){Board.locked=true;const r=await Engine.run(G.fen(),{ms:500,depth:14,group:'play',pri:3,fb:true,wait:5000});if(t!==RUN)return;Board.locked=false;ok=!!(r&&r[0])&&!r[0].fb&&-cpOf(r[0])>=it.cp-40}
  if(ok){this.solved=true;Board.locked=true;const ms=Date.now()-this.t0;SFX.win();Board.burst(G.in_checkmate()?'MATE!':'SOLVED!',m.to,'green');Voice.say(['fb-solved'],true);DS[this.set].after(it,this.first,ms);
   coach('Solved',`${m.san}${it.why?'. '+it.why:''} ${Math.round(ms/100)/10} seconds.`,{piece:m.piece,color:m.color});setActs([{icon:'lib',label:'List',fn:()=>DS[this.set].back()},{icon:'next',label:'Next',pri:true,fn:()=>DS[this.set].next()},{icon:'more',label:'More',fn:()=>UI.more()}])}
  else{this.first=false;await sleep(500);if(t!==RUN)return;G.undo();Board.last=null;Board.render();SFX.bad();this.errs++;Cool.slip(.5);coach('Not that one','There is something stronger. Try again.',{piece:'k',color:G.turn()});Voice.say(['fb-better']);if(this.errs>=2)wiggleHint(this.want(),this.errs>=3)}}
};
// ---- the Woodpecker Loop: the same 24 knock-out positions, lap after lap, faster each time ----
const Wood={
 items(){if(this.L)return this.L;const P=DATA.plans.items;return this.L=Object.keys(P).filter(k=>P[k].line).map(k=>({k,fen:P[k].fen,ans:[P[k].line[0],...(P[k].accept||[])],t:P[k].t,sub:'',why:P[k].idea.split('. ')[0],cp:null}))},
 st(){return ST.wood||(ST.wood={laps:[],cur:null})},
 open(){use('wood');const W=this.st(),L=this.items(),c=W.cur,best=W.laps.length?Math.min(...W.laps.map(l=>l.ms)):0;
  const bar=(lab,l,on)=>`<div class="wbar"><div class="wbl"><span>${lab}</span><span>${fmtT(l.ms/1000)} · ${l.right} right</span></div><div class="lbar"><i style="width:${Math.max(4,Math.min(100,100*l.ms/(W.laps[0]?W.laps[0].ms:l.ms||1)))}%;background:${on?'var(--g)':'#cdbf9f'}"></i></div></div>`;
  Sheet.open('Woodpecker Loop',`<p class="note">${L.length} knock-out positions from the Forge. Solve them all, then do the same set again, faster. Each lap is a lap of the same course; the patterns sink in until you see them at a glance.</p>
${W.laps.map((l,i)=>bar('Lap '+(i+1),l,false)).join('')}${c?bar(`Lap ${W.laps.length+1}, so far`,{ms:c.ms,right:c.right},true)+`<p class="note">${c.i} of ${L.length} done in this lap.</p>`:''}
<div class="row"><button type="button" class="btn" data-w="go">${c?'Carry on with lap '+(W.laps.length+1):'Start lap '+(W.laps.length+1)}</button>${c?`<button type="button" class="btn plain" data-w="restart">Restart this lap</button>`:''}</div>${best?`<p class="note">Your fastest lap: ${fmtT(best/1000)}.</p>`:''}`,b=>{b.onclick=e=>{const x=e.target.closest('[data-w]');if(!x)return;ac();if(x.dataset.w==='restart')W.cur=null;saveST();Sheet.close();this.next()}})},
 next(){const W=this.st(),L=this.items();if(!W.cur)W.cur={i:0,ms:0,right:0};if(W.cur.i>=L.length){W.laps.push({ms:W.cur.ms,right:W.cur.right,d:today()});W.cur=null;saveST();toast('Lap finished. Same set again, faster.',4000);this.open();return}
  const it=Object.assign({},L[W.cur.i]),prev=(W.times||{})[it.k];it.head=`Lap ${W.laps.length+1} · ${W.cur.i+1} of ${L.length}`;it.sub=prev?`Last time: ${Math.round(prev/1000)} seconds. Beat it.`:'';go('drill',{set:'wood',it})},
 done(it,ok,ms){const W=this.st();if(!W.cur)return;W.cur.i++;W.cur.ms+=ms;if(ok)W.cur.right++;(W.times||(W.times={}))[it.k]=ms;saveST()}
};
// ---- the Mate Gallery: thirty named mates, each a picture; the ones you miss come back first ----
const Mates={
 st(){return ST.mates||(ST.mates={})},
 learned(){const s=this.st();return MATES.filter(m=>(s[m.k]||{}).n>0).length},
 queue(){const s=this.st(),t=today();return MATES.filter(m=>!s[m.k]||!s[m.k].due||s[m.k].due<=t).sort((a,b)=>((s[a.k]||{}).n||0)-((s[b.k]||{}).n||0))},
 item(m){return {k:m.k,fen:m.fen,ans:[m.m],mate:true,t:m.n,sub:m.l,head:m.e+' '+m.n,why:'Checkmate'}},
 open(){use('mates');const s=this.st(),q=this.queue();
  Sheet.open('The Mate Gallery',`<p class="note">Thirty named checkmates, each with a picture to hang it on. ${this.learned()} of ${MATES.length} learned. ${q.length} due today.</p><div class="mgal">${MATES.map((m,i)=>{const r=s[m.k]||{};return `<button type="button" class="mgc" data-i="${i}"><span class="mbadge" aria-hidden="true">${m.e}</span><b>${esc(m.n)}</b><small>${esc(m.l)}</small><em class="ust">${r.n?'Learned':r.miss?'Missed: due':'New'}</em></button>`}).join('')}</div>
<div class="row"><button type="button" class="btn" data-x="drill">${q.length?'Drill the ones due ('+q.length+')':'Drill them all again'}</button></div>`,b=>{b.onclick=e=>{const c=e.target.closest('.mgc'),x=e.target.closest('[data-x]');if(c){ac();Sheet.close();this.q=null;go('drill',{set:'mate',it:this.item(MATES[+c.dataset.i])})}else if(x){ac();Sheet.close();this.q=null;this.next()}}})},
 next(){if(!this.q||!this.q.length){this.q=this.queue().map(m=>m.k);if(!this.q.length)this.q=MATES.map(m=>m.k)}const k=this.q.shift(),m=MATES.find(x=>x.k===k);go('drill',{set:'mate',it:this.item(m)})},
 done(it,ok){const s=this.st(),r=s[it.k]||(s[it.k]={n:0});if(ok){r.n=Math.min(4,r.n+1);r.miss=0;r.due=addDays(today(),[1,3,7,30][r.n-1])}else{r.n=0;r.miss=1;r.due=addDays(today(),1)}saveST()}
};
// ---- Missed Shots: your own Lichess games, combed by the engine on this phone ----
const Missed={busy:false,
 kind(fen,u){const g=new Chess(fen),m=g.move(mvU(u));if(!m)return 'Other';if(m.san.includes('+'))return 'Checks';const gr=A.grid(g),hit=A.from(gr,m.to).filter(s=>gr[s]&&gr[s].color!==m.color&&PV[gr[s].type]>=3).length;if(hit>=2)return 'Forks';if(m.flags.includes('c'))return 'Captures';return 'Other'},
 open(){use('missed');const L=ST.missed||[],by={};L.forEach(x=>by[x.kind]=(by[x.kind]||0)+1);const mx=Math.max(1,...Object.values(by));
  Sheet.open('Missed Shots',`<p class="note">Reads your last rated games on Lichess and lets the engine on this phone look for shots you walked past. Each one becomes a puzzle from your own game.</p>
<label for="msu">Your Lichess name</label><div class="row"><input id="msu" value="${esc(S.luser||'')}" autocomplete="username" spellcheck="false"><button type="button" class="btn" data-x="scan">Look</button></div><div id="msout">${L.length?`<h3>${L.length} shots you walked past</h3>${Object.keys(by).map(k=>`<div class="wbar"><div class="wbl"><span>${k}</span><span>${by[k]}</span></div><div class="lbar"><i style="width:${100*by[k]/mx}%;background:var(--r)"></i></div></div>`).join('')}<div class="nums3"><div><b>${L.filter(x=>!x.ok).length}</b><span>to solve</span></div><div><b>${L.filter(x=>x.ok).length}</b><span>solved</span></div><div><b>${L.filter(x=>x.miss).length}</b><span>missed again</span></div></div><div class="row"><button type="button" class="btn" data-x="solve">Solve my missed shots</button></div>`:''}</div>`,b=>{
   b.onclick=e=>{const x=e.target.closest('[data-x]');if(!x)return;ac();if(x.dataset.x==='solve'){Sheet.close();this.next()}else this.scan($('#msu',b).value.trim(),b)}})},
 async scan(u,b){if(!u){$('#msout',b).innerHTML='<p class="note">Type your Lichess name first.</p>';return}if(this.busy)return;this.busy=true;S.luser=u;saveS();const out=$('#msout',b);out.innerHTML='<p class="note">Fetching your games…</p>';
  const r=await Leaks.fetch(u);if(r.err){out.innerHTML=`<p class="note">${esc(r.err)}</p>`;this.busy=false;return}
  const lu=u.toLowerCase(),games=r.games.filter(g=>{const w=g.players&&g.players.white&&g.players.white.user,bk=g.players&&g.players.black&&g.players.black.user;return [w,bk].some(p=>p&&(p.name||p.id||'').toLowerCase()===lu)}).slice(0,12),found=[];let done=0;const total=games.length;
  for(const gm of games){const meW=((gm.players.white.user||{}).name||'').toLowerCase()===lu||((gm.players.white.user||{}).id||'')===lu,mv=gm.moves.split(' '),g=new Chess();
   for(let i=0;i<Math.min(mv.length,60);i++){const mine=(i%2===0)===meW,fen=g.fen(),m=g.move(mv[i]);if(!m)break;if(!mine||i<4)continue;if(!document.contains(out)){this.busy=false;return}
    const a=await Engine.run(fen,{ms:110,depth:10,group:'review',pri:1});if(!a||!a[0]||a[0].fb)continue;if(a[0].uci===uci(m))continue;const best=cpOf(a[0]);if(best<180)continue;
    const z=await Engine.run(g.fen(),{ms:90,depth:9,group:'review',pri:1});if(!z||!z[0])continue;const got=-cpOf(z[0]);if(best-got<220)continue;
    const bm=new Chess(fen).move(mvU(a[0].uci));if(!bm)continue;found.push({fen,best:a[0].uci,san:bm.san,played:m.san,cp:best,kind:this.kind(fen,a[0].uci),d:new Date(gm.createdAt||Date.now()).toISOString().slice(0,10),mv:Math.ceil((i+1)/2)})}
   done++;out.innerHTML=`<p class="note">Checked ${done} of ${total} games… ${found.length} shots so far.</p>`}
  const old=ST.missed||[];ST.missed=[...found.filter(f=>!old.some(o=>o.fen===f.fen)),...old].slice(0,80);saveST();this.busy=false;toast(found.length?`${found.length} missed shots saved as puzzles.`:'No missed shots in those games. Well played.',4000);if(Sheet.isOpen())this.open()},
 item(x){return {k:x.fen,fen:x.fen,ans:[x.san],cp:x.cp,t:`Game of ${x.d}, move ${x.mv}`,sub:`You played ${x.played}. Something wins more.`,head:x.kind}},
 next(){const L=(ST.missed||[]).filter(x=>!x.ok);if(!L.length){toast('No missed shots waiting. Look at more games.');this.open();return}const x=L[Math.floor(Math.random()*L.length)];go('drill',{set:'missed',it:this.item(x)})},
 done(it,ok){const x=(ST.missed||[]).find(y=>y.fen===it.fen);if(x){if(ok)x.ok=1;else x.miss=(x.miss||0)+1;saveST()}}
};
// ---- the Three Looks and the Loose Piece Radar ----
const Looks={
 me(){return M===Modes.play?Modes.play.me:M===Modes.friend&&Modes.friend.t?Modes.friend.t.me:M===Modes.live?Modes.live.me:null},
 calc(g,me){const ms=g.moves({verbose:true}),gr=A.grid(g),op=me==='w'?'b':'w';const checks=ms.filter(m=>m.san.includes('+')).map(m=>m.san);
  const caps=ms.filter(m=>(m.flags.includes('c')||m.flags.includes('e'))&&gr[m.to]&&(PV[gr[m.to].type]>PV[m.piece]||!A.by(gr,m.to,op).length)).map(m=>m.san);
  const thr=[];for(const s in gr){const p=gr[s];if(p.color!==me||p.type==='k')continue;const at=A.by(gr,s,op);if(!at.length)continue;const def=A.by(gr,s,me).length,low=Math.min(...at.map(a=>PV[gr[a].type]));if(!def||low<PV[p.type])thr.push(NAME[p.type]+' on '+s)}
  return {checks:[...new Set(checks)].slice(0,4),caps:[...new Set(caps)].slice(0,4),thr}},
 paint(){const el=$('#looks');const me=this.me();if(!S.looks||!me||!el||!G||G.game_over()||G.turn()!==me||Board.locked&&M!==Modes.live){if(el)el.hidden=true;return}
  const r=this.calc(G,me),row=(ok,lab,txt)=>`<li><span class="lk ${ok?'ok':'no'}" aria-hidden="true">${ok?'✓':'!'}</span><b>${lab}:</b> ${esc(txt)}</li>`;
  el.innerHTML=`<b>Before you move</b><ul>${row(!r.checks.length,'Checks',r.checks.length?'you can give '+r.checks.join(', '):'none for you')}${row(!r.caps.length,'Captures',r.caps.length?'you can win '+r.caps.join(', '):'nothing free to take')}${row(!r.thr.length,'Threats',r.thr.length?'your '+r.thr.join(', ')+(r.thr.length>1?' are':' is')+' in danger':'nothing of yours is hanging')}</ul>`;el.hidden=false},
 loose(g){const gr=A.grid(g),out={w:[],b:[]};for(const s in gr){const p=gr[s];if(p.type==='k'||p.type==='p')continue;if(!A.by(gr,s,p.color).length)out[p.color].push(s)}return out},
 radar(){if(!S.radar||XR||!M||![Modes.play,Modes.friend,Modes.explore,Modes.live,Modes.score].includes(M)||!G)return;const l=this.loose(G),me=this.me()||'w',map={};l[me].forEach(s=>map[s]='rgba(242,184,48,.55)');l[me==='w'?'b':'w'].forEach(s=>map[s]='rgba(220,60,50,.42)');Board.heat(map)},
 quiz(){use('radar');const l=this.loose(G),n=l.w.length+l.b.length;Sheet.open('Loose Piece Radar',`<p class="note">Loose pieces drop off: a piece nobody guards is where forks and pins land. Count every unguarded piece on the board, both colours, kings and pawns left out.</p><div class="chips" id="rq">${[0,1,2,3,4,5,6].map(k=>`<button type="button" class="chip" data-n="${k}">${k}${k===6?'+':''}</button>`).join('')}</div><p class="note" id="rqa"></p>`,b=>{b.onclick=e=>{const x=e.target.closest('[data-n]');if(!x)return;const k=+x.dataset.n,ok=k===Math.min(6,n),R=ST.radar=ST.radar||{right:0,n:0};R.n++;if(ok)R.right++;saveST();
   $('#rqa',b).innerHTML=`<b>${ok?'Right.':'Not quite.'}</b> ${n} unguarded: ${[...l.w,...l.b].join(', ')||'none'}. You have called ${R.right} of ${R.n} right.`;const map={};l.w.forEach(s=>map[s]='rgba(242,184,48,.55)');l.b.forEach(s=>map[s]='rgba(220,60,50,.42)');Board.heat(map)}})}
};
