// Mở ngay bản trang đã lưu trong máy, tải bản mới ngầm; có bản mới thì báo trang để người dùng bấm mở. Số liệu không lưu ở đây.
const KHO='ban-do-ha-tang-1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('ban-do-ha-tang-')&&k!==KHO)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),goc=new URL(self.registration.scope);
 if(e.request.mode!=='navigate'||u.origin!==goc.origin||![goc.pathname,goc.pathname+'index.html'].includes(u.pathname))return;
 const k=caches.open(KHO),cu=k.then(c=>c.match(goc.href));
 const mang=(async()=>{const r=await fetch(goc.href,{cache:'no-cache'});if(!r.ok)return r;const c=await k,o=await cu,m=r.clone(),t=await r.clone().text(),khac=o&&await o.clone().text()!==t;await c.put(goc.href,m);if(khac){await new Promise(x=>setTimeout(x,3000));for(const w of await self.clients.matchAll({type:'window'}))w.postMessage('ban-moi')}return r})();
 e.waitUntil(mang.catch(()=>{}));e.respondWith((async()=>{const o=await cu;return o?o.clone():mang})())});
