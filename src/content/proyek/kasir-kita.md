---
judul: Kasir Kita
ringkasan: 'Kasir Windows untuk toko pertanian: jual pupuk dan benih, atur stok, catat kasbon, dan lihat laba tanpa internet.'
pembuka: Aplikasi kasir Windows untuk toko pertanian yang bekerja penuh tanpa internet.
kategori: desktop
jenis: produk-sendiri
bingkai: layar
platform: Windows 10 dan 11
teknologi: ['C#', .NET 10, WPF, SQLite]
tahun: 2026
warna: '#123D24'
unggulan: true
urutan: 2
galeri:
  - { gambar: ../../assets/proyek/kasir-kita/kasir.png, judul: Kasir, alt: Halaman kasir dengan tiga barang di keranjang, sampul: true }
  - { gambar: ../../assets/proyek/kasir-kita/dashboard.png, judul: Dashboard, alt: Dashboard penjualan dengan grafik dan ringkasan }
  - { gambar: ../../assets/proyek/kasir-kita/barang.png, judul: Barang, alt: Daftar barang dengan harga dan stok }
  - { gambar: ../../assets/proyek/kasir-kita/laba.png, judul: Laba kotor, alt: Laporan laba kotor per barang }
---

## Masalah

Toko pertanian menjual pupuk subsidi dan non-subsidi, melayani kasbon, dan sering berada di daerah dengan internet yang tidak stabil.

## Solusi

Penjualan, stok, kasbon, dan shift kasir dicatat di satu PC. Datanya tersimpan terenkripsi, dan backup bisa dipulihkan di komputer baru.

## Fitur utama

- Kasir yang bisa dipakai penuh dengan keyboard dan pemindai barcode
- Cetak struk ESC/POS dan buka laci kas
- Kartu stok, barang masuk, dan barang hampir kedaluwarsa
- Kasbon pelanggan, shift kasir, dan hak akses pengguna
- Laporan laba, ekspor Excel dan PDF, serta pembaruan dari dalam aplikasi

## Di balik layar

Kode dibagi menjadi empat lapis (Clean Architecture) dan dijaga lebih dari 300 tes otomatis. Tampilannya tersedia dalam bahasa Indonesia dan Inggris.
