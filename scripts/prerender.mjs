import { readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'vite';
import react from '@vitejs/plugin-react';

const scriptDir = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(scriptDir, '..');
const ssrDir = resolve(rootDir, '.ssr');

await build({
  root: rootDir,
  configFile: false,
  logLevel: 'silent',
  plugins: [react()],
  build: {
    ssr: resolve(rootDir, 'src/entry-server.jsx'),
    outDir: ssrDir,
    emptyOutDir: true,
    rollupOptions: {
      output: {
        entryFileNames: 'entry-server.js',
      },
    },
  },
});

const entryUrl = pathToFileURL(resolve(ssrDir, 'entry-server.js')).href;
const { render } = await import(entryUrl);

const htmlPath = resolve(rootDir, 'dist/index.html');
const template = await readFile(htmlPath, 'utf8');

if (!template.includes('<!--app-html-->')) {
  throw new Error('Marker <!--app-html--> tidak ditemukan di dist/index.html');
}

const rendered = template.replace('<!--app-html-->', render());
await writeFile(htmlPath, rendered, 'utf8');
await rm(ssrDir, { recursive: true, force: true });
console.log('Prerender selesai: dist/index.html');
