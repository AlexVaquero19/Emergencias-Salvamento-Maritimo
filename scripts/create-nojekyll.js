import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '../dist');
const filePath = path.join(distDir, '.nojekyll');

async function main() {
  await fs.writeFile(filePath, '', 'utf8');
  console.log(`Created ${filePath}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
