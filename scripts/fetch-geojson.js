import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import https from 'https';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const currentYear = new Date().getFullYear();
const years = Array.from({ length: 10 }, (_, index) => currentYear - index);
const outputDir = path.resolve(__dirname, '../public/geojson');

const datasets = [
  { folder: 'Emergencias', prefix: 'EMERGENCIAS' },
  { folder: 'Rescates', prefix: 'RESCATES' },
];

function fetchWithHttps(url) {
  return new Promise((resolve, reject) => {
    const req = https.get(url, { headers: { 'User-Agent': 'node-fetch-compat' } }, (res) => {
      const { statusCode } = res;
      if (statusCode && statusCode >= 400) {
        res.resume();
        return reject(new Error(`Request failed with status ${statusCode}`));
      }
      const chunks = [];
      res.on('data', (chunk) => chunks.push(chunk));
      res.on('end', () => {
        const body = Buffer.concat(chunks).toString('utf8');
        resolve({ status: statusCode || 200, body });
      });
    });
    req.on('error', (err) => reject(err));
    req.setTimeout(30000, () => { req.abort(); reject(new Error('Request timed out')); });
  });
}

async function fetchFile(prefix, folder, year) {
  const url = `https://datos.salvamentomaritimo.es/files/${folder}/${prefix}_${year}.geojson`;
  const targetPath = path.join(outputDir, `${prefix}_${year}.geojson`);
  try { await fs.rm(targetPath, { force: true }); } catch (e) {}
  const fetchUrl = `${url}?_=${Date.now()}`;
  const res = await fetchWithHttps(fetchUrl);
  if (!res || (res.status && res.status >= 400)) {
    throw new Error(`Failed to fetch ${url}: ${res ? res.status : 'no-response'}`);
  }
  await fs.mkdir(outputDir, { recursive: true });
  await fs.writeFile(targetPath, res.body, 'utf8');
  console.log(`Saved ${prefix}_${year} → ${targetPath}`);
}

async function main() {
  await fs.mkdir(outputDir, { recursive: true });
  for (const { folder, prefix } of datasets) {
    for (const year of years) {
      try {
        await fetchFile(prefix, folder, year);
      } catch (err) {
        console.warn(`Warning: could not fetch ${prefix}_${year}: ${err.message}`);
      }
    }
  }
}

main().catch((error) => { console.error(error); process.exit(1); });
