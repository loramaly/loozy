// Minimal service worker so Chrome treats loozy as an installable app.
const C='loozy-v2',FILES=['./','./index.html','./icon.svg','./icon-any-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',e=>{if(e.request.mode==='navigate'||new URL(e.request.url).origin===location.origin){e.respondWith(fetch(e.request).catch(()=>caches.match(e.request,{ignoreSearch:true})))}});
