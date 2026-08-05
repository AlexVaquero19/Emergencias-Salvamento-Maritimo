import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const currentYear = new Date().getFullYear();
// 10 años: año actual y 9 anteriores
const years = Array.from({ length: 10 }, (_, index) => currentYear - index);
const outputDir = path.resolve(__dirname, '../public/geojson');

const datasets = [
  { folder: 'Emergencias', prefix: 'EMERGENCIAS' },
  { folder: 'Rescates', prefix: 'RESCATES' },
];

async function fetchFile(prefix, folder, year) {
  const url = `https://datos.salvamentomaritimo.es/files/${folder}/${prefix}_${year}.geojson`;
  const targetPath = path.join(outputDir, `${prefix}_${year}.geojson`);

  // Eliminar el fichero existente antes de descargar para asegurarnos de tener siempre la última versión
  try {
    await fs.rm(targetPath, { force: true });
    // Si había un fichero, ya ha sido eliminado; si no, force:true evita el error
  } catch (e) {
    // No fallamos si no se puede eliminar por cualquier razón; seguiremos intentando escribir
    console.warn(`Aviso: no se pudo eliminar ${targetPath} antes de descargar: ${e.message}`);
  }

  // Añadimos un query param para evitar caches intermedias y forzar descarga fresca
  const fetchUrl = `${url}?_=${Date.now()}`;
  const res = await fetch(fetchUrl, { cache: 'no-store' });
  if (!res.ok) {
    throw new Error(`Failed to fetch ${url}: ${res.status}`);
  }
  const body = await res.text();

  await fs.writeFile(targetPath, body, 'utf8');
  console.log(`Saved ${prefix}_${year} → ${targetPath}`);
}

async function main() {
  await fs.mkdir(outputDir, { recursive: true });
  for (const { folder, prefix } of datasets) {
    for (const year of years) {
      try {
        await fetchFile(prefix, folder, year);
      } catch (err) {
        // Warn but continue so a missing year for one dataset doesn't break the whole script
        console.warn(`Warning: could not fetch ${prefix}_${year}: ${err.message}`);
      }
    }
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
