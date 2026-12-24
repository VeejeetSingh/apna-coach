/* Lets the site open without internet. A fresh copy always wins; the saved copy is used only when the network fails or is very slow. */
const NAME = 'apna-2';
const CORE = ['./', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png'];

/* "reload" and "no-cache" keep the browser's own 10-minute copy from hiding a new version */
self.addEventListener('install', e => e.waitUntil(
  caches.open(NAME).then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())
));

/* other sites on the same address keep their own caches */
self.addEventListener('activate', e => e.waitUntil(
  caches.keys()
    .then(all => Promise.all(all.filter(k => k.startsWith('apna-') && k !== NAME).map(k => caches.delete(k))))
    .then(() => self.clients.claim())
));

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(NAME);
    const page = e.request.mode === 'navigate', key = page ? './' : e.request;
    const fresh = fetch(page ? e.request.url : e.request, { cache: 'no-cache' })
      .then(r => { if (r.ok) cache.put(key, r.clone()); return r; });
    const saved = await cache.match(key);
    if (!saved) return fresh;
    fresh.catch(() => {});
    const slow = new Promise(r => setTimeout(() => r(saved), 4000));
    return Promise.race([fresh.catch(() => saved), slow]);
  })());
});
