const C='sv-v4',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const net=fetch(e.request).then(async r=>{
    if(r.ok||r.type==='opaque'){const copy=r.clone();await (await caches.open(C)).put(e.request,copy);}
    return r;
  });
  e.waitUntil(net.catch(()=>{}));
  e.respondWith(caches.match(e.request).then(m=>m||net.catch(()=>e.request.mode==='navigate'?caches.match('index.html'):Response.error())));
});
