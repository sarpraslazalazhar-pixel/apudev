# Panduan Build & Deploy (cPanel & Cloudflare Workers)

Portal APUDEV dibangun dengan **Vite + React** (multi-page: `index.html` dan `panduan.html`) dengan `base: './'`, sehingga hasil build berupa file statis murni dan bisa langsung dipasang di **cPanel** (`public_html` maupun subfolder tanpa `.htaccess`) maupun **Cloudflare Workers Static Assets**.

## Pengembangan lokal

```bash
npm install
npm run dev
```

## Build untuk produksi

```bash
npm run build
```

Perintah di atas menjalankan:
1. `vite build` (membuat bundle client ke `dist/`)
2. `node scripts/prerender.mjs` (membangun bundle SSR terisolasi sementara, mengisi HTML homepage ke `dist/index.html` agar konten langsung tampil tanpa JavaScript, lalu menghapus folder sementara `.ssr/`)

Untuk pratinjau hasil build di lokal:

```bash
npm run preview
```

## Deploy ke cPanel

1. Buka **File Manager** di cPanel atau sambungkan via FTP.
2. Masuk ke `public_html/` (atau subfolder tujuan, misalnya `public_html/panduan/`).
3. Upload seluruh **isi** di dalam folder `dist/`:
   - `index.html`
   - `panduan.html`
   - folder `assets/`
4. **Jangan** meng-upload `node_modules/`, `src/`, `wrangler.jsonc`, atau `_arsip-statis/`.

## Deploy ke Cloudflare Workers

Konfigurasi sudah tersedia di `wrangler.jsonc` (`build.command: "npm run build"`, `assets.directory: "./dist"`). Di Cloudflare Workers Builds, cukup gunakan deploy command default:

```bash
npx wrangler deploy
```
