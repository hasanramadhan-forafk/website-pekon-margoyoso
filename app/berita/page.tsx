import type { Metadata } from "next";
import { getArticles } from "@/lib/news";
import NewsList from "./NewsList";

export const metadata: Metadata = {
  title: "Berita & Kegiatan",
  description: "Berita dan kegiatan terbaru Pemerintah Pekon Margoyoso, Kecamatan Sumberejo, Kabupaten Tanggamus.",
  alternates: { canonical: "/berita" },
};

export default async function Page() {
  return <NewsList articles={await getArticles()} />;
}
