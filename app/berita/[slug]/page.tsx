import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PortableText } from "@portabletext/react";
import { NewsGrid, Photo } from "@/components/ui";
import { formatDate, getArticle, getArticles } from "@/lib/news";
import { siteUrl } from "@/lib/site";

export const generateStaticParams = async () => (await getArticles()).map((a) => ({ slug: a.slug.current }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const article = await getArticle((await params).slug);
  if (!article) return {};
  const url = `${siteUrl}/berita/${article.slug.current}`;
  const image = article.mainImage.asset.url;
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      url,
      publishedTime: article.publishedAt,
      authors: [article.author.name],
      images: image ? [{ url: image, alt: article.mainImage.alt }] : undefined,
    },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const article = await getArticle((await params).slug);
  if (!article) notFound();
  const others = (await getArticles()).filter((a) => a._id !== article._id).slice(0, 3);
  const url = `${siteUrl}/berita/${article.slug.current}`;
  const share = `https://wa.me/?text=${encodeURIComponent(`${article.title} ${url}`)}`;
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Beranda", item: `${siteUrl}/` },
      { "@type": "ListItem", position: 2, name: "Berita", item: `${siteUrl}/berita` },
      { "@type": "ListItem", position: 3, name: article.title, item: url },
    ],
  };
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAt,
    author: [{ "@type": "Person", name: article.author.name }],
    publisher: { "@type": "GovernmentOrganization", name: "Pemerintah Pekon Margoyoso" },
    image: article.mainImage.asset.url ? [article.mainImage.asset.url] : undefined,
    mainEntityOfPage: url,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <article className="mx-auto max-w-3xl px-5 py-12">
        <nav aria-label="Breadcrumb" className="text-sm">
          <Link href="/">Beranda</Link> / <Link href="/berita">Berita</Link> / <span aria-current="page">{article.title}</span>
        </nav>
        <h1 className="mt-6 text-3xl leading-tight md:text-5xl">{article.title}</h1>
        <div className="my-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-sm">
            <span aria-hidden className="grid size-10 place-items-center rounded-full bg-primary font-bold text-white">{article.author.name[0]}</span>
            <div><p className="font-semibold text-ink">{article.author.name}</p><time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time></div>
          </div>
          <a href={share} target="_blank" rel="noopener noreferrer" className="btn bg-primary text-white">Bagikan ke WhatsApp</a>
        </div>
        <Photo label={article.mainImage.alt} src={article.mainImage.asset.url} />
        <div className="prose-id mt-10"><PortableText value={article.body} /></div>
      </article>
      <section className="wrap py-16">
        <h2 className="mb-8 text-2xl">Berita Terbaru Lainnya</h2>
        <NewsGrid items={others} />
      </section>
    </>
  );
}
