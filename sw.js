const V='sawatdee-26/12/2026 14:41';
const CORE=['./','index.html','lucide.min.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
 /* i progressi sincronizzati devono arrivare sempre freschi dalla rete, mai dalla cache */
 if(/(^|\.)github(usercontent)?\.com$/.test(new URL(r.url).hostname))return;
 if(/\/schede\//.test(r.url))return; /* i PDF non devono finire in cache al posto dell'app */
 if(r.mode==='navigate'){e.respondWith(fetch(r.url,{cache:'no-store'}).then(res=>{const c=res.clone();caches.open(V).then(x=>x.put('index.html',c));return res}).catch(()=>caches.match('index.html')));return}
 e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res})))});
