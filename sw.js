// Immer zuerst die neueste Version aus dem Netz, offline die zuletzt geladene.
const CACHE = 'tagewerk-app', FILES = ['./', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    try {
      const r = await fetch(e.request, { cache: 'no-cache', signal: AbortSignal.timeout(4000) });
      if (r.ok) await c.put(e.request, r.clone());
      return r;
    } catch { return (await c.match(e.request, { ignoreSearch: true })) || (await c.match('./')) || Response.error(); }
  })());
});
