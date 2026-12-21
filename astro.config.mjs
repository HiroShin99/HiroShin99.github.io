import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { profil } from './src/data/profil.ts';

// Di GitHub Actions, alamat website diambil dari nama akun pemilik repo.
// Kalau nanti memakai domain sendiri, ganti seluruh nilai `site` dengan domain itu.
const [akun, repo] = (process.env.GITHUB_REPOSITORY ?? 'contoh/contoh.github.io').toLowerCase().split('/');
const site = `https://${akun}.github.io`;

if (process.env.GITHUB_ACTIONS) {
  if (!/^62\d{8,13}$/.test(profil.whatsapp)) {
    throw new Error('Belum bisa terbit: isi nomor WhatsApp di src/data/profil.ts, angka saja dan diawali 62.');
  }
  if (repo !== `${akun}.github.io`) {
    throw new Error(`Nama repo harus "${akun}.github.io" supaya alamat halaman benar.`);
  }
}

export default defineConfig({ site, integrations: [sitemap()] });
