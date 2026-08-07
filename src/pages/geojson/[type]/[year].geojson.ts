import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicGeojsonDir = path.resolve(__dirname, '../../../../public/geojson');

export async function getStaticPaths() {
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 10 }, (_, i) => currentYear - i);
  const types = ['EMERGENCIAS', 'RESCATES'];

  const paths = [];
  for (const type of types) {
    for (const year of years) {
      paths.push({ params: { type, year: String(year) } });
    }
  }

  return paths;
}

export async function GET({ params }) {
  const { type, year } = params;
  if (!type || !year) {
    return new Response('Missing type or year', { status: 400 });
  }

  if (!['EMERGENCIAS', 'RESCATES'].includes(type)) {
    return new Response('Invalid type', { status: 400 });
  }

  const filename = `${type}_${year}.geojson`;
  const filePath = path.join(publicGeojsonDir, filename);

  try {
    const body = await fs.readFile(filePath, 'utf8');
    return new Response(body, {
      status: 200,
      headers: {
        'Content-Type': 'application/geo+json; charset=utf-8',
        'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0',
      },
    });
  } catch (err) {
    return new Response('Not found', { status: 404 });
  }
}
