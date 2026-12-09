// Retire the v0.4 service worker without touching localStorage or other caches.
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const key of await caches.keys()) if(key.startsWith('fincalc-v04-')) await caches.delete(key);
  await self.registration.unregister();
  for(const client of await self.clients.matchAll({type:'window',includeUncontrolled:false})) {
    try { await client.navigate(client.url); } catch {}
  }
})()));
