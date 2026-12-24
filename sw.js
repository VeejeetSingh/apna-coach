/* Lets the site open without internet. A fresh copy always wins; the saved copy is used only when the network fails or is very slow. */
const NAME = 'apna-1';
const CORE = ['./', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'packs/list.json'];

self.addEventListener('install', e => e.waitUntil(
  caches.open(NAME).then(c => c.addAll(CORE)).then(() => self.skipWaiting())
));

self.addEventListener('activate', e => e.waitUntil(
  caches.keys()
    .then(all => Promise.all(all.filter(k => k !== NAME).map(k => caches.delete(k))))
    .then(() => self.clients.claim())
));

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(NAME);
    const key = e.request.mode === 'navigate' ? './' : e.request;
    const fresh = fetch(e.request, e.request.mode === 'navigate' ? {} : { cache: 'no-cache' })
      .then(r => { if (r.ok) cache.put(key, r.clone()); return r; });
    const saved = await cache.match(key);
    if (!saved) return fresh;
    fresh.catch(() => {});
    const slow = new Promise(r => setTimeout(() => r(saved), 4000));
    return Promise.race([fresh.catch(() => saved), slow]);
  })());
});
