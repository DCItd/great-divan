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
 Sheet.open('Add-ons',`<p class="note">Every add-on in one place. Tap one to go to it. The counts are kept on this device only; nothing is sent anywhere.</p><div id="lst" class="trap" hidden></div><ul class="list">${li}${extra}</ul>`,b=>{
  b.onclick=e=>{const x=e.target.closest('button');if(!x)return;ac();if(x.dataset.x==='web'){UI.web();return}const a=ADDONS[+x.dataset.i];if(a&&a[4]){Sheet.close();a[4]()}};
  Lichess.status().then(s=>{const el=$('#lst',b);if(el&&s){el.hidden=false;el.textContent=s}})})};
