# SOFT SIDE INFO — Panduan Website

Website komunitas statis yang dapat di-host di GitHub Pages.

## Isi folder
- `index.html`: susunan elemen dan teks website.
- `style.css`: desain, warna, ukuran, layout, dan animasi CSS.
- `script.js`: konfigurasi tampilan, link, parallax, dan reveal.
- `config.js`: pusat pengaturan yang paling sering diedit.
- `assets/profile.jpg`: foto profil grup.
- `assets/cover.jpg`: background cover.
- `assets/favicon.png`: ikon tab browser.

## Mengganti foto profil dan cover
Unggah gambar baru ke folder `assets` dengan nama yang sama persis: `profile.jpg` atau `cover.jpg`, lalu pilih **Commit changes**. Disarankan foto profil persegi dan cover landscape. Jika gambar lama masih muncul, refresh tanpa cache.

## Mengubah nama dan teks
Buka `config.js`, ubah `groupName`, `subtitle`, dan `description`.

## Mengisi tautan
Di `config.js`, isi bagian `links`:
- `group1`: tautan undangan grup WhatsApp pertama.
- `group2`: tautan undangan grup WhatsApp kedua.
- `community`: tautan komunitas WhatsApp.
- `channel`: tautan saluran WhatsApp.
- `tiktok`: tautan profil TikTok.
- `owner`: nomor owner format internasional, tanpa +, spasi, atau strip (contoh `6281234567890`).

Tautan kosong tidak akan dibuka; kartu akan menampilkan keterangan belum diatur.

## Mengatur ukuran dan posisi
- `coverHeight`: tinggi cover dalam pixel. Naikkan untuk memperpanjang cover.
- `avatarSize`: diameter foto profil dalam pixel.
- `avatarOverlap`: jarak foto profil menimpa cover. Naikkan untuk membuat avatar lebih masuk ke area cover.

## Mengatur warna
Ubah `colors` di `config.js`. Gunakan format HEX, misalnya `#9bd7ff`.

## Mengatur animasi
Di `animations`:
- `parallaxEnabled`: true/false untuk parallax.
- `parallaxSpeed`: angka kecil lebih lembut, angka besar lebih terasa.
- `avatarFloatEnabled`: mengaktifkan floating foto profil.
- `revealEnabled`: mengaktifkan animasi muncul saat scroll.

## Memperbarui lewat GitHub
1. Buka repository.
2. Edit file atau unggah gambar baru.
3. Tekan **Commit changes**.
4. Tunggu GitHub Pages menerbitkan perubahan.
5. Buka kembali website. Bila perlu refresh tanpa cache.

## Mengaktifkan GitHub Pages
1. Buka **Settings → Pages**.
2. Pada Build and deployment, pilih **Deploy from a branch**.
3. Pilih branch `main` dan folder `/ (root)`.
4. Tekan **Save**.
5. Alamat umumnya `https://USERNAME.github.io/NAMA-REPOSITORY/`.

Website ini tidak memerlukan backend. Jangan menyimpan password, token, atau API key rahasia di repository publik.
