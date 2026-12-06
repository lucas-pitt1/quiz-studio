// Cache public application code only. Private quizzes and saved study history stay in browser storage.
const NAME='quiz-studio-public-shell-v3';
const ASSETS=['./','./index.html','./studio-v3.css','./mythology.js','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(NAME).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(Promise.all([caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('quiz-studio-public-shell-')&&k!==NAME).map(k=>caches.delete(k)))),self.clients.claim()])));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;
 if(e.request.mode==='navigate'){e.respondWith(fetch(e.request,{cache:'no-store'}).then(r=>{if(r.ok)caches.open(NAME).then(c=>c.put('./index.html',r.clone()));return r}).catch(()=>caches.match('./index.html')));return}
 e.respondWith(fetch(e.request).then(r=>{if(r.ok)caches.open(NAME).then(c=>c.put(e.request,r.clone()));return r}).catch(()=>caches.match(e.request)));
});
