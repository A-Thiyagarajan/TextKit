import { copyFile, mkdir, cp, rm } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outputRoot = resolve(projectRoot, 'dist');
const staticFiles = [
  'index.html',
  'styles.css',
  'app.js',
  'tools.js',
  'routes.js',
  'storage.js',
  'zip.js',
  '404.html',
  'favicon.svg',
  'robots.txt',
  'sitemap.xml',
];

await rm(outputRoot, { recursive: true, force: true });
await mkdir(outputRoot, { recursive: true });
for (const relativePath of staticFiles) {
  await copyFile(resolve(projectRoot, relativePath), resolve(outputRoot, relativePath));
}
await cp(resolve(projectRoot, 'assets'), resolve(outputRoot, 'assets'), { recursive: true });
console.log(`Built ${staticFiles.length} static files and assets into ${outputRoot}`);
