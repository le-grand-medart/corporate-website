// src/app/news/[slug]/page.tsx

import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { siteNews } from "@/data/site";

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

  return (
    <>
      <Navbar />

      <section className="page-hero">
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
          <p className="lede" style={{ marginTop: 12 }}>
            {article.excerpt}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="legal-body">
            <p className="lede">{article.body}</p>
            <div>
              <Link href="/news" className="btn btn--outline">
                ← Back to all news
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}