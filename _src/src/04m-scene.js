// ===== the story on the board, round 2 (22 Dec 2026, his feedback) =====
// He wants the main pieces themselves to turn into the story, no sound words, no comic close-up,
// and help remembering the moves: "I am not reading a comic book, I am preparing for battle".
//  · the cast: the lesson's hero piece becomes its story character holding the story prop; the target gets a red ring
//  · the battle map: every move leaves a numbered marker, so the whole route is on the board at the end
//  · the battle order: the line in phases (Deploy, Strike, Finish) under the board; in practice your moves are hidden
//    until you play them, and the first time through a faint map shows where your pieces go
const Scene={n:0,
 on(){return S.story!==false&&!calm()&&Board.alive},
 key(){return M===Modes.lesson&&M.id?'o-'+M.id:M===Modes.plan?'p-'+M.id:M===Modes.ending?'e-'+M.id:null},
 lay(c){let l=$('.'+c,Board.wrap);if(!l){l=document.createElement('div');l.className=c;l.setAttribute('aria-hidden','true');Board.wrap.appendChild(l)}return l},
 pct(s){const [x,y]=Board.xy(s);return [x*12.5,y*12.5]},
 clear(){const l=$('.scn',Board.wrap);if(l)l.innerHTML=''},
 path(m){const f=FILES.indexOf(m.from[0]),r=+m.from[1],F=FILES.indexOf(m.to[0]),R=+m.to[1],out=[m.from];
  if(m.piece==='n'){out.push(Math.abs(F-f)===2?FILES[F]+r:FILES[f]+R)}else{const df=Math.sign(F-f),dr=Math.sign(R-r);let x=f+df,y=r+dr,k=0;while((x!==F||y!==R)&&k++<8){out.push(FILES[x]+y);x+=df;y+=dr}}out.push(m.to);return out},
 hits(m){const gr=A.grid(G);return A.from(gr,m.to).filter(s=>gr[s]&&gr[s].color!==m.color&&gr[s].type!=='p').slice(0,3)},
 // the move itself: glowing path, captured piece knocked off, beams to what it now attacks
 play(m){if(!this.on())return;const id=++this.n,l=this.lay('scn');l.innerHTML='';
  this.path(m).forEach((s,i)=>{const [x,y]=this.pct(s);setTimeout(()=>{if(id===this.n)l.insertAdjacentHTML('beforeend',`<div class="trl" style="left:${x}%;top:${y}%"></div>`)},i*70)});
  if(m.captured){const [x,y]=this.pct(m.flags.includes('e')?m.to[0]+m.from[1]:m.to),c=(m.color==='w'?'b':'w')+m.captured.toUpperCase();l.insertAdjacentHTML('beforeend',`<div class="pc on ${c} vic" style="left:${x}%;top:${y}%;--dx:${x>50?-1:1}"></div>`)}
  const hit=this.hits(m);if(hit.length){const [a,b]=this.pct(m.to);l.insertAdjacentHTML('beforeend',`<svg class="beams" viewBox="0 0 100 100" preserveAspectRatio="none">${hit.map(s=>{const [c,d]=this.pct(s);return `<line x1="${a+6.25}" y1="${b+6.25}" x2="${c+6.25}" y2="${d+6.25}"/>`}).join('')}</svg>`+hit.map(s=>{const [c,d]=this.pct(s);return `<b class="bang" style="left:${c+9}%;top:${d-1}%">!</b>`}).join(''))}
  setTimeout(()=>{if(id===this.n)l.innerHTML=''},2600)},
 curtains(){if(!this.on())return;const w=Board.wrap;$$('.curt',w).forEach(e=>e.remove());w.insertAdjacentHTML('beforeend','<i class="curt l" aria-hidden="true"></i><i class="curt r" aria-hidden="true"></i>');setTimeout(()=>$$('.curt',w).forEach(e=>e.remove()),1700)},

 // ---- the cast ----
 // who acts: the memory picture names its actors ("wN bK"); the first is the hero, the second the target
 setup(){const k=this.key();if(!k||!M.it){this.drop();return}if(this.k===k&&this.cast)return;this.drop();this.k=k;const it=M.it,mn=Mn.get(k)||{};
  let start,line=[];
  if(M===Modes.lesson){start=new Chess();const g=new Chess();for(const s of it.m){const m=g.move(s);if(!m)break;line.push({from:m.from,to:m.to,color:m.color,piece:m.piece,san:m.san,cap:!!m.captured,chk:/[+#]/.test(m.san)})}}
  else{start=new Chess(it.fen);if(M===Modes.plan)line=(it.ghost||[]).map(u=>{const p=start.get(u.slice(0,2));return p?{from:u.slice(0,2),to:u.slice(2,4),color:p.color,piece:p.type}:null}).filter(Boolean)}
  const acts=(Array.isArray(mn.a)?mn.a:String(mn.a||'').split(/\s+/)).filter(a=>/^[wb][KQRBNP]$/.test(a));
  if(!acts.length){const f=line.find(x=>x.color===it.s&&x.piece!=='p')||line.find(x=>x.color===it.s);acts.push(f?f.color+f.piece.toUpperCase():it.s+'K')}
  const find=(code,near)=>{const c=code[0],t=code[1].toLowerCase(),f=line.find(x=>x.color===c&&x.piece===t);if(f)return f.from;const B=start.board(),all=[];for(let r=0;r<8;r++)for(let q=0;q<8;q++){const p=B[r][q];if(p&&p.color===c&&p.type===t)all.push(FILES[q]+(8-r))}
   // a piece that never moves: take the one nearest where the hero ends up (the weak pawn, the king in the corner)
   if(near&&all.length>1){const d=s=>Math.max(Math.abs(FILES.indexOf(s[0])-FILES.indexOf(near[0])),Math.abs(+s[1]-+near[1]));all.sort((x,y)=>d(x)-d(y))}return all[0]||null};
  const props=(mn.p||[]).slice(0,2);
  const h0=find(acts[0]);let hEnd=h0;for(const x of line)if(x.from===hEnd)hEnd=x.to;
  this.cast=acts.slice(0,2).map((code,i)=>({code,sq0:i?find(code,hEnd):h0,sq:null,hero:!i,prop:!i?props[0]:null})).filter(a=>a.sq0);
  this.cast.forEach(a=>a.sq=a.sq0);this.line=line;this.it=it;this.mode=M===Modes.lesson?'o':M===Modes.plan?'p':'e';
  this.draw();this.brief()},
 drop(){this.cast=null;this.k=null;this.line=[];$$('.scast,.bmap',Board.wrap).forEach(e=>e.remove());$$('.sq.starsq',Board.wrap).forEach(e=>e.classList.remove('starsq'));const o=$('#order');if(o){o.hidden=true;o.innerHTML=''}},
 // follow the actors as they move
 follow(m){if(!this.cast)return;for(const a of this.cast){if(m.to===a.sq&&m.color!==a.code[0])a.sq=null;else if(m.from===a.sq)a.sq=m.to}
  if(m.flags&&(m.flags.includes('k')||m.flags.includes('q'))){const r=m.color==='w'?'1':'8',rf=m.flags.includes('k')?['h','f']:['a','d'];for(const a of this.cast)if(a.sq===rf[0]+r)a.sq=rf[1]+r}
  this.draw()},
 reset(){if(!this.cast)return;this.cast.forEach(a=>a.sq=a.sq0);this.draw()},
 draw(){if(!this.cast)return;const l=this.lay('scast');$$('.sq.starsq',Board.wrap).forEach(e=>e.classList.remove('starsq'));if(!this.on()){l.innerHTML='';return}
  for(const a of this.cast){let el=$(`[data-a="${a.code}"]`,l);
   if(!a.sq){if(el)el.remove();continue}
   const [x,y]=this.pct(a.sq),c=a.code[0],t=a.code[1].toLowerCase();
   if(!el){l.insertAdjacentHTML('beforeend',a.hero?`<div class="star ${c}" data-a="${a.code}"><svg class="ch" viewBox="0 0 100 100"><use href="#c-${t}"/></svg>${a.prop?Mn.prop(a.prop,'sp',''):''}</div>`:`<div class="tgt" data-a="${a.code}"><i></i></div>`);el=$(`[data-a="${a.code}"]`,l)}
   el.style.left=x+'%';el.style.top=y+'%';if(a.hero&&Board.sq[a.sq])Board.sq[a.sq].classList.add('starsq')}},

 // ---- the battle map: numbered markers where the moves land ----
 mark(m,ply,faint){const l=this.lay('bmap'),n=Math.floor(ply/2)+1,[x,y]=this.pct(m.to),k=$$(`[data-s="${m.to}"]`,l).length;
  l.insertAdjacentHTML('beforeend',`<b class="mk ${m.color===(this.it&&this.it.s)?'me':'them'}${faint?' faint':''}" data-s="${m.to}" data-p="${ply}" style="left:${x+k*3.4}%;top:${y}%">${n}</b>`)},
 unmap(){$$('.bmap',Board.wrap).forEach(e=>e.remove())},
 // first time through a lesson: a faint map of where your own pieces go; after that, from memory
 cue(){this.unmap();if(!this.on()||this.mode!=='o'||!this.it||ST.done.o[M.id])return;this.line.forEach((m,i)=>{if(m.color===this.it.s)this.mark(m,i,true)})},
 played(ply){$$(`.bmap .mk.faint[data-p="${ply}"]`,Board.wrap).forEach(e=>e.remove())},

 // ---- the battle order: the line in phases, under the board ----
 phases(){const L=this.line,ix=L.map((m,i)=>m.cap||m.chk?i:-1).filter(i=>i>=0);
  if(!ix.length){const h=Math.ceil(L.length/2/2)*2;return [['Deploy',0,h],['Set up',h,L.length]].filter(p=>p[2]>p[1])}
  const a=ix[0],b=ix[ix.length-1]+1;return [['Deploy',0,a],['Strike',a,b],['Finish',b,L.length]].filter(p=>p[2]>p[1])},
 brief(){const o=$('#order');if(!o||!this.cast)return;const h=this.cast.find(a=>a.hero),t=this.cast.find(a=>!a.hero),side=this.it.s;
  const who=a=>`${a.code[0]==='w'?'white':'black'} ${NAME[a.code[1].toLowerCase()]}`;
  let html=`<div class="obrief"><b>Your hero</b> ${h?esc(who(h))+(h.prop?' '+Mn.prop(h.prop,'op',''):''):''}${t?` <span class="oarr">→</span> <b>Target</b> ${esc(who(t))}`:''}</div>`;
  if(this.mode==='o'){html+=`<div class="ophases">${this.phases().map(([nm,a,b])=>{const mine=this.line.slice(a,b).filter(m=>m.color===side).length;return `<div class="oph"><i>${nm}<small>${mine} move${mine===1?'':'s'}</small></i><span>${this.line.slice(a,b).map((m,k)=>`<em class="oc ${m.color===side?'me':'them'}" data-p="${a+k}">${(a+k)%2===0?Math.floor((a+k)/2)+1+'.':''}${esc(m.san)}</em>`).join('')}</span></div>`}).join('')}</div>`}
  else if(this.mode==='p'&&this.it.beats)html+=`<div class="ophases">${this.it.beats.map((b,i)=>`<div class="oph"><i>Step ${i+1}</i><span><em class="oc me" style="white-space:normal">${esc(b)}</em></span></div>`).join('')}</div>`;
  o.innerHTML=html;o.hidden=false;this.at(-1)},
 // which move we are on; hide your moves you have not played yet when you are practising
 at(ply,hide){const o=$('#order');if(!o)return;$$('.oc[data-p]',o).forEach(e=>{const p=+e.dataset.p;e.classList.toggle('now',p===ply);e.classList.toggle('done',p<ply);const h=hide&&e.classList.contains('me')&&p>ply;e.classList.toggle('hid',h)});const n=$('.oc.now',o)||$('.oc.hid',o),bx=$('.ophases',o);if(n&&bx){const ph=n.closest('.oph');bx.scrollLeft=Math.max(0,ph.offsetLeft-bx.offsetLeft-8)}}
};
// every move: follow the cast; story moves also glow, leave a numbered marker and move the order strip
{const t0=told;told=function(fen,m,prev,o){const r=t0(fen,m,prev,o);try{Scene.follow(m);const ply=G.history().length-1;
  if(o&&o.talk){Scene.play(m);if(Scene.on())Scene.mark(m,ply);Scene.at(ply)}
  else if(M===Modes.lesson&&M.phase==='play'){Scene.played(ply);Scene.at(ply,true)}}catch(e){}return r}}
{const f0=Board.fx.bind(Board);Board.fx=function(n,ms){if(n==='rumble'){Scene.clear();Scene.unmap()}if(n==='twist'){Scene.curtains();setTimeout(()=>{try{Scene.setup()}catch(e){}},ms*.6)}return f0(n,ms)}}
{const r0=Board.render.bind(Board);Board.render=function(){r0();if(!G||!G.history().length){Scene.clear();Scene.reset()}if(Scene.cast)Scene.draw()}}
{const c0=Board.clear.bind(Board);Board.clear=function(){const r=c0();Scene.drop();Scene.clear();return r}}
// the lesson's watch and practice: set the cast, clear the old map, hide your moves for the recall run
{const L=Modes.lesson,w0=L.watch,p0=L.practice;
 L.watch=async function(t){try{Scene.setup();Scene.unmap();Scene.at(-1)}catch(e){}return w0.call(this,t)};
 L.practice=function(t){const r=p0.call(this,t);try{Scene.setup();Scene.reset();Scene.cue();Scene.at(-1,true)}catch(e){}return r}}
{const E=Modes.ending,d0=E.demo,p0=E.practice;E.demo=async function(t){try{Scene.setup();Scene.unmap()}catch(e){}return d0.call(this,t)};E.practice=function(t){const r=p0.call(this,t);try{Scene.setup();Scene.reset();Scene.unmap()}catch(e){}return r}}
// the middlegame plans are told with ghost pieces: glowing path and a numbered marker for each step
{const g0=Board.ghost.bind(Board);Board.ghost=function(code,from,to){const r=g0(code,from,to);try{if(M===Modes.plan&&M.phase==='demo'&&M.it){Scene.setup();const pc=code[1].toLowerCase(),m={from,to,piece:pc,color:code[0],flags:'',san:''},i=M.it.ghost.findIndex(u=>u.slice(0,2)===from&&u.slice(2,4)===to);Scene.play(m);if(Scene.on())Scene.mark(m,i*2+(code[0]===M.it.s?0:1));const st=$$('#order .oc',document),j=Math.min(M.it.beats.length-1,Math.floor(i*M.it.beats.length/Math.max(M.it.ghost.length,M.it.beats.length)));st.forEach((e,k)=>e.classList.toggle('now',k===j));const bx=$('#order .ophases'),ph=st[j]&&st[j].closest('.oph');if(bx&&ph)bx.scrollLeft=Math.max(0,ph.offsetLeft-bx.offsetLeft-8)}}catch(e){}return r}}
{const P=Modes.plan,e0=P.enter;P.enter=async function(a,t){const r=await e0.call(this,a,t);try{if(t===RUN){Scene.setup();setTimeout(()=>{if(t===RUN&&M===Modes.plan&&M.phase==='play'){if(ST.done.p[M.id])Scene.unmap();else $$('.bmap .mk',Board.wrap).forEach(e=>e.classList.add('faint'))}},1200)}}catch(e){}return r}}
