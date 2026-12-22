// ===== the story on the board: a mix of the three ideas he picked (22 Dec 2026) =====
// Wizard chess (the moving piece wears a cape, captured pieces fly off, the lesson's own props land on the board),
// the enchanted board (the path glows, beams show what the move now attacks) and the stage (curtains, a comic close-up).
const Scene={n:0,
 on(){return S.story!==false&&!calm()&&Board.alive},
 key(){return M===Modes.lesson?'o-'+M.id:M===Modes.plan?'p-'+M.id:M===Modes.ending?'e-'+M.id:null},
 layer(){let l=$('.scn',Board.wrap);if(!l){l=document.createElement('div');l.className='scn';l.setAttribute('aria-hidden','true');Board.wrap.appendChild(l)}return l},
 pct(s){const [x,y]=Board.xy(s);return [x*12.5,y*12.5]},
 clear(){const l=$('.scn',Board.wrap);if(l)l.innerHTML='';},
 path(m){const f=FILES.indexOf(m.from[0]),r=+m.from[1],F=FILES.indexOf(m.to[0]),R=+m.to[1],out=[m.from];
  if(m.piece==='n'){out.push(Math.abs(F-f)===2?FILES[F]+r:FILES[f]+R)}else{const df=Math.sign(F-f),dr=Math.sign(R-r);let x=f+df,y=r+dr;while(x!==F||y!==R){out.push(FILES[x]+y);x+=df;y+=dr}}out.push(m.to);return out},
 // the reason the story tells: which enemy pieces the moved piece hits now
 hits(m){const gr=A.grid(G);return A.from(gr,m.to).filter(s=>gr[s]&&gr[s].color!==m.color&&(gr[s].type!=='p'||gr[s].type==='k')).slice(0,3)},
 play(m,ex,last){if(!this.on())return;const id=++this.n,l=this.layer();l.innerHTML='';
  // 1 the enchanted path
  this.path(m).forEach((s,i)=>{const [x,y]=this.pct(s);setTimeout(()=>{if(id===this.n)l.insertAdjacentHTML('beforeend',`<div class="trl" style="left:${x}%;top:${y}%"></div>`)},i*70)});
  // 2 the hero's cape on the landing square
  {const [x,y]=this.pct(m.to);setTimeout(()=>{if(id===this.n)l.insertAdjacentHTML('beforeend',`<div class="cape" style="left:${x}%;top:${y}%"><i></i></div>`)},300)}
  // 3 a captured piece is knocked off the table
  if(m.captured){const [x,y]=this.pct(m.flags.includes('e')?m.to[0]+m.from[1]:m.to),c=(m.color==='w'?'b':'w')+m.captured.toUpperCase();l.insertAdjacentHTML('beforeend',`<div class="pc on ${c} vic" style="left:${x}%;top:${y}%;--dx:${x>50?-1:1}"></div>`)}
  // 4 beams from the piece to what it attacks now
  const hit=this.hits(m);if(hit.length){const [a,b]=this.pct(m.to);l.insertAdjacentHTML('beforeend',`<svg class="beams" viewBox="0 0 100 100" preserveAspectRatio="none">${hit.map(s=>{const [c,d]=this.pct(s);return `<line x1="${a+6.25}" y1="${b+6.25}" x2="${c+6.25}" y2="${d+6.25}"/>`}).join('')}</svg>`+hit.map(s=>{const [c,d]=this.pct(s);return `<b class="bang" style="left:${c+9}%;top:${d-1}%">!</b>`}).join(''))}
  // 5 the lesson's own prop lands on the key square
  const k=this.key(),mn=k?Mn.get(k):null;if(mn&&mn.p&&mn.p.length&&(last||m.captured||m.san.includes('+'))){const [x,y]=this.pct(m.to),tok=mn.p[last?0:Math.min(1,mn.p.length-1)];l.insertAdjacentHTML('beforeend',`<div class="bprop" style="left:${x}%;top:${y}%">${Mn.prop(tok,'','')}</div>`);if(last&&mn.x)l.insertAdjacentHTML('beforeend',`<em class="bfx" style="left:${Math.min(62,Math.max(4,x-10))}%;top:${Math.max(1,y-9)}%">${esc(mn.x)}</em>`)}
  // 6 the close-up: the key move gets a comic panel with the piece and its reason
  if(last||((m.captured||m.san.includes('#'))&&!this.cuDone)){this.cuDone=true;const why=(ex&&ex.text)||moveWords(m)+'.';const top=this.pct(m.to)[1]>50;
   later(()=>{if(id!==this.n)return;l.insertAdjacentHTML('beforeend',`<div class="cu ${top?'up':'dn'}"><div class="cuf ${m.color}"><svg viewBox="0 0 100 100"><use href="#c-${m.piece}"/></svg></div><div><b>${esc(PT[m.piece])}</b><p>${esc(why)}</p></div></div>`);later(()=>{const c=$('.cu',l);if(c&&id===this.n){c.classList.add('out');setTimeout(()=>c.remove(),400)}},2600)},500)}
  setTimeout(()=>{if(id!==this.n)return;$$('.vic,.beams,.bang,.cape,.trl',l).forEach(e=>e.remove())},2600)},
 // the stage: curtains part while the board twists
 curtains(){if(calm()||S.story===false)return;const w=Board.wrap;$$('.curt',w).forEach(e=>e.remove());w.insertAdjacentHTML('beforeend','<i class="curt l" aria-hidden="true"></i><i class="curt r" aria-hidden="true"></i>');setTimeout(()=>$$('.curt',w).forEach(e=>e.remove()),1700)}
};
{const t0=told;told=function(fen,m,prev,o){const r=t0(fen,m,prev,o);if(o&&o.talk){let last=false;if(M===Modes.lesson&&M.it)last=G.history().length===M.it.m.length;Scene.play(m,explain(fen,m,prev),last)}return r}}
{const f0=Board.fx.bind(Board);Board.fx=function(n,ms){if(n==='rumble'){Scene.cuDone=false;Scene.clear()}if(n==='twist')Scene.curtains();return f0(n,ms)}}
{const r0=Board.render.bind(Board);Board.render=function(){r0();if(!G||!G.history().length){Scene.cuDone=false;const l=$('.scn',this.wrap);if(l)l.innerHTML=''}}}
// the middlegame plans are told with ghost pieces: give them the glowing path and the cape,
// and on the plan's last step the lesson prop lands and the close-up says the beat
Scene.ghost=function(code,from,to,last,why){if(!this.on())return;const id=++this.n,l=this.layer();l.innerHTML='';const pc=code[1].toLowerCase(),m={from,to,piece:pc,color:code[0],san:'',flags:''};
 this.path(m).forEach((s,i)=>{const [x,y]=this.pct(s);setTimeout(()=>{if(id===this.n)l.insertAdjacentHTML('beforeend',`<div class="trl" style="left:${x}%;top:${y}%"></div>`)},i*70)});
 {const [x,y]=this.pct(to);setTimeout(()=>{if(id===this.n)l.insertAdjacentHTML('beforeend',`<div class="cape" style="left:${x}%;top:${y}%"><i></i></div>`)},300)}
 if(last){const k=this.key(),mn=k?Mn.get(k):null,[x,y]=this.pct(to);if(mn&&mn.p&&mn.p.length){l.insertAdjacentHTML('beforeend',`<div class="bprop" style="left:${x}%;top:${y}%">${Mn.prop(mn.p[0],'','')}</div>`);if(mn.x)l.insertAdjacentHTML('beforeend',`<em class="bfx" style="left:${Math.min(62,Math.max(4,x-10))}%;top:${Math.max(1,y-9)}%">${esc(mn.x)}</em>`)}
  later(()=>{if(id!==this.n)return;l.insertAdjacentHTML('beforeend',`<div class="cu ${y>50?'up':'dn'}"><div class="cuf ${code[0]}"><svg viewBox="0 0 100 100"><use href="#c-${pc}"/></svg></div><div><b>${esc(PT[pc])}</b><p>${esc(why||'')}</p></div></div>`);later(()=>{const c=$('.cu',l);if(c&&id===this.n){c.classList.add('out');setTimeout(()=>c.remove(),400)}},2600)},500)}
 setTimeout(()=>{if(id!==this.n)return;$$('.cape,.trl',l).forEach(e=>e.remove())},2600)};
{const g0=Board.ghost.bind(Board);Board.ghost=function(code,from,to){const r=g0(code,from,to);try{if(M===Modes.plan&&M.phase==='demo'&&M.it){const it=M.it,i=it.ghost.findIndex(u=>u.slice(0,2)===from&&u.slice(2,4)===to),last=i===it.ghost.length-1;Scene.ghost(code,from,to,last,it.beats[it.beats.length-1])}}catch(e){}return r}}
{const c0=Board.clearGhosts.bind(Board);Board.clearGhosts=function(){const r=c0();if(M===Modes.plan)setTimeout(()=>{if(M===Modes.plan&&M.phase!=='demo')Scene.clear()},2400);return r}}
