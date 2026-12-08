import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const rootDir = dirname(fileURLToPath(import.meta.url));

export default defineConfig(({ isSsrBuild }) => ({
  base: './',
  plugins: [react()],
  build: {
    cssMinify: false,
    ...(isSsrBuild
      ? {}
      : {
          rollupOptions: {
            input: {
              main: resolve(rootDir, 'index.html'),
              panduan: resolve(rootDir, 'panduan.html'),
            },
          },
        }),
  },
}));
