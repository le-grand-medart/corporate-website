import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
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
  const related = siteNews.filter((n) => n.slug !== slug).slice(0, 2);

  return (
    <>
      <Navbar />

      <section
        className="page-hero"
        style={{
          background: photo
            ? `linear-gradient(135deg, rgba(43,0,9,0.92) 0%, rgba(190,24,93,0.86) 58%, rgba(16,42,84,0.92) 100%), url(${photo}) center/cover no-repeat`
            : undefined,
        }}
      >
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

      <section className="section section--white">
        <div className="container">
          <div className="legal-body">
            <div className="card" style={{ borderTopColor: "#7C3AED" }}>
              <span className="card__num">{article.date} · Official Announcement</span>
              <h2 className="h2" style={{ fontSize: "1.4rem", marginTop: 8 }}>
                {article.title}
              </h2>
              <p className="lede" style={{ marginTop: 14 }}>{article.body}</p>
            </div>

            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 8 }}>
              <Link href="/news" className="btn-vivid btn-vivid--purple">
                ← Back to all news
              </Link>
              <Link href="/contact" className="btn-vivid btn-vivid--blue">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section section--vivid-gradient-2">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow eyebrow--vivid">More Updates</span>
              <h2 className="h2 h2--white">Related News</h2>
            </div>
            <div className="news-cards">
              {related.map((r) => (
                <Link key={r.slug} href={`/news/${r.slug}`} className="news-card-vivid">
                  <div className="news-card-vivid__body">
                    <span className="news-card-vivid__date">{r.date}</span>
                    <h3>{r.title}</h3>
                    <p>{r.excerpt}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </>
  );
}