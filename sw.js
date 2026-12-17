const C='gd-v1';const CORE=['./','index.html','openings.json','sf/stockfish-18-lite-single.js','sf/stockfish-18-lite-single.wasm','manifest.webmanifest','icon-192.png','https://cdnjs.cloudflare.com/ajax/libs/chess.js/0.10.3/chess.min.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.hostname.includes('lichess'))return;
e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{if(res.ok&&(u.origin===location.origin||u.hostname.includes('cdnjs')||u.hostname.includes('fonts'))){const cl=res.clone();caches.open(C).then(c=>c.put(e.request,cl))}return res}).catch(()=>caches.match('index.html'))))});
