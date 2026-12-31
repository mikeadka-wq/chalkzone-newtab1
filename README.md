# ChalkZone New Tab Studio

Papan tulis hitam interaktif bergaya **ChalkZone** dengan efek kapur ajaib, animasi portal selamat datang, jam langsung, coretan kapur bebas, serta karakter animasi yang memegang logo sesuai ketikan (`gg`, `cv`, `yt`, `fb`, `ig`, `tt`, `wa`, dan lainnya).

Cocok dijadikan **Halaman Tab Baru Google Chrome** atau **Halaman Awal (Startup Page)** dan siap disimpan ke repositori GitHub.

## Fitur Utama

- **Animasi Portal Selamat Datang**: Lingkaran kapur biru ajaib tergambar di seluruh layar lalu membuka papan tulis secara mulus.
- **Menulis dengan Efek Kapur Ajaib**: Setiap huruf yang diketik memicu percikan debu kapur, ujung kapur bergerak mengikuti posisi ketikan, dan suara goresan kapur opsional.
- **Karakter Pemegang Logo (28 Logo Siap Pakai)**: Ketik kode singkat seperti `gg` (Google), `cv` (Chevron), `yt` (YouTube), `fb` (Facebook), `ig` (Instagram), `tt` (TikTok), `wa` (WhatsApp), `cr` (Chrome), `gm` (Gmail), `gd` (Google Drive), `gh` (GitHub), atau kata bebas apa saja.
- **Tautan Langsung ke Google**: Tombol **Cari di Google** dan tautan langsung di bawah karakter untuk membuka situs logo atau mencari kata yang diketik di Google.
- **Mode Coret Bebas**: Pilih kapur warna dan penghapus di rak kayu bawah untuk menggambar langsung di papan tulis hitam.
- **Siap untuk Google Chrome New Tab**: Dilengkapi `public/manifest.json` (Manifest V3) dan riwayat tersimpan otomatis di `localStorage`.

## Cara Memasang di Google Chrome (Tab Baru)

1. Pastikan **Node.js** sudah terpasang, lalu jalankan di folder proyek:
   ```bash
   npm install
   npm run build
   ```
   Perintah ini menghasilkan folder `dist/` yang sudah berisi `manifest.json` dan semua aset aplikasi.
2. Buka Google Chrome lalu masuk ke alamat:
   ```text
   chrome://extensions
   ```
3. Aktifkan sakelar **Mode pengembang** (*Developer mode*) di kanan atas.
4. Klik **Muat yang belum dibongkar** (*Load unpacked*).
5. Pilih folder **`dist`** di dalam repositori ini.
6. Buka tab baru (`Ctrl + T` / `Cmd + T`) — tampilan papan tulis ChalkZone langsung muncul!

## Cara Memasang via URL Web (Alternatif Tanpa Ekstensi)

Jika aplikasi ini sudah dipublikasikan (misalnya lewat **GitHub Pages**, Vercel, atau Netlify):
1. Buka **Setelan Chrome** → **Saat memulai** (*On startup*).
2. Pilih **Buka halaman tertentu atau serangkaian halaman**.
3. Masukkan URL aplikasi Anda.
