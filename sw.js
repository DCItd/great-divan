// offline support: the page itself is always fetched fresh when there is a connection.
// The engine and the recorded voices are big and rarely change, so they live in their own cache: a new build does not make the phone fetch them again.
const V='gd-20261217-210223',KEEP='gd-keep-1',CORE=["./", "css/app.css?v=20261217-210223", "js/app.js?v=20261217-210223", "js/chess.js", "data/lessons.json?v=20261217-210223", "audio/vocab.json?v=20261217-210223", "audio/have.json?v=20261217-210223", "icon-192.png", "manifest.webmanifest", "fonts/bangers.woff2", "fonts/sourcesans3.woff2", "fonts/lexend.woff2", "img/wood-l.jpg", "img/wood-d.jpg", "img/p/wK.svg", "img/p/wQ.svg", "img/p/wR.svg", "img/p/wB.svg", "img/p/wN.svg", "img/p/wP.svg", "img/p/bK.svg", "img/p/bQ.svg", "img/p/bR.svg", "img/p/bB.svg", "img/p/bN.svg", "img/p/bP.svg"];
const big=u=>/\/sf\/|\/audio\/.+\.mp3$/.test(u.pathname);
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{const keep=await caches.open(KEEP);
 for(const k of await caches.keys()){if(k===V||k===KEEP)continue;
  try{const c=await caches.open(k);for(const q of await c.keys()){const u=new URL(q.url);if(big(u)&&!/[?&]v=/.test(u.search)){const r=await c.match(q);if(r)await keep.put(q,r)}}}catch(_){}
  await caches.delete(k)}
 await self.clients.claim()})())});
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin||q.headers.get('range'))return;
 if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{const cp=r.clone();caches.open(V).then(c=>c.put('./',cp));return r}).catch(()=>caches.match('./')));return}
 const name=big(u)?KEEP:V;
 e.respondWith(caches.match(q).then(r=>r||fetch(q).then(n=>{if(n.ok&&n.status===200){const cp=n.clone();caches.open(name).then(c=>c.put(q,cp))}return n})))});
