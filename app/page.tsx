import type { Metadata } from "next";
import Link from "next/link";
import { Profile } from "@/components/profile";
import { NewsGrid, Spotlight } from "@/components/ui";
import { getArticles } from "@/lib/news";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default async function Home() {
  const latest = (await getArticles()).slice(0, 3);
  return (
    <>
      <section className="flex min-h-[70vh] items-end bg-primary bg-cover bg-center" style={{ backgroundImage: "linear-gradient(0deg, rgb(15 61 62 / .9), rgb(15 61 62 / .3)), url(/hero.jpg)" }}>
        <div className="wrap py-16 text-white">
          <h1 className="max-w-2xl text-4xl text-white md:text-6xl">Pekon Margoyoso, Sumberejo</h1>
          <p className="mt-5 max-w-xl leading-7">Selamat datang di laman resmi Pekon Margoyoso, pusat informasi pemerintahan, potensi, dan kegiatan warga.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/wisata" className="btn bg-accent text-ink">Jelajahi Mata Air Sumber Agung</Link>
            <Link href="/profil" className="btn border border-white">Profil Pekon</Link>
          </div>
        </div>
      </section>
      <Profile />
      <Spotlight />
      <section className="wrap py-20">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-3xl">Berita &amp; Kegiatan Terbaru</h2>
          <Link href="/berita" className="btn bg-primary text-white">Lihat Semua Berita</Link>
        </div>
        <NewsGrid items={latest} />
      </section>
    </>
  );
}
