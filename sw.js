/* G-SHOT · funciona sin conexión. Cambia la versión al subir cambios. */
const V = 'gshot-v3.9.0';
const Q = '?v=3.9.0';
const FILES = ['./', 'index.html', 'css/app.css' + Q, 'js/decks-fiesta.js' + Q, 'js/decks-picante.js' + Q, 'js/decks-juegos.js' + Q, 'js/decks-eventos.js' + Q, 'js/decks-estilos.js' + Q, 'js/decks-nuevos.js' + Q, 'js/decks-mas.js' + Q,
  'js/sound.js' + Q, 'js/core.js' + Q, 'js/ui.js' + Q, 'js/art.js' + Q, 'js/modes.js' + Q, 'js/noche.js' + Q, 'js/games.js' + Q, 'js/oca.js' + Q, 'js/nuevos.js' + Q, 'js/trivial.js' + Q, 'js/conoces.js' + Q, 'js/pareja2.js' + Q, 'js/sala.js' + Q, 'js/vendor/peerjs.min.js', 'js/vendor/qrcode.js', 'js/help.js' + Q, 'js/home.js' + Q, 'js/3d.js' + Q,
  'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png', 'icons/favicon-32.png',
  'fonts/unbounded-latin-700-normal.woff2', 'fonts/unbounded-latin-800-normal.woff2', 'fonts/figtree-latin-500-normal.woff2', 'fonts/figtree-latin-600-normal.woff2',
  'fonts/figtree-latin-700-normal.woff2', 'fonts/figtree-latin-800-normal.woff2', 'fonts/figtree-latin-900-normal.woff2'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(V).then(c => c.addAll(FILES))); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  /* la página siempre se pide fresca (sin la caché del navegador) para que las versiones nuevas lleguen al momento */
  const req = e.request.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('index.html') ? fetch(e.request.url, { cache: 'no-cache', credentials: 'same-origin' }) : fetch(e.request);
  e.respondWith(req.then(r => { const copy = r.clone(); if (r.ok) caches.open(V).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request).then(m => m || caches.match(e.request, { ignoreSearch: true }))));
});
