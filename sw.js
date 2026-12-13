// Offline cache: serve the saved copy, refresh it in the background.
const V='stargazer-v1',FILES=["./", "index.html", "style.css", "manifest.json", "icon-192.png", "icon-512.png", "data.js", "state.js", "astro.js", "render.js", "sensors.js", "app.js"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES))));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.open(V).then(async c=>{
    const hit=await c.match(e.request),net=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r}).catch(()=>hit);
    e.waitUntil(net);return hit||net;
  }));
});
