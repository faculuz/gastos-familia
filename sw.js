// Service worker: guarda la app para que abra sin conexión. Los datos van por Supabase (no se cachean aquí).
const V = 'gastos-v32';
const LIB = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.119.2/dist/umd/supabase.js';
const SHELL = ['./', './index.html', './app.html', './app.js', './config.js', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png', './icons/apple-180.png', './icons/icon.svg', './marca/simbolo-negativo.svg', './icons/favicon-64.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(SHELL).then(() => c.add(new Request(LIB, {mode: 'cors'})).catch(() => {}))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (e.request.url === LIB) { e.respondWith(caches.match(LIB).then(h => h || fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(V).then(x => x.put(LIB, c)); } return r; }))); return; }
  if (u.origin !== location.origin) return;
  if (/portada-3d|capturas/.test(u.pathname)) return; // solo de la portada: no ocupan lugar en el teléfono
  if (e.request.mode === 'navigate') {
    // Solo la app y la portada se guardan (la portada, sin conexión, lleva a la app a quien ya la usa).
    const pag = /\/app(\.html)?$/.test(u.pathname) ? './app.html' : /\/(index\.html)?$/.test(u.pathname) ? './index.html' : null;
    if (!pag) return;
    e.respondWith(fetch(e.request, {cache: 'no-cache'}).then(r => { if (r.ok) { const c = r.clone(); caches.open(V).then(x => x.put(pag, c)); } return r; })
      .catch(() => caches.match(pag)));
    return;
  }
  // Red primero para el código (así llegan las actualizaciones), copia guardada si no hay conexión.
  e.respondWith(fetch(e.request, {cache: 'no-cache'}).then(r => { if (r.ok) { const c = r.clone(); caches.open(V).then(x => x.put(e.request, c)); } return r; })
    .catch(() => caches.match(e.request)));
});
