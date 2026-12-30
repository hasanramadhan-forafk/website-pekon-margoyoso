import Link from "next/link";
import { formatDate, type Article } from "@/lib/news";
import { mapUrl, wisataInfo } from "@/lib/site";

export function Photo({ label, src, className = "aspect-video" }: { label: string; src?: string; className?: string }) {
  if (src) return <img src={src} alt={label} className={`w-full rounded-xl object-cover ${className}`} />;
  return (
    <div role="img" aria-label={label} className={`flex w-full items-center justify-center rounded-xl bg-slate-200 p-4 text-center text-sm text-slate-600 ${className}`}>
      Foto: {label}
    </div>
  );
}

export function NewsGrid({ items }: { items: Article[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((a) => (
        <Link key={a._id} href={`/berita/${a.slug.current}`} className="group rounded-xl border border-slate-200 bg-white p-3">
          <Photo label={a.mainImage.alt} src={a.mainImage.asset.url} />
          <div className="p-2">
            <time dateTime={a.publishedAt} className="text-xs">{formatDate(a.publishedAt)}</time>
            <h3 className="mt-1 text-lg leading-snug group-hover:underline">{a.title}</h3>
            <p className="mt-2 line-clamp-2 text-sm">{a.excerpt}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}

export function Spotlight() {
  return (
    <section className="wrap grid gap-10 py-20 lg:grid-cols-[7fr_5fr]">
      <div className="space-y-3">
        <Photo label="Mata Air Sumber Agung" className="aspect-[4/3]" />
        <div className="grid grid-cols-3 gap-3">
          {["Kolam", "Jalur masuk", "Suasana sekitar"].map((l) => <Photo key={l} label={l} className="aspect-[4/3]" />)}
        </div>
      </div>
      <div className="self-center">
        <h2 className="text-3xl">Mata Air Sumber Agung</h2>
        <p className="mt-4 leading-7">Destinasi utama Pekon Margoyoso untuk menikmati kesegaran air dan suasana alam bersama keluarga.</p>
        <dl className="mt-6 grid grid-cols-2 gap-3">
          {wisataInfo.map(([k, v]) => (
            <div key={k} className="rounded-xl bg-white p-4 ring-1 ring-slate-200">
              <dt className="text-xs">{k}</dt>
              <dd className="mt-1 text-sm font-semibold text-ink">{v}</dd>
            </div>
          ))}
        </dl>
        <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="btn mt-6 bg-primary text-white">Lihat Petunjuk Arah</a>
      </div>
    </section>
  );
}
