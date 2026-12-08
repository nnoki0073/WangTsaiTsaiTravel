const C='wtc-app-v2',F=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F).catch(()=>{})).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET')return;const u=new URL(r.url);
if(u.origin!=location.origin){
  if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(r,cp)).catch(()=>{});return res})))}
  return}
e.respondWith(new Promise(ok=>{let done=0;const fin=x=>{if(!done){done=1;ok(x)}};
  const t=setTimeout(()=>{caches.match(r).then(m=>{if(m)fin(m)})},3500);
  fetch(r).then(res=>{clearTimeout(t);const cp=res.clone();caches.open(C).then(c=>c.put(r,cp)).catch(()=>{});fin(res)}).catch(()=>{clearTimeout(t);caches.match(r).then(m=>m||caches.match('./index.html')).then(m=>fin(m||Response.error()))})}))});
