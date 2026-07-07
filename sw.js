/* Space Apps service worker v4
   Strategy: NETWORK-FIRST for pages (联网自动拿最新版, 3s 超时回落缓存),
             CACHE-FIRST for static assets (icons, manifest). */
const VERSION = 'space-apps-v4';
const PRECACHE = [
  './', './index.html', './math-pup.html', './manifest.webmanifest',
  './icons/galaxy-180.png', './icons/galaxy-192.png', './icons/galaxy-512.png',
  './icons/mathpup-180.png', './icons/mathpup-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function networkFirst(req, timeoutMs) {
  return new Promise(resolve => {
    let done = false;
    const timer = setTimeout(() => {
      if (!done) { done = true; caches.match(req, {ignoreSearch: true}).then(hit => resolve(hit || fetch(req))); }
    }, timeoutMs);
    fetch(req).then(res => {
      clearTimeout(timer);
      if (done) return;                    // timeout already served cache
      done = true;
      if (res.ok) {                        // refresh the cache with the new version
        const copy = res.clone();
        caches.open(VERSION).then(c => c.put(req, copy));
      }
      resolve(res);
    }).catch(() => {
      clearTimeout(timer);
      if (!done) { done = true; caches.match(req, {ignoreSearch: true}).then(hit => resolve(hit || Response.error())); }
    });
  });
}

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const isPage = e.request.mode === 'navigate' ||
                 (e.request.destination === 'document') ||
                 /\.html($|\?)/.test(new URL(e.request.url).pathname) ||
                 new URL(e.request.url).pathname.endsWith('/');
  if (isPage) {
    e.respondWith(networkFirst(e.request, 3000));      // online → freshest; offline → cache in ≤3s
    return;
  }
  e.respondWith(                                        // assets: cache-first
    caches.match(e.request, {ignoreSearch: true}).then(hit => hit || fetch(e.request).then(res => {
      if (res.ok && new URL(e.request.url).origin === location.origin) {
        const copy = res.clone();
        caches.open(VERSION).then(c => c.put(e.request, copy));
      }
      return res;
    }))
  );
});
