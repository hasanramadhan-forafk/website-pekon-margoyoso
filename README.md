# Website Pekon Margoyoso

Situs profil resmi Pekon Margoyoso, Kecamatan Sumberejo, Kabupaten Tanggamus, Lampung. Dibangun dengan Next.js 15, React 19, Tailwind CSS 4, Sanity (CMS berita), dan di-deploy gratis ke Cloudflare Pages.

- Situs produksi: https://margoyoso.pages.dev
- Sanity project: `jvuplvdz`, dataset `production`
- Studio: folder `studio/` di repo ini

## 1. Kebutuhan di PC masing-masing

Install dulu:

| Kebutuhan | Keterangan |
|---|---|
| **Node.js 22 LTS** (minimal 18.18) | https://nodejs.org |
| **npm** | Sudah termasuk saat install Node.js |
| **Git** | https://git-scm.com |
| Editor kode (opsional) | VS Code / sejenisnya |

Cek di terminal:

```bash
node -v
npm -v
git --version
```

Akun yang dibutuhkan:
- **Untuk mengedit teks/gambar situs:** cukup clone repo (tidak perlu akun khusus).
- **Untuk menulis berita di Sanity:** akun Sanity yang sudah diundang ke project (lihat bagian [Orang lain menulis berita](#6-orang-lain-menulis-berita)).
- **Untuk deploy dari nol / ganti secret:** akun GitHub dan Cloudflare pemilik repo.

## 2. Menjalankan website di PC baru

```bash
git clone https://github.com/hasanramadhan-forafk/website-pekon-margoyoso.git
cd website-pekon-margoyoso
npm install
```

Buat file `.env.local` di root proyek:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=jvuplvdz
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Jalankan:

```bash
npm run dev
```

Buka http://localhost:3000.

| Halaman | URL |
|---|---|
| Beranda | `/` |
| Profil | `/profil` |
| Wisata | `/wisata` |
| Berita | `/berita` |

Catatan:
- Tanpa `NEXT_PUBLIC_SANITY_PROJECT_ID`, berita memakai 8 data contoh dari `lib/news.ts`.
- Untuk build seperti produksi (static export ke folder `out/`): `npm run build`.
- `NEXT_PUBLIC_SITE_URL` dipakai untuk link bagikan WhatsApp; di produksi diisi `https://margoyoso.pages.dev` lewat GitHub Variables.

## 3. Menjalankan Sanity Studio (untuk mengelola berita)

Buka terminal kedua di folder proyek:

```bash
cd studio
npm install
npm run dev
```

Buka http://localhost:3333, login dengan akun Sanity, lalu:
1. Buat dokumen **Penulis** (`author`): isi nama.
2. Buat dokumen **Berita** (`post`): judul, slug, tanggal terbit, penulis, gambar utama + alt, ringkasan, isi.
3. Klik **Publish**.

Perubahan di Studio baru tampil di situs setelah situs di-build ulang. Publish di Sanity memicu webhook → GitHub Actions → deploy Cloudflare dalam ±1–2 menit.

Untuk menaruh Studio online (bisa diakses penulis lain dari mana saja):

```bash
cd studio
npm run deploy
```

Pilih hostname, misal `pekon-margoyoso` → https://pekon-margoyoso.sanity.studio.

## 4. Cara mengubah isi website

### Teks dan info statis

Edit file, simpan, dan dev server reload otomatis.

| Yang diubah | File |
|---|---|
| Alamat, email, telepon, menu navigasi, link peta | `lib/site.ts` (`address`, `contact`, `nav`, `mapUrl`) |
| Statistik profil: luas wilayah, penduduk, dusun, potensi utama | `lib/site.ts` (`stats`) |
| Info wisata: lokasi, jam buka, tiket, fasilitas | `lib/site.ts` (`wisataInfo`) |
| Teks hero beranda dan judul bagian beranda | `app/page.tsx` |
| Judul dan paragraf profil | `components/profile.tsx` |
| Deskripsi wisata dan label foto wisata | `components/ui.tsx` (`Spotlight`) |
| Judul tab browser, deskripsi, keywords, Open Graph | `app/layout.tsx` |
| Metadata tiap halaman | `app/profil/page.tsx`, `app/wisata/page.tsx`, `app/berita/page.tsx` |
| Metadata artikel + JSON-LD berita | `app/berita/[slug]/page.tsx` |
| Sitemap dan robots | `app/sitemap.ts`, `app/robots.ts` |

Data contoh yang masih perlu diganti dengan data asli: `000 ha`, `0.000 jiwa`, `0 dusun`, `(contoh)`, `email@contoh.desa.id`, `08xx-xxxx-xxxx`.

### Berita (Sanity)

Query di `lib/news.ts` mengharapkan dokumen `_type == "post"` dengan field:

```groq
_id, title, slug, publishedAt, author->{name},
mainImage{asset->{url}, alt}, excerpt, body
```

- `slug` berupa objek `{ current }`.
- `author` referensi dokumen `author` dengan field `name`.
- `mainImage` gambar Sanity; `body` Portable Text.
- Schema Studio ada di `studio/schemaTypes/post.ts` dan `author.ts`.

### Gambar

| Gambar | Cara |
|---|---|
| Foto hero beranda | Taruh file `hero.jpg` di `public/` (sekarang belum ada, jadi hero tanpa foto) |
| Gambar berita | Upload lewat field **Gambar Utama** di Sanity Studio |
| Foto wisata | Masih placeholder abu-abu di `components/ui.tsx` |

Jangan hapus file verifikasi Google `public/google7b31bdc3998c93bf.html` dan `public/_redirects`; keduanya dipakai untuk verifikasi Google Search Console.

## 5. Alur update otomatis

```
Publish di Sanity Studio
  → webhook Sanity memanggil GitHub repository_dispatch (event sanity-publish)
  → GitHub Actions build (npm run build) ambil berita terbaru dari Sanity
  → deploy static export (out/) ke Cloudflare Pages
  → https://margoyoso.pages.dev berubah dalam ±1–2 menit
```

Perubahan kode (push ke branch `main`) juga otomatis build dan deploy lewat `.github/workflows/deploy.yml`.

Kalau ingin memicu deploy manual: GitHub → tab **Actions** → **Deploy to Cloudflare Pages** → **Run workflow** (branch `main`). Atau dari PC dengan akses Cloudflare:

```bash
npm run build
npx wrangler pages deploy out --project-name=margoyoso --branch main
```

## 6. Orang lain menulis berita

1. Minta orang tersebut punya akun Sanity sendiri (gratis). Jangan bagikan akun Anda.
2. Buka https://sanity.io/manage → project Pekon Margoyoso → **Members** → **Invite member**, masukkan emailnya, pilih role **Editor** (bisa membuat, mengedit, dan publish berita).
3. Deploy Studio online (`cd studio && npm run deploy`) lalu bagikan URL `https://<hostname>.sanity.studio` ke penulis. Kalau belum di-deploy online, mereka harus menjalankan Studio lokal dari clone repo sendiri (`cd studio && npm install && npm run dev`).
4. Penulis login dengan akun masing-masing, buat **Berita**, lalu **Publish**.

## 7. Setup deploy dari nol (referensi)

Sudah terpasang di repo ini; bagian ini untuk reproduksi atau perbaikan.

### GitHub Secrets & Variables

Repo GitHub → **Settings → Secrets and variables → Actions**:

- Secret `CLOUDFLARE_API_TOKEN`: API token Cloudflare dengan izin **Account → Cloudflare Pages → Edit**.
- Secret `CLOUDFLARE_ACCOUNT_ID`: Account ID Cloudflare (`c9a095c633e78806c3f248fa668d2504`).
- Variable `SANITY_PROJECT_ID`: `jvuplvdz`
- Variable `SANITY_DATASET`: `production`
- Variable `SITE_URL`: `https://margoyoso.pages.dev`

### Cloudflare Pages

Project Pages `margoyoso`, output static export dari `next.config.ts` (`output: "export"`) ke folder `out/`. Jika project belum ada:

```bash
npx wrangler login
npx wrangler pages project create margoyoso --production-branch main
```

### Webhook Sanity ke GitHub

Di https://sanity.io/manage → project → **API** → **Webhooks**:

- URL: `https://api.github.com/repos/hasanramadhan-forafk/website-pekon-margoyoso/dispatches`
- Dataset: `production`
- Trigger: Create, Update, Delete
- Filter: `_type == "post"`
- HTTP method: `POST`
- HTTP headers:
  - `Authorization: Bearer <GitHub token>`
  - `Accept: application/vnd.github+json`
  - `Content-Type: application/json`
- Projection: `{"event_type": "sanity-publish"}`

Token GitHub tersebut: fine-grained token untuk repo `website-pekon-margoyoso` dengan permission **Contents: Read and write** (atau classic token scope `repo`). Kalau token kedaluwarsa, perbarui header `Authorization`.

## 8. SEO dan Google Search Console

Sudah terpasang:
- Title, description, keywords, canonical, Open Graph, Twitter card.
- JSON-LD `GovernmentOrganization`, `TouristAttraction`, `NewsArticle`, dan `BreadcrumbList`.
- `https://margoyoso.pages.dev/robots.txt` dan `https://margoyoso.pages.dev/sitemap.xml` (otomatis memuat berita terbaru dari Sanity).
- Verifikasi Google Search Console lewat file di `public/`.

Untuk mendaftarkan situs (atau cek status):
1. https://search.google.com/search-console → property URL prefix `https://margoyoso.pages.dev/`.
2. Verifikasi pakai file HTML yang sudah ada di `public/`.
3. Menu **Sitemaps** → submit `https://margoyoso.pages.dev/sitemap.xml`.
4. Menu **URL Inspection** → **Request Indexing** untuk halaman utama (cukup sekali; kuota harian Google terbatas).
5. Cek **Indexing → Pages** setelah beberapa hari. Indeks butuh hari–minggu dan ranking tidak dijamin.

## 9. Troubleshooting

| Masalah | Solusi |
|---|---|
| `npm install` timeout / jaringan lambat | Ulangi `npm install --prefer-offline --fetch-timeout=600000 --fetch-retries=5` |
| Port 3000/3333 sudah dipakai | Hentikan proses lain, atau `npm run dev -- -p 3001` (Next); Sanity ikut konfigurasi CLI |
| Berita kosong padahal ada di Sanity | Pastikan `.env.local` berisi `NEXT_PUBLIC_SANITY_PROJECT_ID` dan berita sudah di-**Publish** (bukan draft) |
| Berita masih data contoh | `NEXT_PUBLIC_SANITY_PROJECT_ID` belum diset / salah |
| Deploy GitHub Actions gagal | Cek secret `CLOUDFLARE_API_TOKEN`/`CLOUDFLARE_ACCOUNT_ID` dan log step yang merah |
| Publish Sanity tidak memicu deploy | Cek webhook Sanity dan token GitHub di header `Authorization` (format `Bearer <token>`) |
| Google Search Console "Quota Exceeded" | Tunggu besok; jangan klik Request Indexing berulang dalam sehari |

## Struktur folder

| Folder/file | Isi |
|---|---|
| `app/` | Halaman, layout, metadata, sitemap, robots |
| `components/` | Komponen tampilan (profil, kartu berita, sorotan wisata) |
| `lib/site.ts` | Data situs: alamat, kontak, nav, statistik, info wisata |
| `lib/news.ts` | Query Sanity + fallback data contoh berita |
| `public/` | File statis (foto hero, verifikasi Google, `_redirects`) |
| `studio/` | Sanity Studio + schema `post` dan `author` |
| `.github/workflows/deploy.yml` | Build dan deploy otomatis ke Cloudflare Pages |
| `next.config.ts` | Static export (`output: "export"`) |
| `wrangler.jsonc` | Konfigurasi Cloudflare Pages (`out/`) |
