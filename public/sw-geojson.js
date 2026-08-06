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

  // Interceptar rutas /geojson/{TYPE}/{YEAR}.geojson
  if (url.pathname.startsWith('/Emergencias-Salvamento-Maritimo/geojson/') || url.pathname.startsWith('/geojson/')) {
    // Normalizar la ruta para extraer type y year incluso cuando el site está en un subpath
    // Ejemplos de pathname:
    // - /Emergencias-Salvamento-Maritimo/geojson/EMERGENCIAS/2026.geojson
    // - /geojson/EMERGENCIAS/2026.geojson
    const parts = url.pathname.split('/').filter(Boolean);
    let idx = parts.indexOf('geojson');
    if (idx === -1) {
      // no es la ruta que esperamos
      return;
    }

    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);

      try {
        const type = parts[idx + 1] || 'EMERGENCIAS';
        const filename = parts[idx + 2] || '';
        const yearMatch = filename.match(/(\d{4})/);
        const year = yearMatch ? yearMatch[1] : filename;

        const folder = type === 'RESCATES' ? 'Rescates' : 'Emergencias';
        const upstream = `https://datos.salvamentomaritimo.es/files/${folder}/${type}_${year}.geojson?_=${Date.now()}`;

        // Network-first
        const networkResponse = await fetch(upstream, { method: 'GET', cache: 'no-store', mode: 'cors' });

        if (networkResponse && networkResponse.ok) {
          const cloned = networkResponse.clone();
          // Guardamos en cache bajo la ruta local (/geojson/...)
          // Construir una Request local con la misma pathname relativa al scope
          const localPath = '/' + parts.slice(idx).join('/');
          const localReq = new Request(localPath);
          await cache.put(localReq, cloned.clone());
          return networkResponse;
        }

        const cached = await cache.match(new Request('/' + parts.slice(idx).join('/')));
        if (cached) return cached;

        return networkResponse;
      } catch (err) {
        const cached = await cache.match(new Request('/' + parts.slice(idx).join('/')));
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
