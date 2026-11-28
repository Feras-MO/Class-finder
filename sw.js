const CACHE="classes-v2";
const FILES=["./","index.html","data.json","manifest.json","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)))});
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
// network first; the saved copy is used when offline or when the site answers with an error
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
  const saved=()=>caches.match(e.request,{ignoreSearch:true});
  e.respondWith(fetch(e.request,{cache:"no-cache"}).then(r=>{
    if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));return r}
    return saved().then(s=>s||r);
  }).catch(saved));
});
