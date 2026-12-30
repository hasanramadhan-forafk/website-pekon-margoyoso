# Website Pekon Margoyoso

Situs profil resmi Pekon Margoyoso, Kecamatan Sumberejo, Kabupaten Tanggamus, Lampung. Dibangun dengan Next.js 15, React 19, dan Tailwind CSS 4.

## Menjalankan website

Syarat: Node.js 18.18 atau lebih baru, dan npm.

```bash
npm install
npm run dev
```

Buka http://localhost:3000 di browser.

| Halaman | URL |
|---|---|
| Beranda | `/` |
| Profil | `/profil` |
| Wisata | `/wisata` |
| Berita | `/berita` |

Untuk mode produksi:

```bash
npm run build
npm start
```

Opsional: set `NEXT_PUBLIC_SITE_URL` ke domain situs agar link bagikan WhatsApp di halaman berita benar. Default-nya `http://localhost:3000`.

## Struktur folder

| Folder/file | Isi |
|---|---|
| `app/` | Halaman dan layout Next.js |
| `components/` | Komponen tampilan (profil, kartu berita, sorotan wisata) |
| `lib/` | Data dan teks situs (`site.ts`, `news.ts`) |
| `public/` | Gambar statis yang diakses lewat `/nama-file` |

## Cara mengubah isi website

Semua isi masih hardcode di file proyek (belum ada CMS/Sanity). Edit file, simpan, dan dev server akan reload otomatis.

| Yang diubah | File |
|---|---|
| Alamat, email, telepon, menu navigasi, link peta | `lib/site.ts` (`address`, `contact`, `nav`, `mapUrl`) |
| Statistik profil: luas wilayah, penduduk, dusun, potensi utama | `lib/site.ts` (`stats`) |
| Info wisata: lokasi, jam buka, tiket, fasilitas | `lib/site.ts` (`wisataInfo`) |
| Judul, slug, tanggal, penulis, ringkasan, isi, dan gambar berita | `lib/news.ts` (`seeds`) |
| Teks hero beranda dan judul bagian beranda | `app/page.tsx` |
| Judul dan paragraf profil | `components/profile.tsx` |
| Deskripsi wisata dan label foto wisata | `components/ui.tsx` (`Spotlight`) |
| Judul tab browser dan deskripsi situs | `app/layout.tsx` (`metadata`) |

### Menambah berita

Tambahkan satu baris di array `seeds` pada `lib/news.ts`:

```ts
["slug-url-berita", "Judul Berita", "Ringkasan singkat berita."],
```

- Elemen pertama jadi URL `/berita/slug-url-berita`.
- Tanggal dan isi dibuat otomatis dari template di file yang sama.
- Untuk isi khusus, ubah objek hasil `seeds.map(...)` atau ganti fungsi `getArticles`/`getArticle` (komentar di file menandai tempat integrasi Sanity).

### Mengganti gambar

| Gambar | Cara |
|---|---|
| Foto hero beranda | Taruh file `hero.jpg` di `public/` |
| Gambar berita | Isi `mainImage.asset.url` di `lib/news.ts` dengan URL gambar; kosongkan untuk placeholder |
| Foto wisata | Masih placeholder abu-abu di `components/ui.tsx` |

## Data contoh

Nilai seperti `000 ha`, `0.000 jiwa`, `(contoh)`, `email@contoh.desa.id`, dan `08xx-xxxx-xxxx` adalah placeholder. Ganti dengan data asli Pekon Margoyoso sebelum situs dipublikasikan.

## Deploy gratis ke Cloudflare Workers

Situs ini adalah static export (`output: "export"` di `next.config.ts`) dan sudah punya `wrangler.jsonc` yang menyajikan folder `out/` sebagai static assets Worker.

1. Push kode ke repo GitHub.
2. Buka dashboard Cloudflare → **Workers & Pages** → **Create application** → **Connect to Git**, lalu pilih repo.
3. Isi pengaturan:
   - Project name: `margoyoso` (samakan dengan `"name"` di `wrangler.jsonc`)
   - Build command: `npm run build`
   - Deploy command: `npx wrangler deploy`
   - Preview builds: matikan
4. Jika diminta API token, klik **Create new token** (beri nama bebas, misal `workers-build`), lalu **Deploy**.
5. Setelah deploy selesai, situs tersedia di `https://margoyoso.<subdomain-akun>.workers.dev`. Buka URL itu, lalu di **Settings → Variables and Secrets** tambah `NEXT_PUBLIC_SITE_URL` berisi URL tersebut, dan redeploy agar link bagikan WhatsApp benar.

Setiap push ke `main` akan otomatis di-build ulang. Karena situs statis, perubahan isi baru tampil setelah rebuild.
