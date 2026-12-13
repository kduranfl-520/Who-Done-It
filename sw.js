const CACHE='who-done-it-v91';
const FILES=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(FILES.map(f=>fetch(new Request(f,{cache:'reload'})).then(r=>{if(r&&r.ok&&!r.redirected)return c.put(f,r);}).catch(()=>{})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  e.respondWith(caches.open(CACHE).then(ch=>ch.match(e.request,{ignoreSearch:true}).then(m=>{
    const net=fetch(e.request,{cache:'no-store'}).then(r=>{if(r&&r.ok&&!r.redirected&&r.type==='basic')ch.put(e.request,r.clone());return r;}).catch(()=>null);
    if(m&&!m.redirected){e.waitUntil(net);return m;}
    return net.then(r=>r||ch.match('index.html')||Response.error());
  })).catch(()=>fetch(e.request)));});
