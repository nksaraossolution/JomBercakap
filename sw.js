const CACHE='jom-bercakap-1.0-10d74e54';
const CORE=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png','./maskable-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE&&x.startsWith('jom-bercakap')).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
/* page: newest first, saved copy when offline or slow. other files: saved copy first */
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 const saved=()=>caches.match(r,{ignoreSearch:true}).then(h=>h||(r.mode==='navigate'?caches.match('./index.html'):undefined));
 if(r.mode==='navigate'){const net=fetch(r,{cache:'no-cache'}).then(x=>{if(x.ok){const c=x.clone();e.waitUntil(caches.open(CACHE).then(k=>k.put('./index.html',c)))}return x});
  const slow=new Promise(z=>setTimeout(z,3500)).then(saved);
  e.respondWith(Promise.race([net,slow.then(h=>h||net)]).catch(()=>saved()).then(x=>x||Response.error()));return}
 e.respondWith(saved().then(h=>h||fetch(r)))});
