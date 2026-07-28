import fs from 'fs/promises';
import path from 'path';

const distDir = path.resolve(new URL('../dist', import.meta.url));
const filePath = path.join(distDir, '.nojekyll');

async function main() {
  await fs.writeFile(filePath, '', 'utf8');
  console.log(`Created ${filePath}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
