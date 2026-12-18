/* cache para abrir sem internet; a versão muda a cada publicação */
const C='uai-e98b7aef83',APP='uai-app',F=['./','index.html','app.enc','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!==APP).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.origin!==location.origin)return;
  /* app.html = o painel já aberto pela página inicial (fica só neste aparelho, nunca vem da internet) */
  if(u.pathname.endsWith('/app.html')){e.respondWith(caches.open(APP).then(c=>c.match(new URL('app.html',self.registration.scope).href)).then(r=>r||Response.redirect(self.registration.scope,302)));return}
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))});
