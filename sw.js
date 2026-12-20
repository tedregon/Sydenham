const CACHE_NAME = 'sydenham-departures-v12';
// Resolve against sw.js URL so this works at repo root OR GitHub Pages project paths (/Sydenham/).
const base = new URL('.', self.location).href;
const urlsToCache = [
  base,
  new URL('index.html', self.location).href,
  new URL('manifest.json', self.location).href,
  new URL('icon-192.png', self.location).href,
  new URL('icon-512.png', self.location).href,
  new URL('axis-p1.svg', self.location).href,
  new URL('axis-p2.svg', self.location).href,
  new URL('axis-up.svg', self.location).href,
  new URL('axis-down.svg', self.location).href,
  new URL('overground.svg', self.location).href,
  new URL('southern.svg', self.location).href
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

// caches.match() searches every cache, so stale versions must be removed
// or returning visitors keep getting the old page.
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(names => Promise.all(
      names
        .filter(name => name.startsWith('sydenham-departures-') && name !== CACHE_NAME)
        .map(name => caches.delete(name))
    ))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
  );
});
