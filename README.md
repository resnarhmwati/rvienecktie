# RVie Recrafted — Astro

Landing page berbahasa Indonesia yang ringan dan dioptimalkan untuk SEO untuk brand dasi **Y2K, Goth, Cybersigilism & Streetwear** reworked **RVie Recrafted**.

## Menjalankan secara lokal
```bash
npm install
npm run dev
```

## Mengganti tautan Shopee & TikTok Shop / Tokopedia
Edit file `src/config/site.ts` pada bagian `links.shopee` dan `links.tiktokShop` dengan URL toko resmi kamu. Perubahan otomatis berlaku di homepage (`/`) maupun halaman `/belanja/`.

## Mengganti foto produk
Simpan foto WebP teroptimasi di `public/images/` lalu sesuaikan data produk pada `src/config/site.ts`.

## Optimasi Performa & SEO
- HTML terkompresi dan CSS di-inline otomatis (`inlineStylesheets: "always"`) tanpa request CSS tambahan.
- Google Fonts dimuat secara asynchronous (tidak memblokir render awal).
- Logo menggunakan `logo.webp` teroptimasi (menghemat ~82% ukuran dibanding PNG asli).
- Gambar produk memakai format WebP, dimensi eksplisit, `loading="lazy"`, dan `decoding="async"`.
- Dilengkapi meta tags, Open Graph, Twitter Card, serta JSON-LD structured data (`Brand`, `WebSite`, `ItemList`/`Product`, dan `FAQPage`).
- Setelah domain final tersedia, aktifkan `site: "https://domain-kamu.com"` di `astro.config.mjs` agar canonical URL & `og:url` otomatis aktif.

## Build
```bash
npm run build
npm run preview
```
