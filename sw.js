importScripts('fichiers.js');
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FICHIERS.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) {
    e.respondWith(caches.open('polices').then(async (c) => { const r = await c.match(e.request); if (r) return r; const n = await fetch(e.request); if (n.ok) c.put(e.request, n.clone()); return n; }));
    return;
  }
  // "maj" : le bouton de mise à jour veut la version en ligne
  if (u.origin !== location.origin || u.searchParams.has('maj')) return;
  e.respondWith(caches.open(CACHE).then(async (c) => (await c.match(e.request.mode === 'navigate' ? 'index.html' : e.request)) || fetch(e.request)));
});
