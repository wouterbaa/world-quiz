/* Offline support: keeps a copy of every file of the quiz on the device. Raise VERSION when files change. */
const VERSION = 'wcq-1';
const FILES = ['./', 'index.html', 'countries.json', 'world.json', 'land.json', 'manifest.webmanifest',
  'lib/d3.min.js', 'lib/topojson-client.min.js',
  'fonts/big-shoulders-display-latin-800-normal.woff2', 'fonts/big-shoulders-display-latin-ext-800-normal.woff2',
  'fonts/atkinson-hyperlegible-latin-400-normal.woff2', 'fonts/atkinson-hyperlegible-latin-ext-400-normal.woff2',
  'fonts/atkinson-hyperlegible-latin-700-normal.woff2', 'fonts/atkinson-hyperlegible-latin-ext-700-normal.woff2',
  'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(hit => hit || fetch(e.request)));
});
