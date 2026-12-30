"use client";
import { useState } from "react";
import { NewsGrid } from "@/components/ui";
import type { Article } from "@/lib/news";

export default function NewsList({ articles }: { articles: Article[] }) {
  const [query, setQuery] = useState("");
  const [count, setCount] = useState(6);
  const q = query.trim().toLowerCase();
  const found = articles.filter((a) => `${a.title} ${a.excerpt}`.toLowerCase().includes(q));

  return (
    <section className="wrap py-16">
      <h1 className="text-center text-3xl md:text-4xl">Berita &amp; Kegiatan Pekon Margoyoso</h1>
      <input type="search" value={query} onChange={(e) => { setQuery(e.target.value); setCount(6); }} placeholder="Cari berita" aria-label="Cari berita" className="mx-auto my-10 block w-full max-w-lg rounded-xl border border-slate-300 bg-white px-4 py-3 text-ink" />
      {found.length ? <NewsGrid items={found.slice(0, count)} /> : <p role="status" className="py-16 text-center">Tidak ada berita yang cocok. Coba kata kunci lain.</p>}
      {count < found.length && (
        <button onClick={() => setCount(count + 3)} className="btn mx-auto mt-10 block bg-primary text-white">Muat Lebih Banyak</button>
      )}
    </section>
  );
}
