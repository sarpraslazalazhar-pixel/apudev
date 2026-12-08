import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const entryUrl = pathToFileURL(resolve(import.meta.dirname, '../.ssr/entry-server.js')).href;
const { render } = await import(entryUrl);

const htmlPath = resolve(import.meta.dirname, '../dist/index.html');
const template = await readFile(htmlPath, 'utf8');

if (!template.includes('<!--app-html-->')) {
  throw new Error('Marker <!--app-html--> tidak ditemukan di dist/index.html');
}

const rendered = template.replace('<!--app-html-->', render());
await writeFile(htmlPath, rendered, 'utf8');
console.log('Prerender selesai: dist/index.html');
