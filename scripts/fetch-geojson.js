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
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Failed to fetch ${url}: ${res.status}`);
  }
  const body = await res.text();
  const targetPath = path.join(outputDir, `${prefix}_${year}.geojson`);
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
