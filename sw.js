// Offline shell for Ayla's World. Bump VERSION on every release.
const VERSION = 'ayla-v4.0.0';
const MEDIA = 'ayla-media-cache';   // fonts + video pictures (kept across versions)
const PACK = 'ayla-offline-pack';   // filled by "Make the app work offline" in the parent zone (kept)
const SHELL = [
  './', './index.html', './manifest.webmanifest', './css/styles.css',
  './js/app.js', './js/data.js', './js/store.js', './js/voice.js', './js/player.js', './js/media.js',
  './js/dictation.js', './js/dictation-data.js', './js/scenes.js', './js/extras.js', './js/stories-data.js',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => ![VERSION, MEDIA, PACK].includes(k)).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  // app files: network first (fresh when online), cache when offline
  if (url.origin === location.origin) {
    e.respondWith(fetch(e.request).then((r) => {
      const copy = r.clone();
      caches.open(VERSION).then((c) => c.put(e.request, copy));
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || caches.match('./index.html'))));
    return;
  }
  // fonts + video thumbnails: cache first so they show offline
  if (/fonts\.(googleapis|gstatic)\.com|i\.ytimg\.com/.test(url.host)) {
    e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request).then((r) => {
      const copy = r.clone();
      caches.open(MEDIA).then((c) => c.put(e.request, copy));
      return r;
    })));
  }
});
