const CACHE = 'cid-atlas-v8.1.0-rc1-pages';
const FILES = ['./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
const indexURL = new URL('./index.html', self.registration.scope).href;
self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(FILES.map(path => new Request(new URL(path,self.registration.scope),{cache:'reload'})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    // Only remove this application's own old cache names.
    for(const key of await caches.keys()){
      if(key.startsWith('cid-atlas-') && key.endsWith('-pages') && key !== CACHE) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', e => {
  if(e.request.method !== 'GET') return;
  const requestURL = new URL(e.request.url);
  if(requestURL.origin !== self.location.origin || !requestURL.href.startsWith(self.registration.scope)) return;
  if(e.request.mode === 'navigate'){
    e.respondWith((async () => (await caches.open(CACHE)).match(indexURL).then(hit=>hit||fetch(e.request)))());
    return;
  }
  e.respondWith((async () => {
    const known=await (await caches.open(CACHE)).match(e.request);
    return known || fetch(e.request);
  })());
});
