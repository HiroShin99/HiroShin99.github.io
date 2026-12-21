import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const proyek = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/proyek' }),
  schema: ({ image }) =>
    z.object({
      judul: z.string(),
      ringkasan: z.string(), // tampil di kartu
      pembuka: z.string(), // tampil di bawah judul halaman detail dan di hasil pencarian
      kategori: z.enum(['android', 'website', 'desktop', 'game']),
      jenis: z.enum(['produk-sendiri', 'klien', 'contoh']),
      dikembangkan: z.boolean().default(false), // true: ditandai "dalam pengembangan"
      bingkai: z.enum(['hp', 'layar']).default('hp'), // hp: gambar tegak, layar: gambar mendatar
      platform: z.string(),
      teknologi: z.array(z.string()).min(1),
      tahun: z.number().int(),
      warna: z.string().regex(/^#[0-9a-f]{6}$/i), // latar gambar, pilih warna gelap
      unggulan: z.boolean().default(false), // tampil di beranda
      urutan: z.number(),
      // Gambar bertanda "sampul" tampil di kartu: paling banyak dua untuk hp, satu untuk layar
      galeri: z
        .array(z.object({ gambar: image(), alt: z.string(), judul: z.string(), sampul: z.boolean().default(false) }))
        .min(1),
    }),
});

export const collections = { proyek };
