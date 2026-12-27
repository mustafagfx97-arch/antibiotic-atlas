const PREFIX='cid-atlas-';
const CACHE=PREFIX+'v7.0.0-pages';
const SCOPE=new URL(self.registration.scope);
const shell=new URL('index.html',SCOPE).href;
const files=['index.html','manifest.webmanifest','icon.png','icon-512.png'].map(p=>new URL(p,SCOPE).href);
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(CACHE);
    await cache.addAll(files.map(url=>new Request(url,{cache:'reload'})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    await Promise.all((await caches.keys()).filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET'||!request.url.startsWith(SCOPE.href))return;
  if(new URL(request.url).pathname.startsWith(new URL('updates/',SCOPE).pathname))return;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    if(request.mode==='navigate'){
      const saved=await cache.match(shell);
      if(saved)return saved;
      return fetch(request);
    }
    return (await cache.match(request))||fetch(request);
  })());
});
