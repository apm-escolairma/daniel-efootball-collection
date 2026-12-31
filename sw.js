const CACHE='dec-visual-fix-20261231-sevilla-order';

self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));

self.addEventListener('activate',e=>e.waitUntil(
  caches.keys()
    .then(keys=>Promise.all(keys.filter(k=>
      k === 'dec-planilha-2' ||
      k === 'dec-epic-season-1' ||
      k === 'dec-playstyle-filters-3' ||
      k.startsWith('daniel-efootball-shell-') ||
      (k.startsWith('dec-visual-fix-') && k!==CACHE)
    ).map(k=>caches.delete(k))))
    .then(()=>self.clients.claim())
));

self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET') return;

  const url=new URL(e.request.url);
  const sameOrigin=url.origin===self.location.origin;
  const isImage=e.request.destination==='image';

  if(!sameOrigin && !isImage) return;

  e.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    const cached=await cache.match(e.request);
    if(cached) return cached;

    const response=await fetch(e.request);
    if(response.ok || response.type==='opaque'){
      await cache.put(e.request,response.clone());
    }
    return response;
  })().catch(async()=>{
    const cached=await caches.match(e.request);
    if(cached) return cached;
    return Response.error();
  }));
});
