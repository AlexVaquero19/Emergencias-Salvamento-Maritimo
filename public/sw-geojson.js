// public/sw-geojson.js
const CACHE_NAME = 'geojson-cache-v1';

self.addEventListener('install', (event) => {
  // Forzar activación inmediata
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  // Eliminar caches antiguos si cambias el nombre CACHE_NAME en el futuro
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map(k => (k !== CACHE_NAME) ? caches.delete(k) : Promise.resolve()));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = new URL(req.url);

  // Interceptar rutas /geojson/{TYPE}_{YEAR}.geojson
  if (url.pathname.startsWith('/Emergencias-Salvamento-Maritimo/geojson/') || url.pathname.startsWith('/geojson/')) {
    const parts = url.pathname.split('/').filter(Boolean);
    const filename = parts[parts.length - 1] || '';
    const match = filename.match(/^(EMERGENCIAS|RESCATES)_(\d{4})\.geojson$/);
    if (!match) {
      return;
    }

    const type = match[1];
    const year = match[2];

    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      try {
        const folder = type === 'RESCATES' ? 'Rescates' : 'Emergencias';
        const upstream = `https://datos.salvamentomaritimo.es/files/${folder}/${type}_${year}.geojson?_=${Date.now()}`;

        const networkResponse = await fetch(upstream, { method: 'GET', cache: 'no-store', mode: 'cors' });
        if (networkResponse && networkResponse.ok) {
          const cloned = networkResponse.clone();
          const localReq = new Request(url.pathname);
          await cache.put(localReq, cloned.clone());
          return networkResponse;
        }

        const cached = await cache.match(new Request(url.pathname));
        if (cached) return cached;
        return networkResponse;
      } catch (_) {
        const cached = await cache.match(new Request(url.pathname));
        if (cached) return cached;
        return new Response(JSON.stringify({ error: 'GeoJSON no disponible' }), {
          status: 504,
          headers: { 'Content-Type': 'application/json' },
        });
      }
    })());
    return;
  }

  // No interferir con otras requests
});
