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
