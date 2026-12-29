/* Bump V whenever a file other than index.html changes. */
const V='mirqab-1',F=["./", "index.html", "jsqr.js", "sample.js", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "font/readex-pro-latin-wght-normal.woff2", "font/readex-pro-arabic-wght-normal.woff2", "img/bedroom.jpg", "img/kitchen.jpg", "img/living.jpg", "img/other.jpg", "img/store.jpg", "img/washer.jpg", "img/welcome.jpg"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('mirqab-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
if(r.mode==='navigate')e.respondWith(fetch(r).then(a=>{if(a.ok){const c=a.clone();e.waitUntil(caches.open(V).then(k=>k.put('index.html',c)))}return a}).catch(()=>caches.match('index.html')));
else e.respondWith(caches.match(r).then(a=>a||fetch(r)))});
