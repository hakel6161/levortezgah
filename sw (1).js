const C='tezgah-v40',F=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.location.origin))return;
  e.respondWith((async()=>{
    const c=await caches.open(C),net=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r});net.catch(()=>{});
    try{return await Promise.race([net,new Promise((_,j)=>setTimeout(j,2500))])}
    catch(x){const m=await c.match(e.request,{ignoreSearch:true});return m||net}
  })());
});
