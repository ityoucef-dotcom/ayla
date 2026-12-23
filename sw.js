// Offline shell for Ayla's World. Bump VERSION on every release.
const VERSION = 'ayla-v5.6.1'; // keep in step with version.json and APP_VERSION in js/app.js
const MEDIA = 'ayla-media-cache';   // video pictures (kept across versions)
const PACK = 'ayla-offline-pack';   // filled by "Make the app work offline" in the parent zone (kept)
const SHELL = [
  './', './index.html', './manifest.webmanifest', './css/styles.css',
  './js/app.js', './js/data.js', './js/store.js', './js/voice.js', './js/player.js', './js/media.js',
  './js/dictation.js', './js/dictation-data.js', './js/scenes.js', './js/extras.js', './js/stories-data.js',
  './js/growth.js', './js/school.js', './js/school-data.js', './js/wotd-data.js', './js/islam-data.js', './js/gallery.js', './js/car.js', './js/fun.js', './js/fun-data.js', './js/life.js', './js/life-data.js', './js/games.js', './js/sounds.js', './audio/sfx/index.json',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png', './privacy.html',
  './fonts/fonts.css', './fonts/baloo-2-latin.woff2', './fonts/baloo-2-latin-ext.woff2', './fonts/baloo-bhaijaan-2-arabic.woff2', './fonts/baloo-bhaijaan-2-latin.woff2', './fonts/baloo-bhaijaan-2-latin-ext.woff2',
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
    // app code is always checked with the website (a quick "not changed" answer when nothing is new), so an update
    // is never hidden behind the browser's own copy; recordings and pictures may use that copy
    const code = e.request.mode === 'navigate' || /\.(html|js|css|json|webmanifest)$/.test(url.pathname);
    if (url.pathname.endsWith('/version.json')) return; // always straight from the website
    e.respondWith(fetch(code ? new Request(url.href, { cache: 'no-cache', credentials: 'same-origin' }) : e.request).then((r) => {
      if (r.ok && r.status === 200) { const copy = r.clone(); caches.open(VERSION).then((c) => c.put(e.request, copy)); }
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || caches.match('./index.html'))));
    return;
  }
  // video thumbnails: cache first so they show offline (fonts are part of the app now)
  if (url.host === 'i.ytimg.com') {
    e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request).then((r) => {
      const copy = r.clone();
      caches.open(MEDIA).then((c) => c.put(e.request, copy));
      return r;
    })));
  }
});
