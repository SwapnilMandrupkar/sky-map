// Versioned shell; external catalogues are optional and cached only when fetched.
const V='stargazer-v7-phase1b';
const FILES=['./','index.html','style.css','manifest.json','icon-192.png','icon-512.png','data.js','state.js','astro.js','sky.js','indian.js','guidance.js','render.js','sensors.js','app.js','ui.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('stargazer-')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith((async()=>{const c=await caches.open(V);try{const r=await fetch(e.request);if(r.ok)await c.put(e.request,r.clone());return r;}catch(err){return await c.match(e.request)||Response.error();}})());
});
