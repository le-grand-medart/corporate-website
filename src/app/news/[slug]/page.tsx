import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeroSlideshow from "@/components/PageHeroSlideshow";
import { getAllImages, imageAt, siteNews } from "@/data/site";

export function generateStaticParams() {
  return siteNews.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = siteNews.find((n) => n.slug === slug);
  if (!article) return { title: "Article Not Found" };
  return {
    title: `${article.title} | LE GRAND MEDART`,
    description: article.excerpt,
  };
}

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = siteNews.find((n) => n.slug === slug);
  if (!article) notFound();

  const index = siteNews.findIndex((n) => n.slug === slug);
  const pool = getAllImages();
  const photo = imageAt(pool, index + 26);

  return (
    <>
      <Navbar />

      <section className="page-hero">
        <PageHeroSlideshow extraImage={photo} />
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/news">News</Link>
            <span>/</span>
            <span>{article.title}</span>
          </div>
          <span className="eyebrow">{article.date}</span>
          <h1>{article.title}</h1>
          <p className="lede" style={{ marginTop: 12 }}>{article.excerpt}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="legal-body">
            <div className="card" style={{ borderTopColor: "#7C3AED" }}>
              <span className="card__num">{article.date} · Official Announcement</span>
              <h2 className="h2" style={{ fontSize: "1.4rem", marginTop: 8 }}>{article.title}</h2>
              <p className="lede" style={{ marginTop: 14 }}>{article.body}</p>
            </div>
            <div style={{ marginTop: 8 }}>
              <Link href="/news" className="btn-vivid btn-vivid--purple">← Back to all news</Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}