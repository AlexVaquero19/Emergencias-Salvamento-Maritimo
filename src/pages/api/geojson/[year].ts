import type { APIRoute } from 'astro';

export const prerender = false;

const allowedYears = new Set(Array.from({ length: 10 }, (_, index) => String(2026 - index)));

export const GET: APIRoute = async ({ params }) => {
  const year = params.year;
  if (!year || !allowedYears.has(year)) {
    return new Response(JSON.stringify({ error: 'Año no válido' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const endpoint = `https://datos.salvamentomaritimo.es/files/Emergencias/EMERGENCIAS_${year}.geojson`;
  const response = await fetch(endpoint);

  if (!response.ok) {
    return new Response(JSON.stringify({ error: 'Error al obtener datos externos', status: response.status }), {
      status: response.status,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const body = await response.text();
  return new Response(body, {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
    },
  });
};
