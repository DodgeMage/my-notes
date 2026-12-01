// The build replaces these two values; see vite.config.ts.
const VERSION = '4b274371c902', FILES = ["assets/index-CeLArPly.css","assets/index-CpNSzv0_.js","icon-180.png","icon-512.png","./","manifest.webmanifest"];
const NAME = 'notes-app-' + VERSION;

self.addEventListener('install', e => e.waitUntil(
  caches.open(NAME).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('notes-app-') && k !== NAME) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('message', e => { if (e.data === 'skipWaiting') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(NAME)
    .then(c => c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true }))
    .then(hit => hit || fetch(e.request)));
});
