const V='takvim-v12',SHELL=['./','index.html','config.js','firebase-shim.js','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))));self.clients.claim()});
const put=(q,r)=>{const c=r.clone();caches.open(V).then(x=>x.put(q,c));return r};
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
 if(u.origin===location.origin){e.respondWith(fetch(q).then(r=>put(q,r)).catch(()=>caches.match(q).then(m=>m||caches.match('index.html'))));return}
 if(['www.gstatic.com','fonts.gstatic.com','fonts.googleapis.com','cdnjs.cloudflare.com'].includes(u.hostname))e.respondWith(caches.match(q).then(m=>m||fetch(q).then(r=>put(q,r))));
});
