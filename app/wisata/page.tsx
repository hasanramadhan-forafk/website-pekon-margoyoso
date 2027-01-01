import type { Metadata } from "next";
import { Spotlight } from "@/components/ui";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Wisata Mata Air Sumber Agung",
  description: "Mata Air Sumber Agung, destinasi wisata utama Pekon Margoyoso, Kecamatan Sumberejo, Kabupaten Tanggamus: lokasi, jam buka, tiket, dan fasilitas.",
  alternates: { canonical: "/wisata" },
};

const attraction = {
  "@context": "https://schema.org",
  "@type": "TouristAttraction",
  name: "Mata Air Sumber Agung",
  description: "Destinasi utama Pekon Margoyoso untuk menikmati kesegaran air dan suasana alam bersama keluarga.",
  url: `${siteUrl}/wisata`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Pekon Margoyoso, Kecamatan Sumberejo",
    addressRegion: "Kabupaten Tanggamus, Lampung",
    addressCountry: "ID",
  },
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(attraction) }} />
      <Spotlight />
    </>
  );
}
