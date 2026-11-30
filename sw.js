const V='sg-v4';
const FILES=['./','index.html','manifest.json','icon.svg','icon-192.png','icon-512.png','apple-touch-icon.png','img/plan.webp','img/t-d1.webp','img/t-d2.webp','img/t-d3.webp','img/t-d4.webp','img/t-d5.webp','img/t-d6.webp','img/t-d7.webp','img/t-d8.webp','img/t-d9.webp','img/t-d10.webp','img/b-d1.webp','img/b-d2.webp','img/b-d3.webp','img/b-d4.webp','img/b-d5.webp','img/b-d6.webp','img/b-d7.webp','img/b-d8.webp','img/b-d9.webp','img/b-d10.webp','img/b-siege.webp'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(m=>m||caches.match('index.html'))));
});
