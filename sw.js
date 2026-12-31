// Giữ bản trang gần nhất để mở được khi mất sóng. Luôn ưu tiên bản mới trên mạng; số liệu không lưu ở đây.
const KHO='ban-do-ha-tang-1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('ban-do-ha-tang-')&&k!==KHO)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),goc=new URL(self.registration.scope);
 if(e.request.mode!=='navigate'||u.origin!==goc.origin||![goc.pathname,goc.pathname+'index.html'].includes(u.pathname))return;
 e.respondWith((async()=>{const k=await caches.open(KHO),cu=await k.match(goc.href);const mang=fetch(e.request).then(r=>{if(r.ok)e.waitUntil(k.put(goc.href,r.clone()));return r});
  if(!cu)return mang;return Promise.race([mang.catch(()=>cu),new Promise(ok=>setTimeout(()=>ok(cu),8000))])})())});
