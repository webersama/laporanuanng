# RAVLY STORE — Template Website Top Up Game

## Isi folder
- `index.html` — struktur halaman dan form checkout.
- `style.css` — tampilan responsive.
- `app.js` — data game, paket, slider, dan integrasi WhatsApp.
- `assets/logo.webp` — logo yang kamu unggah, sudah dipasang sebagai logo awal.

## Cara menjalankan
1. Ekstrak ZIP.
2. Buka `index.html` di browser, atau unggah seluruh isi folder ke GitHub Pages/hosting.
3. Untuk mengubah nomor WhatsApp penjual, buka `app.js`, cari `nomorWhatsApp`, lalu ganti `6281234567890` dengan nomor admin milikmu (format internasional, tanpa `+`).
4. Ubah nama toko pada `namaToko` dan teks `RAVLY STORE` di `index.html` bila perlu.

## Mengganti gambar
Taruh gambar di folder `assets`, lalu sesuaikan nama file pada `index.html` dan `app.js`.
- Logo: `assets/logo.webp`
- Banner carousel: `assets/banner-1.jpg`, `banner-2.jpg`, `banner-3.jpg`
- Gambar game: `game-mobile-legends.jpg`, `game-free-fire.jpg`, `game-pubg.jpg`, `game-hok.jpg`, `game-valorant.jpg`, `game-genshin.jpg`, `game-hsr.jpg`, `game-codm.jpg`, `game-roblox.jpg`, `game-aov.jpg`, `game-efootball.jpg`, `game-other.jpg`

Jika gambar belum tersedia, banner menampilkan placeholder dan kartu game menampilkan fallback warna. Gunakan gambar yang memang kamu punya hak untuk digunakan.

## Mengubah produk dan harga
Di `app.js`, edit array `games`. Setiap game memiliki:
- `id`: kode unik.
- `name`: nama game.
- `subtitle`: keterangan singkat.
- `image`: path gambar.
- `packages`: daftar `[nama paket, harga angka]`.
- `zone`: `true` jika form memerlukan Zone ID/Server.

Harga dan paket yang ada adalah contoh awal. Periksa harga, metode top up, dan aturan masing-masing game sebelum toko dipublikasikan.

## Alur checkout
Pelanggan memilih game → memilih paket → mengisi User ID/Zone ID → menekan tombol WhatsApp. Website membuka chat admin dengan format detail pesanan. Admin mengonfirmasi ketersediaan, total, dan metode pembayaran; pelanggan mengirim bukti pembayaran di WhatsApp.

**Catatan:** template ini tidak memproses pembayaran otomatis, tidak memverifikasi bukti transfer, dan tidak mengirim notifikasi ke dashboard. Untuk pembayaran otomatis/cek status, perlu backend dan integrasi payment gateway. Jangan meminta password atau OTP akun game pelanggan.
