import type { PortableTextBlock } from "@portabletext/types";

export interface Article {
  _id: string;
  title: string;
  slug: { current: string };
  publishedAt: string;
  author: { name: string };
  mainImage: { asset: { url: string }; alt: string };
  excerpt: string;
  body: PortableTextBlock[];
}

const block = (key: string, text: string, style = "normal", list?: "bullet"): PortableTextBlock => ({
  _type: "block",
  _key: key,
  style,
  markDefs: [],
  children: [{ _type: "span", _key: `${key}s`, text, marks: [] }],
  ...(list && { listItem: list, level: 1 }),
});

const seeds = [
  ["gotong-royong-mata-air", "Gotong Royong Membersihkan Mata Air Sumber Agung", "Warga bersama aparatur pekon membersihkan kawasan mata air dan jalur masuk."],
  ["musyawarah-rencana-pembangunan", "Musyawarah Rencana Pembangunan Pekon", "Perwakilan dusun menyampaikan usulan prioritas pembangunan tahun depan."],
  ["posyandu-balita-lansia", "Posyandu Balita dan Lansia Berjalan Rutin", "Kader kesehatan melayani penimbangan dan pemeriksaan dasar bagi warga."],
  ["pelatihan-umkm-digital", "Pelatihan Pemasaran Digital untuk UMKM", "Pelaku usaha rumahan belajar memotret produk dan berjualan secara daring."],
  ["perbaikan-jalan-dusun", "Perbaikan Jalan Penghubung Antar Dusun", "Pekerjaan jalan dilakukan untuk memperlancar angkutan hasil kebun."],
  ["festival-budaya-pekon", "Festival Budaya Pekon Disambut Antusias", "Kesenian daerah dan bazar warga meramaikan lapangan pekon."],
  ["penyuluhan-pertanian", "Penyuluhan Pertanian bagi Kelompok Tani", "Petani berdiskusi tentang pemupukan berimbang dan pengendalian hama."],
  ["kerja-bakti-drainase", "Kerja Bakti Drainase Menjelang Musim Hujan", "Saluran air dibersihkan untuk mengurangi genangan di permukiman."],
];

export const articles: Article[] = seeds.map(([slug, title, excerpt], i) => ({
  _id: `post-${i + 1}`,
  title,
  slug: { current: slug },
  publishedAt: `2026-12-${String(24 - i * 3).padStart(2, "0")}T08:00:00+07:00`,
  author: { name: "Admin Pekon" },
  mainImage: { asset: { url: "" }, alt: title },
  excerpt,
  body: [
    block("a", `${excerpt} Artikel ini merupakan data contoh sebelum terhubung ke Sanity.`),
    block("b", "Jalannya Kegiatan", "h2"),
    block("c", "Kegiatan dipusatkan di lingkungan pekon dan terbuka bagi warga."),
    block("d", "Kebersamaan warga menjadi modal utama pembangunan pekon.", "blockquote"),
    block("e", "Koordinasi antar dusun", "normal", "bullet"),
    block("f", "Tindak lanjut oleh aparatur pekon", "normal", "bullet"),
  ],
}));

// Ganti isi dua fungsi ini dengan client.fetch (GROQ) saat Sanity siap
export const getArticles = async () => articles;
export const getArticle = async (slug: string) => articles.find((a) => a.slug.current === slug);

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("id-ID", { dateStyle: "long", timeZone: "Asia/Jakarta" }).format(new Date(iso));
