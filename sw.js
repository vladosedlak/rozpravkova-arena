/* Debaboble: hra bez internetu. Stránka sa vždy skúsi načítať čerstvá, z pamäte ide len bez internetu alebo pri veľmi pomalom pripojení. */
const CACHE='debaboble-v1';
const FONT_CSS='https://fonts.googleapis.com/css2?family=Fredoka:wght@400;600&display=swap';
const FILES=['./','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png'];

async function saveFonts(cache){
  const r=await fetch(FONT_CSS);if(!r.ok)return;
  const css=await r.clone().text();await cache.put(FONT_CSS,r);
  await Promise.all([...new Set(css.match(/https:\/\/fonts\.gstatic\.com[^)"']+/g)||[])].map(u=>cache.add(u)));
}
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const c=await caches.open(CACHE);await c.addAll(FILES);
  await saveFonts(c).catch(()=>{});/* bez písma hra funguje tiež */
  await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k.startsWith('debaboble-')&&k!==CACHE)await caches.delete(k);
  await self.clients.claim();
})()));

async function page(req){
  const c=await caches.open(CACHE),old=await c.match('./');
  const net=fetch(req).then(r=>{if(r.ok)c.put('./',r.clone());return r});
  if(!old)return net;
  const slow=new Promise(ok=>setTimeout(()=>ok(old),5000));
  return Promise.race([net.catch(()=>old),slow]);
}
async function cached(req){
  const c=await caches.open(CACHE),hit=await c.match(req);if(hit)return hit;
  const r=await fetch(req);if(r.ok)c.put(req,r.clone());return r;
}
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  const u=new URL(req.url),home=new URL('./',self.registration.scope);
  if(req.mode==='navigate'){if(u.pathname===home.pathname||u.pathname===home.pathname+'index.html')e.respondWith(page(req));return}
  if(u.host==='fonts.googleapis.com'||u.host==='fonts.gstatic.com'){e.respondWith(cached(req));return}
  if(u.origin===location.origin&&(u.pathname.includes('/icons/')||u.pathname.endsWith('.webmanifest')))e.respondWith(cached(req));
});
