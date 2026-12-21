// Data yang tampil di seluruh website. Bagian yang dibiarkan kosong ('') tidak ditampilkan.
export const profil = {
  nama: 'Doddy Irwandy Sembiring',
  panggilan: 'Doddy',
  merek: 'HiroDevs',
  slogan: 'Simple Digital Solutions for UMKM',
  peran: 'Saya membuat aplikasi Android, website, dan aplikasi desktop untuk UMKM.',

  // WAJIB sebelum terbit. Angka saja, diawali 62, contoh: '6281234567890'
  whatsapp: '6281328446189',
  // Email yang boleh dilihat umum
  email: 'irwandysembiring@gmail.com',

  // Contoh: { nama: 'LinkedIn', url: 'https://www.linkedin.com/in/...' }
  mediaSosial: [{ nama: 'GitHub', url: 'https://github.com/HiroShin99' }] as { nama: string; url: string }[],

  lokasi: 'Pekanbaru, Riau',

  // keterangan boleh dikosongkan
  pendidikan: [
    { nama: 'Sarjana Terapan Komputer (S.Tr.Kom)', keterangan: 'Teknologi Informasi' }, // bisa ditambah kampus dan tahun lulus
    { nama: 'Sertifikasi Manajemen Basis Data (Supervisor)', keterangan: '' }, // contoh: 'Penerbit, 2024'
  ],
};

/** Tautan WhatsApp dengan pesan awal, atau halaman kontak selama nomornya belum diisi. */
export const tautanWhatsApp = profil.whatsapp
  ? `https://wa.me/${profil.whatsapp}?text=${encodeURIComponent(`Halo ${profil.panggilan}, saya ingin berdiskusi soal pembuatan aplikasi.`)}`
  : '/kontak/';

// Dari CV dan teknologi yang dipakai di proyek
export const keahlian = [
  { bidang: 'Website dan backend', alat: 'PHP, Laravel, CodeIgniter, Node.js, Next.js, Astro' },
  { bidang: 'Aplikasi Android', alat: 'Flutter, Firebase, Android Studio' },
  { bidang: 'Aplikasi desktop', alat: 'C#, .NET, WPF' },
  { bidang: 'Basis data', alat: 'MySQL, PostgreSQL, SQLite, Redis' },
  { bidang: 'Analisis data', alat: 'SQL, pembersihan dan validasi data, Python' },
  { bidang: 'Game', alat: 'Unity, C#' },
  { bidang: 'Desain', alat: 'Photoshop, Canva, Premiere Pro, After Effects' },
];

export const pengalaman = [
  {
    posisi: 'Administrasi dan pengelola website',
    tempat: 'PT. Topupgim Audiensi Digital',
    waktu: '2023 sampai sekarang',
    tugas: 'Memeriksa dan memvalidasi data website, memperbarui isinya, dan menindaklanjuti data yang tidak sesuai.',
  },
];

// Proyek lama dari CV yang tidak punya halaman sendiri
export const proyekSebelumnya = [
  { tahun: 2025, nama: 'Analisis data PHK global dan pencurian kendaraan di Selandia Baru', alat: 'SQL, visualisasi data' },
  { tahun: 2024, nama: 'Backend platform manajemen proyek dan tugas', alat: 'Next.js, MySQL' },
  { tahun: 2023, nama: 'Aplikasi distribusi pupuk untuk toko pertanian', alat: 'CodeIgniter 4, PostgreSQL' },
  { tahun: 2023, nama: 'Backend aplikasi VPN', alat: 'Node.js, Express, Redis' },
  { tahun: 2023, nama: 'Pengumpul data produk e-commerce', alat: 'Node.js, Puppeteer, MySQL' },
  { tahun: 2022, nama: 'Website pencatatan keuangan sekolah', alat: 'CodeIgniter 3, PostgreSQL' },
  { tahun: 2021, nama: 'Sistem absensi dengan kode QR', alat: 'PHP, Firebase, Android' },
  { tahun: 2020, nama: 'SocialHub, platform media sosial', alat: 'Laravel, MySQL' },
];
