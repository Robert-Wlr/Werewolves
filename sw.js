// Macht die App offline nutzbar. Online wird immer zuerst die neueste Fassung geladen.
const CACHE = 'werwoelfe-v1';
const FILES = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "icons/icon.svg",
  "icons/icon-192.png",
  "fonts/fonts.css",
  "fonts/alegreya-sans-latin-ext-400-normal.woff2",
  "fonts/alegreya-sans-latin-400-normal.woff2",
  "fonts/alegreya-sans-latin-ext-500-normal.woff2",
  "fonts/alegreya-sans-latin-500-normal.woff2",
  "fonts/alegreya-sans-latin-ext-700-normal.woff2",
  "fonts/alegreya-sans-latin-700-normal.woff2",
  "fonts/alegreya-sans-latin-ext-800-normal.woff2",
  "fonts/alegreya-sans-latin-800-normal.woff2",
  "fonts/grenze-gotisch-latin-ext-600-normal.woff2",
  "fonts/grenze-gotisch-latin-600-normal.woff2"
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('werwoelfe-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request)
      .then(r => {
        if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy))); }
        return r;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || Response.error()))
  );
});
