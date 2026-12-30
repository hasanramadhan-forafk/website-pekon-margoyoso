import { stats } from "@/lib/site";

export function Profile() {
  return (
    <section className="wrap py-20">
      <h2 className="text-3xl">Ringkasan Profil Pekon</h2>
      <p className="mt-4 max-w-2xl leading-7">Pekon Margoyoso berada di Kecamatan Sumberejo, Kabupaten Tanggamus. Pemerintah pekon berkomitmen memberikan pelayanan yang terbuka dan membangun potensi bersama warga.</p>
      <dl className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map(([label, value, icon]) => (
          <div key={label} className="rounded-xl border border-slate-200 bg-white p-5">
            <svg viewBox="0 0 24 24" aria-hidden className="size-6 fill-none stroke-primary stroke-[1.5]"><path d={icon} /></svg>
            <dt className="mt-4 text-sm">{label}</dt>
            <dd className="text-xl font-bold text-ink">{value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-xs">Angka di atas adalah data contoh.</p>
    </section>
  );
}
