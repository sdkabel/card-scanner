/* Card Scanner offline support.
   App files: network first (so updates arrive), saved copy when there is no connection.
   Libraries and fonts from the CDN: saved copy first. Card data and images always come from the network. */
const V = 'cs-v1';
const CDN = ['cdn.jsdelivr.net', 'fonts.googleapis.com', 'fonts.gstatic.com'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(V).then(c => c.addAll(['./', 'manifest.webmanifest', 'icon-192.png'])).catch(() => {})); });
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k !== V) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin === location.origin) {
    e.respondWith((async () => {
      const c = await caches.open(V);
      try {
        const res = await Promise.race([fetch(r), new Promise((_, rej) => setTimeout(() => rej(new Error('slow')), 6000))]);
        if (res.ok) c.put(r, res.clone());
        return res;
      } catch {
        return (await c.match(r, {ignoreSearch:true})) || (await c.match('./')) || Response.error();
      }
    })());
  } else if (CDN.includes(u.hostname)) {
    e.respondWith((async () => {
      const c = await caches.open(V);
      const hit = await c.match(r.url);
      if (hit) return hit;
      const res = await fetch(r.url, {mode:'cors', credentials:'omit'});
      if (res.ok) c.put(r.url, res.clone());
      return res;
    })());
  }
});
