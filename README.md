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

Environment variable opsional (bisa juga lewat `.env.local`):

| Variabel | Fungsi |
|---|---|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Project ID Sanity; kalau kosong, berita memakai data contoh di `lib/news.ts` |
| `NEXT_PUBLIC_SANITY_DATASET` | Dataset Sanity (default `production`) |
| `NEXT_PUBLIC_SITE_URL` | URL situs untuk link bagikan WhatsApp (default `http://localhost:3000`) |

## Struktur folder

| Folder/file | Isi |
|---|---|
| `app/` | Halaman dan layout Next.js |
| `components/` | Komponen tampilan (profil, kartu berita, sorotan wisata) |
| `lib/` | Data dan teks situs (`site.ts`, `news.ts`) |
| `public/` | Gambar statis yang diakses lewat `/nama-file` |
| `.github/workflows/deploy.yml` | Build dan deploy otomatis ke Cloudflare Pages |

## Cara mengubah isi website

Teks halaman diubah langsung di file proyek. Berita diambil dari Sanity saat `NEXT_PUBLIC_SANITY_PROJECT_ID` diset; tanpa itu berita memakai data contoh di `lib/news.ts`.

| Yang diubah | File |
|---|---|
| Alamat, email, telepon, menu navigasi, link peta | `lib/site.ts` (`address`, `contact`, `nav`, `mapUrl`) |
| Statistik profil: luas wilayah, penduduk, dusun, potensi utama | `lib/site.ts` (`stats`) |
| Info wisata: lokasi, jam buka, tiket, fasilitas | `lib/site.ts` (`wisataInfo`) |
| Teks hero beranda dan judul bagian beranda | `app/page.tsx` |
| Judul dan paragraf profil | `components/profile.tsx` |
| Deskripsi wisata dan label foto wisata | `components/ui.tsx` (`Spotlight`) |
| Judul tab browser dan deskripsi situs | `app/layout.tsx` (`metadata`) |

### Berita di Sanity

Query di `lib/news.ts` mengharapkan dokumen `_type == "post"` dengan field:

```groq
_id, title, slug, publishedAt, author->{name},
mainImage{asset->{url}, alt}, excerpt, body
```

- `slug` berupa objek `{ current }`.
- `author` berupa referensi dokumen dengan field `name`.
- `mainImage` berupa gambar Sanity; `body` berupa Portable Text.
- Kalau nama field di Sanity Studio berbeda, sesuaikan query di `lib/news.ts`.

### Mengelola berita di Sanity Studio

Studio ada di folder `studio/` (project ID `jvuplvdz`, dataset `production`).

```bash
cd studio
npm install
npm run dev
```

Buka http://localhost:3333, login dengan akun Sanity, buat **Penulis** lalu **Berita**, klik **Publish**. Setelah `SANITY_PROJECT_ID` diisi di GitHub Variables (dan secret Cloudflare lengkap), publish juga memicu rebuild situs lewat webhook Sanity ke GitHub Actions.

Untuk menaruh Studio online: di folder `studio/` jalankan `npm run deploy`, pilih hostname (gratis di `<hostname>.sanity.studio`).

### Orang lain menulis berita

1. Minta orang tersebut punya akun Sanity sendiri (gratis), jangan bagikan akun Anda.
2. Di https://sanity.io/manage → pilih project → **Members** → **Invite member**, masukkan emailnya, pilih role **Editor** (bisa membuat, mengedit, dan publish berita).
3. Agar bisa menulis dari mana saja, deploy Studio online dari folder `studio/`: `npm run deploy`, lalu pilih hostname (misal `pekon-margoyoso` → `https://pekon-margoyoso.sanity.studio`). Bagikan URL itu ke penulis.
4. Penulis login dengan akun Sanity masing-masing di URL Studio, buat **Berita**, lalu **Publish**.

### Mengganti gambar

| Gambar | Cara |
|---|---|
| Foto hero beranda | Taruh file `hero.jpg` di `public/` |
| Gambar berita | Dari field `mainImage` di Sanity; jika kosong tampil placeholder |
| Foto wisata | Masih placeholder abu-abu di `components/ui.tsx` |

## SEO dan Google Search Console

Metadata SEO sudah terpasang: title, description, keywords, canonical, Open Graph, JSON-LD (`GovernmentOrganization` dan `NewsArticle`), `robots.txt`, dan `sitemap.xml` yang memuat semua halaman dan berita.

Setelah deploy, daftarkan situs ke Google agar muncul di pencarian:

1. Buka https://search.google.com/search-console → **Add property** → pilih **URL prefix** → isi `https://margoyoso.pages.dev/`.
2. Verifikasi dengan mengunduh file HTML verifikasi Google, taruh di folder `public/`, lalu push ke GitHub (atau pakai meta tag verifikasi di `app/layout.tsx`).
3. Di Search Console → **Sitemaps** → kirim `sitemap.xml`.
4. Pakai **URL Inspection** → **Request Indexing** untuk halaman utama dan halaman berita.

Indeks Google butuh beberapa hari sampai minggu dan posisi ranking tidak dijamin.

## Data contoh

Nilai seperti `000 ha`, `0.000 jiwa`, `(contoh)`, `email@contoh.desa.id`, dan `08xx-xxxx-xxxx` adalah placeholder. Ganti dengan data asli Pekon Margoyoso sebelum situs dipublikasikan.

## Deploy gratis ke Cloudflare Pages

Situs ini adalah static export (`output: "export"` di `next.config.ts`) dengan `wrangler.jsonc` untuk Cloudflare Pages. URL produksi: https://margoyoso.pages.dev

Deploy otomatis berjalan lewat GitHub Actions (`.github/workflows/deploy.yml`) saat push ke `main`, saat Sanity memanggil `repository_dispatch` (`sanity-publish`), atau manual lewat tab Actions.

### Sekali saja: isi secret & variable GitHub

Di repo GitHub → **Settings → Secrets and variables → Actions**:

- Secret `CLOUDFLARE_API_TOKEN`: API token Cloudflare dengan izin **Account → Cloudflare Pages → Edit**.
- Secret `CLOUDFLARE_ACCOUNT_ID`: Account ID Cloudflare (`c9a095c633e78806c3f248fa668d2504`).
- Variable `SANITY_PROJECT_ID`: project ID Sanity.
- Variable `SANITY_DATASET`: dataset Sanity (default `production`).
- Variable `SITE_URL`: `https://margoyoso.pages.dev` (opsional).

### Webhook Sanity ke GitHub

Di Sanity Manage → project → API → Webhooks, buat webhook:

- URL: `https://api.github.com/repos/hasanramadhan-forafk/website-pekon-margoyoso/dispatches`
- Dataset: sesuai `SANITY_DATASET`
- Trigger: Create, Update, Delete
- Filter: `_type == "post"`
- Metode: POST
- HTTP headers:
  - `Authorization: Bearer <GitHub token>`
  - `Accept: application/vnd.github+json`
  - `Content-Type: application/json`
- Projection: `{"event_type": "sanity-publish"}`

Token GitHub yang dipakai di header harus punya izin menulis repo (fine-grained: Contents Read and write, atau classic: scope `repo`). Setelah publish berita di Sanity, GitHub Actions build ulang dan deploy dalam sekitar 1–2 menit.

### Deploy manual (tanpa GitHub Actions)

```bash
npm run build
npx wrangler pages deploy out --project-name=margoyoso --branch main
```

Login pertama kali: `npx wrangler login`.

Karena situs statis, perubahan tampil setelah build dan deploy selesai.
