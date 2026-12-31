/* いつも新しいものを先に取りに行き、電波がないときだけ、前に開いた内容を出す */
const C='seibun-1',F=['./','ranking.json','manifest.webmanifest','icon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('seibun-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
 if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){e.respondWith(caches.match(q).then(h=>h||fetch(q).then(r=>{const c=r.clone();e.waitUntil(caches.open(C).then(k=>k.put(q,c)).catch(()=>{}));return r})));return}
 if(u.origin!==location.origin)return;
 e.respondWith(fetch(q,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(C).then(k=>k.put(q.mode==='navigate'?'./':q,c)))}return r}).catch(async()=>await caches.match(q.mode==='navigate'?'./':q,{ignoreSearch:true})||Response.error()))});
