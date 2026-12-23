const CACHE='rabanads-offline-20261224-5';
const assets=['index.html','inventory.js','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png','rabanads-eatery-logo.png','rabanads-eatery-logo.gif','inventory-import-template.xlsx'];
const urls=assets.map(name=>new URL(name,self.registration.scope).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  await cache.addAll(urls.map(url=>new Request(url,{cache:'reload'})));
  await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  await Promise.all((await caches.keys()).filter(k=>k!==CACHE&&/^rabanads-(offline-|cross-device-)/.test(k)).map(k=>caches.delete(k)));
  await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET')return;
  const url=new URL(event.request.url);
  url.search='';url.hash='';
  const key=url.href===self.registration.scope?urls[0]:url.href;
  if(!urls.includes(key))return;
  event.respondWith(caches.open(CACHE).then(async cache=>(await cache.match(key))||fetch(event.request)));
});
self.addEventListener('message',event=>{
  if(event.data==='check'&&event.ports[0])event.waitUntil((async()=>{
    const cache=await caches.open(CACHE);
    event.ports[0].postMessage((await Promise.all(urls.map(u=>cache.match(u)))).every(Boolean));
  })());
});
