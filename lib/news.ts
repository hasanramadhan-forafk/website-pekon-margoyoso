import { createClient } from "@sanity/client";
import type { PortableTextBlock } from "@portabletext/types";
import { cache } from "react";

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

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";
const client = projectId
  ? createClient({ projectId, dataset, apiVersion: "2025-01-01", useCdn: true })
  : null;

type SanityArticle = Omit<Article, "author" | "mainImage" | "body"> & {
  author: { name?: string } | null;
  mainImage: { asset?: { url?: string } | null; alt?: string } | null;
  body: PortableTextBlock[] | null;
};

const query = `*[_type == "post"] | order(publishedAt desc) {
  _id, title, slug, publishedAt, author->{name},
  mainImage{asset->{url}, alt}, excerpt, body
}`;

// Tanpa NEXT_PUBLIC_SANITY_PROJECT_ID, situs memakai berita contoh di atas.
export const getArticles = cache(async (): Promise<Article[]> => {
  if (!client) return articles;
  const docs = await client.fetch<SanityArticle[]>(query);
  return docs.map((d) => ({
    ...d,
    author: { name: d.author?.name ?? "Admin Pekon" },
    mainImage: {
      asset: { url: d.mainImage?.asset?.url ?? "" },
      alt: d.mainImage?.alt ?? d.title,
    },
    body: d.body ?? [],
  }));
});

export const getArticle = async (slug: string) => (await getArticles()).find((a) => a.slug.current === slug);

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("id-ID", { dateStyle: "long", timeZone: "Asia/Jakarta" }).format(new Date(iso));
