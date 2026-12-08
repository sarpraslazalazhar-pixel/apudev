import { readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const scriptDir = dirname(fileURLToPath(import.meta.url));
const entryUrl = pathToFileURL(resolve(scriptDir, '../.ssr/entry-server.js')).href;
const { render } = await import(entryUrl);

const htmlPath = resolve(scriptDir, '../dist/index.html');
const template = await readFile(htmlPath, 'utf8');

if (!template.includes('<!--app-html-->')) {
  throw new Error('Marker <!--app-html--> tidak ditemukan di dist/index.html');
}

const rendered = template.replace('<!--app-html-->', render());
await writeFile(htmlPath, rendered, 'utf8');
console.log('Prerender selesai: dist/index.html');
