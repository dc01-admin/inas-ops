// WYLD Ops Lite: the app opens from the phone, with or without signal. New versions load in the background.
const C='wyld-lite-261228-6548',SHELL=['./','index.html','manifest.json','m.woff2','../icon-192.png','../icon-512.png','../apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('wyld-lite-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data==='go')self.skipWaiting()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;e.respondWith(caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true}).then(h=>h||(e.request.mode==='navigate'?c.match('index.html'):null)||fetch(e.request))))});
