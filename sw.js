// Minimal service worker so Chrome treats loozy as an installable app.
const C='loozy-v5',FILES=['./','./index.html'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(u.origin!==location.origin&&e.request.mode!=='navigate')return;
  // network first, never cache icons or the manifest
  const fresh=/\.(png|svg|webmanifest)$/.test(u.pathname);e.respondWith(fetch(e.request,fresh?{cache:'no-store'}:undefined).catch(()=>fresh?Response.error():caches.match(e.request,{ignoreSearch:true})))});
