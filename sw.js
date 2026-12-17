// offline support: the page itself is always fetched fresh when there is a connection
const V='gd-20261217-062914',CORE=["./", "css/app.css?v=20261217-062914", "js/app.js?v=20261217-062914", "js/chess.js", "data/lessons.json?v=20261217-062914", "audio/vocab.json?v=20261217-062914", "audio/have.json?v=20261217-062914", "icon-192.png", "manifest.webmanifest", "fonts/bangers.woff2", "fonts/sourcesans3.woff2", "fonts/lexend.woff2", "img/p/wK.svg", "img/p/wQ.svg", "img/p/wR.svg", "img/p/wB.svg", "img/p/wN.svg", "img/p/wP.svg", "img/p/bK.svg", "img/p/bQ.svg", "img/p/bR.svg", "img/p/bB.svg", "img/p/bN.svg", "img/p/bP.svg"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin||q.headers.get('range'))return;
 if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{const cp=r.clone();caches.open(V).then(c=>c.put('./',cp));return r}).catch(()=>caches.match('./')));return}
 e.respondWith(caches.match(q).then(r=>r||fetch(q).then(n=>{if(n.ok&&n.status===200){const cp=n.clone();caches.open(V).then(c=>c.put(q,cp))}return n})))});
