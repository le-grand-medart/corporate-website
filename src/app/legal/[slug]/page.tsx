import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeroSlideshow from "@/components/PageHeroSlideshow";
import { legalPages } from "@/data/site";

export function generateStaticParams() {
  return legalPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = legalPages.find((p) => p.slug === slug);
  if (!page) return { title: "Page Not Found" };
  return {
    title: `${page.title} | LE GRAND MEDART`,
    description: page.summary,
  };
}

export default async function LegalPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = legalPages.find((p) => p.slug === slug);
  if (!page) notFound();

  return (
    <>
      <Navbar />

      <section className="page-hero">
        <PageHeroSlideshow />
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>{page.title}</span>
          </div>
          <span className="eyebrow">Legal, Privacy &amp; Corporate Compliance</span>
          <h1>{page.title}</h1>
          <p className="lede" style={{ marginTop: 12 }}>{page.summary}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="legal-body">
            {page.sections.map((s) => (
              <div className="legal-section" key={s.heading}>
                <h2>{s.heading}</h2>
                <p className="card__text">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}