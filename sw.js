const CACHE='who-done-it-v75';
const FILES=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(FILES.map(f=>fetch(new Request(f,{cache:'reload'})).then(r=>c.put(f,r))))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  e.respondWith(caches.open(CACHE).then(ch=>ch.match(e.request,{ignoreSearch:true}).then(m=>{
    const net=fetch(e.request,{cache:'no-store'}).then(r=>{if(r&&r.ok)ch.put(e.request,r.clone());return r;}).catch(()=>null);
    if(m){e.waitUntil(net);return m;}
    return net.then(r=>r||ch.match('index.html'));
  })));});
