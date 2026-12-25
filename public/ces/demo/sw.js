/* Responsive Utility: service worker for the Heat Check navigation wrapper (/ces/demo/ and /ces/demo/fr/).
   It replaces the app's former worker at this scope, caches only the wrapper (network first), and leaves the app,
   served under /ces/demo/app/ with its own worker, untouched. */
const CACHE = 'ru-demo-shell-v1';
const SHELL = ['/ces/demo/', '/ces/demo/fr/'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith('ru-demo-shell-') && k !== CACHE).map((k) => caches.delete(k)));
    // The app's former worker cached its pages at /ces/demo/: drop those entries, keep the app's own (/ces/demo/app/).
    for (const k of keys.filter((k) => k.startsWith('heatcheck-'))) {
      const c = await caches.open(k);
      for (const req of await c.keys()) if (!new URL(req.url).pathname.startsWith('/ces/demo/app/')) await c.delete(req);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin || url.pathname.startsWith('/ces/demo/app/') || url.pathname.startsWith('/api/')) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const res = await fetch(req);
      if (res.ok) cache.put(req, res.clone());
      return res;
    } catch (err) {
      const hit = await cache.match(req, { ignoreSearch: true });
      if (hit) return hit;
      throw err;
    }
  })());
});
