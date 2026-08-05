export async function getStaticPaths() {
  const types = ['RESCATES', 'EMERGENCIAS'];
  const currentYear = new Date().getFullYear();
  // Generar 10 años: año actual y 9 anteriores, ordenados ascendente (ej: 2017..2026)
  const years = Array.from({ length: 10 }, (_, i) => currentYear - (9 - i));
  
  const paths = [];
  for (const type of types) {
    for (const year of years) {
      paths.push({ params: { type, year: year.toString() } });
    }
  }
  
  return paths;
}

export async function GET({ params, request }) {
  try {
    const { type, year } = params;

    if (!type || !year) {
      return new Response('Missing type or year', { status: 400 });
    }

    // Mapear el tipo a la carpeta correspondiente en el origen
    const folder = type === 'RESCATES' ? 'Rescates' : (type === 'EMERGENCIAS' ? 'Emergencias' : null);
    if (!folder) {
      return new Response('Invalid type', { status: 400 });
    }

    const upstreamUrl = `https://datos.salvamentomaritimo.es/files/${folder}/${type}_${year}.geojson?_=${Date.now()}`;

    const res = await fetch(upstreamUrl, { cache: 'no-store' });
    if (!res.ok) {
      return new Response(`Upstream fetch failed: ${res.status}`, { status: res.status });
    }

    const body = await res.text();
    return new Response(body, {
      status: 200,
      headers: {
        'content-type': 'application/geo+json; charset=utf-8',
        'cache-control': 'no-store, no-cache, must-revalidate, max-age=0',
      },
    });
  } catch (err) {
    return new Response(`Server error: ${err.message}`, { status: 500 });
  }
}
