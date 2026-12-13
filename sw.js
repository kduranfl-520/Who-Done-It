const CACHE='who-done-it-v100';
const FILES=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(FILES.map(f=>fetch(new Request(f,{cache:'reload'})).then(r=>{if(r&&r.ok&&!r.redirected)return c.put(f,r);}).catch(()=>{})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  e.respondWith(caches.open(CACHE).then(ch=>{
    const net=fetch(e.request,{cache:'no-store'}).then(r=>{if(r&&r.ok&&!r.redirected&&r.type==='basic')ch.put(e.request,r.clone());return r;});
    const to=new Promise((_,rej)=>setTimeout(()=>rej(new Error('slow')),4000));
    return Promise.race([net,to]).catch(()=>ch.match(e.request,{ignoreSearch:true}).then(m=>m||ch.match('index.html')||net.catch(()=>Response.error())));
  }).catch(()=>fetch(e.request)));});
