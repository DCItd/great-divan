// ===== ten add-ons, part two: Blindfold Ladder, Memory Palace, My Leaks, The Regulars, A Friend at the Table =====

// ---- Blindfold Ladder: eight steps that hide more of the board each time
const BL={NEED:4,names:['Square colours','Knight paths','Long lines','Fading pieces','Ghost pieces','Hear it, see it','Play it half blind','Play it blind'],
 rnd:a=>a[Math.floor(Math.random()*a.length)],
 sq(){return FILES[Math.floor(Math.random()*8)]+(1+Math.floor(Math.random()*8))},
 light:s=>(FILES.indexOf(s[0])+ +s[1])%2===0,
 kn(s){const x=FILES.indexOf(s[0]),y=+s[1],o=[];[[1,2],[2,1],[2,-1],[1,-2],[-1,-2],[-2,-1],[-2,1],[-1,2]].forEach(v=>{const nx=x+v[0],ny=y+v[1];if(nx>=0&&nx<8&&ny>=1&&ny<=8)o.push(FILES[nx]+ny)});return o},
 lines(){const ids=Object.keys(ST.done.o).filter(i=>DATA.openings.items[i]&&DATA.openings.items[i].m.length>=8);return (ids.length>=3?ids:['italian','ruy-lopez','london','queens-gambit','sicilian','french']).map(i=>DATA.openings.items[i])}
};
Modes.blind={tab:'mid',
 h:{canPick:(s,p)=>{const B=Modes.blind;return B.q&&B.q.type==='play'&&p.color===B.q.s&&p.color===G.turn()},move:mv=>Modes.blind.move(mv),tap:s=>Modes.blind.tap(s)},
 enter(a,t){use('blind');const st=this.st=ST.blind=ST.blind||{step:1,ok:0};if(a.step){st.step=a.step;st.ok=0}Board.setAlive(false);evalBar(null);this.ask(t)},
 leave(){this.veil(0);Board.uncard();this.q=null},
 veil(n){const w=Board.wrap;w.classList.remove('gh1','gh2','gh3');if(n)w.classList.add('gh'+n)},
 head(){const st=this.st;setHead('Blindfold Ladder',`Step ${Math.min(8,st.step)} of 8 · ${st.ok} of ${BL.NEED} right`)},
 acts(btns){setActs([...(btns||[]),{icon:'restart',label:'New one',fn:()=>this.ask(RUN)},{icon:'lib',label:'Ladder',fn:()=>UI.blind()},{icon:'more',label:'More',fn:()=>UI.more()}])},
 empty(){G=new Chess('8/8/8/8/8/8/8/8 w - - 0 1');Board.game=G;Board.setFlip(false);Board.last=null;Board.arrows([]);Board.render()},
 yn(a,b){return [{icon:'check',label:a,pri:true,fn:()=>this.answer(true)},{icon:'x',label:b,fn:()=>this.answer(false)}]},
 card(big,small){Board.card(`<small>Blindfold Ladder · without looking</small><h3>${esc(big)}</h3><p class="plot">${esc(small)}</p>`)},
 async ask(t){const st=this.st,n=st.step;this.veil(0);Board.uncard();Board.locked=true;this.q=null;this.head();
  if(n>8){this.empty();coach('The ladder is climbed','All eight steps done. Tap Ladder to repeat any step.',{piece:'n'});this.acts();return}
  if(n===1){const s=BL.sq();this.empty();this.card(s,'Light square or dark square?');this.q={type:'yn',yes:BL.light(s),say:`${s} is a ${BL.light(s)?'light':'dark'} square.`};coach('Without looking',`Is ${s} a light square or a dark square?`,{piece:'n'});this.acts(this.yn('Light','Dark'));return}
  if(n===2){const a=BL.sq(),b=BL.rnd(BL.kn(a)),c=BL.rnd(BL.kn(b).filter(x=>x!==a));this.empty();this.q={type:'tap',ok:BL.kn(c).filter(x=>x!==b),say:`From ${c} a knight reaches ${BL.kn(c).join(', ')}.`};Board.locked=false;coach('Knight path',`A knight starts on ${a}, jumps to ${b}, then to ${c}. Tap any square it can jump to next.`,{piece:'n'});this.acts();return}
  if(n===3){const pc=BL.rnd(['b','r']),a=BL.sq();let b=BL.sq();while(b===a)b=BL.sq();const dx=Math.abs(FILES.indexOf(a[0])-FILES.indexOf(b[0])),dy=Math.abs(a[1]-b[1]),yes=pc==='b'?dx===dy:(dx===0||dy===0);this.empty();this.card(`${NAME[pc]} ${a} → ${b}?`,'Empty board. Can it get there in one move?');
   this.q={type:'yn',yes,say:`${yes?'Yes':'No'}: ${a} and ${b} ${yes?'are':'are not'} on the same ${pc==='b'?'diagonal':'rank or file'}.`};coach('Long lines',`Empty board. Can a ${NAME[pc]} on ${a} reach ${b} in one move?`,{piece:pc});this.acts(this.yn('Yes','No'));return}
  const it=BL.rnd(BL.lines());G=new Chess();Board.game=G;Board.setFlip(it.s==='b');Board.last=null;Board.arrows([]);Board.render();
  if(n<=6){const N=n===4?6:8,org={};this.veil(n===4?1:n===5?2:3);coach(BL.names[n-1],`${it.t}. ${n===6?'Listen to the moves and picture the board.':'Watch the moves while the pieces fade.'}`,{piece:'n'});this.acts();await sleep(900);if(t!==RUN)return;let prev=null;
   for(let i=0;i<Math.min(N,it.m.length);i++){const fen=G.fen(),m=G.move(it.m[i]);if(!m)break;org[m.to]=org[m.from]||m.from;delete org[m.from];Board.show(m,{ms:300});const d=await told(fen,m,prev,{brief:true});await sleep(Math.max(1000,d*1000+300));if(t!==RUN)return;prev=m}
   const cand=Object.keys(org).filter(s=>G.get(s)),to=BL.rnd(cand),p=G.get(to);this.q={type:'tap',ok:[to],say:`It stands on ${to}.`,show:true};Board.locked=false;Board.last=null;Board.render();
   coach('Where is it now?',`Tap the square where ${sideName(p.color)}'s ${NAME[p.type]} from ${org[to]} stands now.`,{piece:p.type,color:p.color});return}
  this.veil(n===7?2:3);this.q={type:'play',s:it.s,it,i:0,goal:Math.min(it.m.length,6),miss:0};coach(BL.names[n-1],`${it.t}. You are ${sideName(it.s)}. Play the first moves from memory${n===8?' with the pieces hidden':''}.`,{piece:'k',color:it.s});this.acts();this.auto(t)},
 auto(t){const q=this.q;if(!q||q.type!=='play')return;if(q.i>=q.goal){this.result(q.miss===0,q.miss?'You got there, with a peek.':'Played from memory.');return}if((q.i%2===0)===(q.s==='w')){Board.locked=false;return}
  Board.locked=true;later(()=>{if(t!==RUN||this.q!==q)return;const fen=G.fen(),prev=lastMove(),m=G.move(q.it.m[q.i]);q.i++;if(m){Board.show(m);told(fen,m,prev,{brief:true,queue:true})}this.auto(t)},900)},
 move(mv){const q=this.q;if(!q||q.type!=='play')return;const w=strip(q.it.m[q.i]||''),want=G.moves({verbose:true}).find(x=>strip(x.san)===w),fen=G.fen(),prev=lastMove(),m=G.move(mv);if(!m)return;
  if(want&&uci(m)===uci(want)){q.i++;Board.show(m);told(fen,m,prev,{brief:true});this.auto(RUN)}
  else{G.undo();Board.render();SFX.bad();q.miss++;const cur=this.st.step===7?2:3;this.veil(0);coach('Not that one','Here is the board for a moment. Look, then try again.',{piece:'k',color:q.s});later(()=>{if(this.q===q)this.veil(cur)},1500)}},
 tap(s){const q=this.q;if(!q||q.type!=='tap'||Board.locked)return false;const ok=q.ok.includes(s);Board.heat({[s]:ok?'rgba(47,191,113,.6)':'rgba(220,60,50,.55)'});if(q.show){this.veil(0);if(!ok)Board.heat({[s]:'rgba(220,60,50,.55)',[q.ok[0]]:'rgba(47,191,113,.6)'})}this.result(ok,q.say);return true},
 answer(v){const q=this.q;if(!q||q.type!=='yn')return;this.result(v===q.yes,q.say)},
 result(ok,say){const st=this.st,t=RUN;this.q=null;Board.locked=true;if(ok){st.ok++;SFX.win();day().good++}else{st.ok=Math.max(0,st.ok-1);SFX.bad()}day().moves++;
  let up=false;if(st.ok>=BL.NEED){st.step++;st.ok=0;up=true}saveST();this.head();coach(ok?(up?'Step climbed!':'Right'):'Not quite',say+(up&&st.step<=8?` Next step: ${BL.names[st.step-1]}.`:''),{piece:'n'});if(up)Board.burst('UP!',null,'green');
  later(()=>{if(t!==RUN)return;Board.heat(null);this.ask(t)},ok?1500:2600)}
};
UI.blind=function(){const st=ST.blind||{step:1,ok:0};Sheet.open('Blindfold Ladder',`<p class="note">Eight steps. Each one hides a little more of the board, until you play an opening without seeing the pieces. Four right answers climb a step.</p><ul class="list">${BL.names.map((n,i)=>`<li><button type="button" class="item" data-s="${i+1}"><span><b>${i+1}. ${n}</b><small class="ust">${i+1<st.step?'Climbed':i+1===st.step?`You are here: ${st.ok} of ${BL.NEED}`:'Not reached yet, but you may try it'}</small></span></button></li>`).join('')}</ul>`,b=>{b.onclick=e=>{const x=e.target.closest('[data-s]');if(x){ac();Sheet.close();go('blind',{step:+x.dataset.s})}}})};

// ---- Memory Palace: every chapter is a room of the Divan, every lesson a picture hanging in it
const ROOMS={first:'The Front Door',italian:'The Gun Room',spanish:'The Library',romantic:'The Card Room',sicilian:'The Back Stairs',french:'The Wine Cellar',provoke:'The Smoking Room',queens:"The Queen's Parlour",system:'The Clock Room',indian:'The Elephant Hall',flank:'The Balcony',
 structures:'The Workshop',pieces:'The Armoury',toending:'The Map Room',patterns:'The Trophy Room',mates:'The Throne Room',pawns:'The Nursery',rooks:'The Tower',queens2:'The Mirror Room',minor:'The Chapel'};
const Palace={
 floors(){return [['o','Ground floor · openings',DATA.openings.chapters,DATA.openings.items,'lesson'],['p','Upstairs · the middlegame',DATA.plans.groups,DATA.plans.items,'plan'],['e','The attic · endgames',DATA.endings.groups,DATA.endings.items,'ending']]},
 room(k,g){return ROOMS[k==='e'&&g.id==='queens'?'queens2':g.id]||g.title},
 open(){use('palace');const pal=ST.pal||{};Sheet.open('Memory Palace',`<p class="note">Every chapter is a room of the Divan, and every lesson is a picture hanging in it. Walk the rooms: see the picture, say the sentence, name the lesson.</p><div class="row"><button type="button" class="btn" data-x="walk">Walk the rooms</button></div>${pal.n?`<p class="note">Pictures named from memory: <b>${pal.ok||0} of ${pal.n}</b></p>`:''}
${this.floors().map(f=>`<h3>${f[1]}</h3><div class="prooms">${f[2].map(g=>`<button type="button" class="proom" data-k="${f[0]}" data-g="${g.id}">${Mn.badge(f[0]+'-'+g.items[0])}<b>${esc(this.room(f[0],g))}</b><small>${esc(g.title)} · ${g.items.length}</small></button>`).join('')}</div>`).join('')}`,b=>{
   b.onclick=e=>{const r=e.target.closest('.proom'),x=e.target.closest('[data-x]');if(r){ac();this.show(r.dataset.k,r.dataset.g)}else if(x){ac();this.walk()}}})},
 show(k,gid){const f=this.floors().find(x=>x[0]===k),g=f[2].find(x=>x.id===gid);Sheet.open(this.room(k,g),`<p class="note">${esc(g.title)}. Tap a picture to open its lesson.</p><div class="row"><button type="button" class="btn plain" data-x="back">All rooms</button><button type="button" class="btn" data-x="walk">Walk this room</button></div>
<div class="ppics">${g.items.map(id=>{const key=k+'-'+id,it=f[3][id];return `<button type="button" class="ppic" data-id="${id}">${Mn.html(key,{nofx:true})}<b>${esc(it.t)}</b><small>${esc(it.mn?it.mn.l:'')}</small></button>`}).join('')}</div>`,b=>{
   b.onclick=e=>{const p=e.target.closest('.ppic'),x=e.target.closest('[data-x]');if(p){ac();Sheet.close();go(f[4],{id:p.dataset.id})}else if(x){ac();if(x.dataset.x==='back')this.open();else this.walk(k,gid)}}})},
 // the walk: a picture with no name; pick the lesson it belongs to
 walk(k,gid){const fl=this.floors(),pool=[];fl.forEach(f=>f[2].forEach(g=>{if((!k||f[0]===k)&&(!gid||g.id===gid))g.items.forEach(id=>pool.push([f[0],id,f]))}));
  const pick=pool[Math.floor(Math.random()*pool.length)],f=pick[2],key=pick[0]+'-'+pick[1],it=f[3][pick[1]],all=Object.keys(f[3]).filter(i=>i!==pick[1]),opts=[pick[1]];while(opts.length<3){const c=all[Math.floor(Math.random()*all.length)];if(!opts.includes(c))opts.push(c)}opts.sort(()=>Math.random()-.5);
  Sheet.open('Walk the rooms',`<div class="pwalk">${Mn.html(key)}</div><p class="note"><b>Which lesson hangs here?</b></p><div class="pans">${opts.map(i=>`<button type="button" class="item" data-a="${i}"><span><b>${esc(f[3][i].t)}</b></span></button>`).join('')}</div><div id="pres" hidden><p class="dtxt"></p><div class="row"><button type="button" class="btn plain" data-x="play">Play it</button><button type="button" class="btn" data-x="next">Next picture</button></div></div>`,b=>{
   let done=false;b.onclick=e=>{const a=e.target.closest('[data-a]'),x=e.target.closest('[data-x]');
    if(a&&!done){done=true;const ok=a.dataset.a===pick[1],pal=ST.pal=ST.pal||{n:0,ok:0};pal.n++;if(ok)pal.ok++;saveST();if(ok)SFX.win();else SFX.bad();$$('.pans .item',b).forEach(el=>{el.classList.add(el.dataset.a===pick[1]?'right':'dim');el.disabled=true});
     const r=$('#pres',b);r.hidden=false;$('p',r).innerHTML=`<b>${ok?'Right.':'It is'} ${esc(it.t)}.</b> ${esc(it.mn.l)}`;if(Reader.has('mn-'+key)&&S.sound&&S.speak)Reader.one('mn-'+key)}
    else if(x){ac();if(x.dataset.x==='next')this.walk(k,gid);else{Sheet.close();go(f[4],{id:pick[1]})}}}})}
};

// ---- My Leaks: where your own Lichess games go wrong, and a drill for each
const Leaks={book:null,
 f4:f=>f.split(' ').slice(0,4).join(' '),
 mkbook(){if(this.book)return this.book;const B={};for(const id in DATA.openings.items){const it=DATA.openings.items[id],g=new Chess();for(const s of it.m){const k=this.f4(g.fen()),e=B[k]||(B[k]={m:{}});if(!e.m[strip(s)])e.m[strip(s)]={t:it.t,id};if(!g.move(s))break}}return this.book=B},
 async fetch(u){const ctl=new AbortController(),tm=setTimeout(()=>ctl.abort(),25000),h={Accept:'application/x-ndjson'};if(S.ltok)h.Authorization='Bearer '+S.ltok;
  try{const r=await fetch(`https://lichess.org/api/games/user/${encodeURIComponent(u)}?max=100&rated=true&opening=true&moves=true`,{signal:ctl.signal,headers:h});clearTimeout(tm);if(r.status===404)return {err:'Lichess has no player called '+u+'.'};if(r.status===429)return {err:'Lichess asks us to wait a minute. Try again shortly.'};if(!r.ok)return {err:'Lichess answered '+r.status+'.'};
   const txt=await r.text();return {games:txt.split('\n').filter(Boolean).map(l=>{try{return JSON.parse(l)}catch(e){return null}}).filter(x=>x&&x.variant==='standard'&&x.moves)}}catch(e){clearTimeout(tm);return {err:'Lichess could not be reached. Check the connection.'}}},
 analyse(games,u){const B=this.mkbook(),pos={},fam={},pts=[],lu=u.toLowerCase();let n=0;
  for(const gm of games){const W=gm.players&&gm.players.white,Bk=gm.players&&gm.players.black,wn=W&&W.user&&(W.user.name||W.user.id||'').toLowerCase(),bn=Bk&&Bk.user&&(Bk.user.name||Bk.user.id||'').toLowerCase();if(wn!==lu&&bn!==lu)continue;const meW=wn===lu,res=gm.winner?((gm.winner==='white')===meW?1:0):.5;n++;
   const me=meW?W:Bk;if(me&&me.rating&&gm.createdAt)pts.push([gm.createdAt/864e5,me.rating,gm.speed]);
   const nm=((gm.opening&&gm.opening.name)||'Unnamed opening').split(':')[0].split(',')[0],fk=nm+'|'+(meW?'w':'b'),F=fam[fk]||(fam[fk]={name:nm,c:meW?'w':'b',n:0,s:0,w:0,l:0});F.n++;F.s+=res;if(res===1)F.w++;if(res===0)F.l++;
   const g=new Chess(),mv=gm.moves.split(' ');for(let i=0;i<Math.min(mv.length,20);i++){const key=this.f4(g.fen()),mine=(i%2===0)===meW,m=g.move(mv[i]);if(!m)break;
    if(mine){const e=pos[key]||(pos[key]={path:mv.slice(0,i),name:nm,by:{}}),b=e.by[strip(m.san)]||(e.by[strip(m.san)]={n:0,s:0,l:0,w:0});b.n++;b.s+=res;if(res===0)b.l++;if(res===1)b.w++}}}
  // a leak: from the second move on, one move of yours played three times or more that scores 35 percent or less
  const cand=[];for(const k in pos){const e=pos[k];if(e.path.length<2)continue;for(const san in e.by){const b=e.by[san];if(b.n<3||b.s/b.n>.35)continue;
    let alt=null;for(const o in e.by){const x=e.by[o];if(o!==san&&x.n>=2&&x.s/x.n>=b.s/b.n+.2&&(!alt||x.s/x.n>e.by[alt].s/e.by[alt].n))alt=o}
    const bk=B[k],bm=bk?Object.keys(bk.m).find(x=>x!==san)||null:null;
    cand.push({path:e.path,full:e.path.map(strip).concat(san).join(' ')+' ',san,n:b.n,l:b.l,alt,dev:!!bk&&!bk.m[san],better:alt?null:bm,name:e.name,move:Math.floor(e.path.length/2)+1,c:e.path.length%2?'b':'w',bad:b.n*(.5-b.s/b.n)})}}
  // the same lost games show up at every move along the way: keep one place per run of moves.
  // Best is the deepest move where another move of yours does better; next, the first move that leaves your lesson lines; otherwise the last repeated move.
  cand.sort((a,b)=>a.path.length-b.path.length);const groups=[];for(const c of cand){const g=groups.find(g=>g.some(x=>c.full.startsWith(x.full)));if(g)g.push(c);else groups.push([c])}
  const keep=groups.map(g=>g.filter(x=>x.alt).pop()||g.find(x=>x.dev)||g[g.length-1]).sort((a,b)=>b.bad-a.bad).slice(0,4);
  const fams=Object.values(fam).filter(f=>f.n>=3),best=fams.slice().sort((a,b)=>b.s/b.n-a.s/a.n)[0],worst=fams.slice().sort((a,b)=>a.s/a.n-b.s/b.n).slice(0,3);
  // rating trend for the kind of game played most: a straight line through the ratings, read four weeks ahead
  let trend=null;const cnt={};pts.forEach(p=>cnt[p[2]]=(cnt[p[2]]||0)+1);const sp=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a])[0],P=pts.filter(p=>p[2]===sp).sort((a,b)=>a[0]-b[0]);
  if(P.length>=8){const x0=P[0][0],xs=P.map(p=>p[0]-x0),ys=P.map(p=>p[1]),mx=xs.reduce((a,b)=>a+b,0)/xs.length,my=ys.reduce((a,b)=>a+b,0)/ys.length;let sxy=0,sxx=0;xs.forEach((x,i)=>{sxy+=(x-mx)*(ys[i]-my);sxx+=(x-mx)*(x-mx)});const k=sxx>0?sxy/sxx:0,c=my-k*mx,sd=Math.sqrt(ys.reduce((a,y,i)=>a+Math.pow(y-(k*xs[i]+c),2),0)/ys.length),xl=xs[xs.length-1];
   trend={speed:sp,now:ys[ys.length-1],then:Math.round(k*(xl+28)+c),sd:Math.round(sd),ys,slope:k}}
  return {n,leaks:keep,best:best&&best.s/best.n>=.55?best:null,worst,trend}},
 bar(label,val,pct,bad){return `<div class="lbar"><div><span>${esc(label)}</span><b>${esc(val)}</b></div><i><u class="${bad?'bad':'good'}" style="width:${Math.max(4,Math.min(100,pct))}%"></u></i></div>`},
 render(b,A,u){if(!A.n){$('#lkout',b).innerHTML=`<p class="note">No rated standard games were found for ${esc(u)}.</p>`;return}let h=`<h3>Where your last ${A.n} games went wrong</h3>`;
  if(A.leaks.length)h+=A.leaks.map((L,i)=>this.bar(`${L.name}, move ${L.move}: you play ${L.san}${L.alt?', you do better with '+L.alt:L.better?', a lesson line plays '+L.better:''}`,`lost ${L.l} of ${L.n}`,100*L.l/L.n,true)+`<div class="row"><button type="button" class="btn${i?' plain':''}" data-d="${i}">Drill this leak</button></div>`).join('');
  else h+=`<p class="note">No single move loses again and again in the first ten moves. That is a good sign. Your weakest openings are below.</p>`+A.worst.map(f=>this.bar(`${f.name} as ${sideName(f.c)}`,`won ${f.w} of ${f.n}`,100*f.s/f.n,f.s/f.n<.5)).join('');
  if(A.best)h+=`<h3>Your strongest opening</h3>`+this.bar(`${A.best.name} as ${sideName(A.best.c)}`,`won ${A.best.w} of ${A.best.n}`,100*A.best.s/A.best.n,false);
  if(A.trend){const T=A.trend,ys=T.ys,lo=Math.min(...ys,T.then-T.sd),hi=Math.max(...ys,T.then+T.sd),X=i=>(i/(ys.length-1)*200).toFixed(1),Y=v=>(56-(v-lo)/Math.max(1,hi-lo)*52).toFixed(1);
   h+=`<h3>Rating forecast · ${esc(T.speed)}</h3><svg class="lspark" viewBox="0 0 260 60" role="img" aria-label="Rating over your last games with a four-week forecast"><polygon points="200,${Y(T.now)} 258,${Y(T.then+T.sd)} 258,${Y(T.then-T.sd)}" fill="#57b386" fill-opacity=".45"/><polyline points="${ys.map((v,i)=>X(i)+','+Y(v)).join(' ')}" fill="none" stroke="#140c08" stroke-width="2"/><polyline points="200,${Y(T.now)} 258,${Y(T.then)}" fill="none" stroke="#1f5c44" stroke-width="2" stroke-dasharray="5 4"/></svg><p class="note">Now ${T.now}. On this trend about <b>${T.then}</b> in four weeks, likely between ${T.then-T.sd} and ${T.then+T.sd}. A straight-line estimate, not a promise.</p>`}
  h+=`<p class="note">Read from the public games of ${esc(u)}. Nothing is stored except this summary, on this device.</p>`;$('#lkout',b).innerHTML=h;this.A=A},
 drill(i){const L=this.A&&this.A.leaks[i];if(!L)return;Sheet.close();go('explore',{moves:L.path,flip:L.c==='b'});later(()=>{coach('Your leak',`Here you usually play ${L.san} and lose. ${L.alt?'You do better with '+L.alt+'.':L.better?'A lesson line plays '+L.better+'.':'Look at the green arrow: that is the stronger move.'}`,{piece:'k',color:L.c})},700)},
 async open(){use('leaks');Sheet.open('My Leaks',`<p class="note">Reads your last 100 rated games on Lichess, finds the moves that keep losing for you, and turns each one into a drill.</p><div class="lkf"><label for="lku">Lichess name</label><input id="lku" type="text" autocapitalize="none" autocomplete="off" spellcheck="false" value="${esc(S.luser||'')}"><button type="button" class="btn" data-x="go">Find my leaks</button></div><div id="lkout" aria-live="polite"></div>`,b=>{
   const run=async()=>{const u=$('#lku',b).value.trim();if(!u){$('#lkout',b).innerHTML='<p class="note">Type your Lichess name first.</p>';return}S.luser=u;saveS();$('#lkout',b).innerHTML='<p class="note">Reading your games…</p>';const r=await this.fetch(u);if(!document.contains(b))return;if(r.err){$('#lkout',b).innerHTML=`<p class="note">${esc(r.err)}</p>`;return}this.render(b,this.analyse(r.games,u),u)};
   b.onclick=e=>{const x=e.target.closest('[data-x]'),d=e.target.closest('[data-d]');if(x){ac();run()}else if(d){ac();this.drill(+d.dataset.d)}};
   if(S.luser)run();else if(S.ltok)Lichess.account().then(w=>{if(w&&document.contains(b)&&!$('#lku',b).value){$('#lku',b).value=w;run()}})})}
};

// ---- The Regulars: three opponents who choose the moves real players choose at their level
const REG=[{k:'gambler',n:'The Gambler',pc:'n',col:'#c9503f',elo:1100,rat:'1000,1200',T:110,depth:6,wild:.12,q:'Take the pawn. I dare you.',d:'Gives up pawns to attack and forgets his own king.'},
 {k:'wall',n:'The Wall',pc:'r',col:'#3f8f6a',elo:1500,rat:'1400,1600',T:55,depth:9,wild:.03,q:'I can wait all night.',d:'Trades everything and waits for you to over-reach.'},
 {k:'trick',n:'The Trickster',pc:'b',col:'#5b76b8',elo:1900,rat:'1800,2000',T:22,depth:12,wild:0,q:'I know your favourite line.',d:'Sets the traps hidden in the lines you play most.'}];
const Regulars={
 style(R,g,m){let w=1;const cap=m.flags.includes('c')||m.flags.includes('e');if(R.k==='gambler'){if(cap||m.san.includes('+'))w*=1.7;if(m.piece==='p'&&'fgh'.includes(m.to[0]))w*=1.3}else if(R.k==='wall'){if(cap)w*=1.5;if(m.san.includes('O-O'))w*=2}else{if(m.san.includes('+'))w*=1.3}return w},
 sample(c){let tot=0;c.forEach(x=>tot+=x[1]);let r=Math.random()*tot;for(const x of c){r-=x[1];if(r<=0)return x[0]}return c[0][0]},
 async pick(fen,R){const g=new Chess(fen),legal=g.moves({verbose:true});if(!legal.length)return null;const by={};legal.forEach(m=>by[uci(m)]=m);const ply=(+fen.split(' ')[5]-1)*2+(g.turn()==='b'?1:0);
  // in the opening: what players of that rating really choose (needs Lichess connected)
  if(ply<20&&S.ltok&&!Lichess.down){const r=await Lichess.get(`/lichess?variant=standard&speeds=blitz,rapid,classical&ratings=${R.rat}&moves=10&topGames=0&recentGames=0&fen=${encodeURIComponent(fen)}`);
   if(r.ok&&r.j&&r.j.moves){const c=r.j.moves.map(x=>[x.uci,x.white+x.draws+x.black]).filter(x=>by[x[0]]&&x[1]>=5).map(x=>[x[0],x[1]*this.style(R,g,by[x[0]])]);if(c.length){this.src='people';return this.sample(c)}}}
  // otherwise: the engine's best few moves, chosen with a human amount of wobble
  this.src='engine';if(R.wild&&Math.random()<R.wild&&legal.length>4)return uci(legal[Math.floor(Math.random()*legal.length)]);
  const r=await Engine.run(fen,{multipv:4,depth:R.depth,ms:700,group:'play',pri:3,fb:true});if(!r||!r.length)return uci(legal[0]);const top=cpOf(r[0]);
  return this.sample(r.filter(l=>by[l.uci]).map(l=>[l.uci,Math.exp(Math.max(-8,(cpOf(l)-top)/R.T))*this.style(R,g,by[l.uci])]))},
 open(){use('regulars');const rec=ST.reg||{};Sheet.open('The Regulars',`<p class="note">Three opponents who play like people. They choose the moves real players choose at their level, slips included.${S.ltok?'':' Connect Lichess in the menu and their openings come from real games.'}</p>
${REG.map(R=>{const r=rec[R.k]||{w:0,l:0,d:0},n=r.w+r.l+r.d;return `<div class="regc"><div class="regh"><span class="rega" style="background:${R.col}"><svg viewBox="0 0 100 100" class="mact w" aria-hidden="true"><use href="#c-${R.pc}"/></svg></span><span><b>${R.n}</b><small>Club strength: about ${R.elo}</small><i>&ldquo;${R.q}&rdquo;</i><small>${R.d}</small></span></div>${Leaks.bar('Your record',n?`won ${r.w} of ${n}`:'no games yet',n?100*r.w/n:0,false)}<div class="row"><button type="button" class="btn" data-r="${R.k}">Sit down</button></div></div>`}).join('')}`,b=>{
   b.onclick=e=>{const x=e.target.closest('[data-r]');if(x){ac();Sheet.close();Modes.play.cfg.vs='cpu';go('play',{reg:x.dataset.r})}}})}
};

// ---- A Friend at the Table: play by link, no accounts. Every move makes a link to send.
const Table={
 all(){return LS.get('tables',{})},
 put(t){const a=this.all();a[t.id]=t;const ids=Object.keys(a);if(ids.length>12)delete a[ids.sort((x,y)=>(a[x].at||0)-(a[y].at||0))[0]];LS.set('tables',a)},
 game(mv){const g=new Chess();for(const u of mv){if(!g.move(mvU(u)))return null}return g},
 // the link is for the OTHER player, so it carries the other colour
 link(t){return location.origin+location.pathname+'#t='+t.id+'.'+(t.me==='w'?'b':'w')+'.'+t.mv.join('_')},
 create(me){const id=Array.from({length:5},()=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.floor(Math.random()*32)]).join('');const t={id,me,mv:[],at:Date.now()};this.put(t);return t},
 fromHash(v){const p=String(v||'').split('.');if(p.length<2||!/^[A-Z0-9]{4,8}$/.test(p[0])||!/^[wb]$/.test(p[1]))return false;const mv=p[2]?p[2].split('_').filter(Boolean):[];if(mv.some(u=>!/^[a-h][1-8][a-h][1-8][qrbn]?$/.test(u))||!this.game(mv)){toast('That table link is damaged.');return true}
  const old=this.all()[p[0]];if(old&&old.me!==p[1]){toast('That is your own link. Send it to your friend.',4500);go('friend',{id:p[0]});return true}
  if(old&&old.mv.length>=mv.length){if(old.mv.slice(0,mv.length).join()!==mv.join())toast('That link does not match your game. Showing your game.',4500);else if(old.mv.length>mv.length)toast('That link is older than your game.',3500);go('friend',{id:p[0]});return true}
  this.put({id:p[0],me:p[1],mv,at:Date.now()});go('friend',{id:p[0],fresh:true});return true},
 open(){use('friend');const a=this.all(),ids=Object.keys(a).sort((x,y)=>(a[y].at||0)-(a[x].at||0));Sheet.open('A Friend at the Table',`<p class="note">Play a friend anywhere, with no accounts. After each move you send a link by message. Your friend opens it, sees your move, and sends one back.</p>
<div class="row"><button type="button" class="btn" data-n="w">New table: I am White</button><button type="button" class="btn plain" data-n="b">I am Black</button></div>
${ids.length?`<h3>Your tables</h3><ul class="list">${ids.map(id=>{const t=a[id],g=this.game(t.mv),mine=g&&g.turn()===t.me;return `<li><button type="button" class="item" data-id="${id}"><span><b>Table ${id} · you are ${sideName(t.me)}</b><small class="ust">${g&&g.game_over()?'Finished':mine?'Your move':'Waiting for your friend'} · ${t.mv.length} move${t.mv.length===1?'':'s'}</small></span></button></li>`}).join('')}</ul>`:''}`,b=>{
   b.onclick=e=>{const n=e.target.closest('[data-n]'),x=e.target.closest('[data-id]');if(n){ac();const t=this.create(n.dataset.n);Sheet.close();go('friend',{id:t.id})}else if(x){ac();Sheet.close();go('friend',{id:x.dataset.id})}}})}
};
Modes.friend={tab:'play',
 h:{canPick:(s,p)=>{const F=Modes.friend;return F.phase==='move'&&p.color===F.t.me&&p.color===G.turn()},move:mv=>Modes.friend.move(mv)},
 enter(a,t){const T=this.t=Table.all()[a.id];if(!T){toast('That table is not on this device.');go('hub',{k:'play'});return}G=Table.game(T.mv)||new Chess();Board.game=G;Board.setFlip(T.me==='b');Board.last=lastMove();Board.render();evalBar(null);this.sent=true;this.state();
  if(a.fresh&&Board.last){const m=Board.last;Board.show(m);Voice.say(moveKeys(m))}},
 state(){const T=this.t,over=G.game_over(),mine=G.turn()===T.me;setHead('A Friend at the Table',`Table ${T.id} · you are ${sideName(T.me)}`);
  if(over){this.phase='over';Board.locked=true;const msg=G.in_checkmate()?`${sideName(G.turn()==='w'?'b':'w')} wins by checkmate.`:'The game is a draw.';coach('Game over',msg+(this.sent?'':' Send the link so your friend sees it.'),{piece:'k',color:T.me})}
  else if(mine){this.phase='move';Board.locked=false;coach('Your move',T.mv.length?'Your friend has moved. Make your move, then send it.':'Make the first move, then send it to your friend.',{piece:'k',color:T.me})}
  else if(!this.sent){this.phase='send';Board.locked=true;coach('Send your move',`Tap Send. Your friend opens the link and sees ${T.mv.length?moveWords(lastMove()):'the table'}.`,{piece:'k',color:T.me})}
  else{this.phase='wait';Board.locked=true;coach(T.mv.length?'Waiting for your friend':'Invite your friend',T.mv.length?'When the reply comes, open the link in the message.':'You are Black, so your friend moves first. Send the invitation.',{piece:'k',color:T.me})}
  const send=this.phase==='send'||(this.phase==='wait')||(this.phase==='over');
  setActs([{icon:'play',label:this.phase==='wait'&&this.sent&&T.mv.length?'Send again':(T.mv.length?'Send move':'Invite'),pri:this.phase==='send'||(this.phase==='wait'&&!T.mv.length),fn:()=>this.send()},{icon:'undo',label:'Undo',fn:()=>this.undo()},{icon:'lib',label:'Tables',fn:()=>Table.open()},{icon:'chart',label:'Review',fn:()=>UI.review(G.pgn(),T.me)},{icon:'more',label:'More',fn:()=>UI.more()}])},
 move(mv){const T=this.t,fen=G.fen(),prev=lastMove(),m=G.move(mv);if(!m)return;T.mv.push(uci(m));T.at=Date.now();Table.put(T);Board.arrows([]);Board.show(m);told(fen,m,prev,{brief:true});this.sent=false;this.state()},
 undo(){const T=this.t;if(this.sent||!T.mv.length||G.turn()===T.me){toast(this.sent?'That move has been sent already.':'Nothing to take back.');return}G.undo();T.mv.pop();Table.put(T);Board.last=lastMove();Board.render();SFX.tick();this.sent=true;this.state()},
 async send(){const T=this.t,url=Table.link(T),m=lastMove(),text=T.mv.length?`My move: ${m.san}. Your turn at our table.`:'Sit down at my chess table. You are White: make the first move.';this.url=url;
  try{if(navigator.share){await navigator.share({title:'The Great Divan',text,url})}else{await navigator.clipboard.writeText(text+' '+url);toast('Link copied. Paste it into a message to your friend.',4500)}this.sent=true;this.state()}
  catch(e){if(e&&e.name==='AbortError')return;try{await navigator.clipboard.writeText(text+' '+url);toast('Link copied. Paste it into a message to your friend.',4500);this.sent=true;this.state()}catch(_){Sheet.open('Send this link',`<p class="note">Copy this link and send it to your friend.</p><p class="dtxt" style="word-break:break-all">${esc(url)}</p>`);this.sent=true;this.state()}}}
};
