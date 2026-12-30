import type { Metadata } from "next";
import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";
import { address, contact, nav } from "@/lib/site";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });

export const metadata: Metadata = { title: "Pekon Margoyoso", description: `Profil resmi Pekon Margoyoso, ${address}` };

const links = nav.map(([label, href]) => <Link key={href} href={href} className="hover:underline">{label}</Link>);

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={jakarta.variable}>
      <body>
        <header className="sticky top-0 z-10 border-b border-slate-200 bg-white">
          <div className="wrap flex flex-wrap items-center justify-between gap-3 py-3">
            <Link href="/" className="flex items-center gap-2 font-bold text-ink">
              <span className="grid size-9 place-items-center rounded-lg bg-primary text-sm text-white">PM</span>
              Pekon Margoyoso
            </Link>
            <nav className="order-3 flex w-full gap-6 text-sm font-medium text-ink md:order-none md:w-auto">{links}</nav>
            <a href="#kontak" className="btn border border-primary py-2 text-primary">Hubungi Kami</a>
          </div>
        </header>
        <main>{children}</main>
        <footer id="kontak" className="bg-primary py-14 text-sm text-slate-200">
          <div className="wrap grid gap-8 md:grid-cols-[2fr_1fr_1fr]">
            <div><p className="text-lg font-bold text-white">Pekon Margoyoso</p><p className="mt-2">{address}</p></div>
            <nav className="flex flex-col gap-2">{links}</nav>
            <div className="space-y-2"><p>{contact.email}</p><p>{contact.phone}</p></div>
          </div>
          <p className="wrap mt-10">© {new Date().getFullYear()} Pemerintah Pekon Margoyoso</p>
        </footer>
      </body>
    </html>
  );
}
