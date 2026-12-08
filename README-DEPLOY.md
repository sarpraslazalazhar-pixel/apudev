# Panduan Build & Deploy ke cPanel

Portal APUDEV dibangun dengan **Vite + React** (multi-page: `index.html` dan `panduan.html`) dengan `base: './'`, sehingga hasil build berupa file statis murni dan bisa langsung dipasang di `public_html` maupun subfolder tanpa aturan `.htaccess`.

## Pengembangan lokal

```bash
npm install
npm run dev
```

## Build untuk produksi (cPanel)

```bash
npm run build
```

Perintah di atas menjalankan:
1. `vite build` (membuat bundle client ke `dist/`)
2. `vite build --ssr src/entry-server.jsx --outDir .ssr`
3. `node scripts/prerender.mjs` (mengisi HTML homepage ke `dist/index.html` agar konten langsung tampil meski tanpa JavaScript)

Untuk pratinjau hasil build di lokal:

```bash
npm run preview
```

## Upload ke cPanel

1. Buka **File Manager** di cPanel atau sambungkan via FTP.
2. Masuk ke `public_html/` (atau subfolder tujuan, misalnya `public_html/panduan/`).
3. Upload seluruh **isi** di dalam folder `dist/`:
   - `index.html`
   - `panduan.html`
   - folder `assets/`
4. **Jangan** meng-upload `node_modules/`, `src/`, `.ssr/`, atau `_arsip-statis/`.
