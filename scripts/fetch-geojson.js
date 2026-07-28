import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const currentYear = new Date().getFullYear();
const years = Array.from({ length: 10 }, (_, index) => currentYear - index);
const outputDir = path.resolve(__dirname, '../public/geojson');

async function fetchYear(year) {
  const url = `https://datos.salvamentomaritimo.es/files/Emergencias/EMERGENCIAS_${year}.geojson`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch ${url}: ${response.status}`);
  }
  const body = await response.text();
  const targetPath = path.join(outputDir, `EMERGENCIAS_${year}.geojson`);
  await fs.writeFile(targetPath, body, 'utf8');
  console.log(`Saved ${year} → ${targetPath}`);
}

async function main() {
  await fs.mkdir(outputDir, { recursive: true });
  for (const year of years) {
    await fetchYear(year);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
