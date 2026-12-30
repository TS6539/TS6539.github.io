self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(u.origin!==location.origin||e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{
    if(r.status!==404)return r;
    const parts=u.pathname.split('/');parts[1]='journey';
    return fetch(parts.join('/')+u.search);
  }));
});
