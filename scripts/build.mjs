import { copyFile, mkdir, cp, readFile, rm, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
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

const [appSource, stylesSource, indexSource] = await Promise.all([
  readFile(resolve(outputRoot, 'app.js')),
  readFile(resolve(outputRoot, 'styles.css')),
  readFile(resolve(outputRoot, 'index.html')),
]);
const appHash = createHash('sha256').update(appSource).digest('hex').slice(0, 8);
const stylesHash = createHash('sha256').update(stylesSource).digest('hex').slice(0, 8);
const cacheBustedIndex = indexSource
  .toString('utf8')
  .replace(/href="styles\.css"/u, `href="styles.css?v=${stylesHash}"`)
  .replace(/src="app\.js"/u, `src="app.js?v=${appHash}"`);
await writeFile(resolve(outputRoot, 'index.html'), cacheBustedIndex);

console.log(`Built ${staticFiles.length} static files and assets into ${outputRoot}`);
