// src/app/legal/[slug]/page.tsx

import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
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
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>{page.title}</span>
          </div>
          <span className="eyebrow">Legal, Privacy &amp; Corporate Compliance</span>
          <h1>{page.title}</h1>
          <p className="lede" style={{ marginTop: 12 }}>
            {page.summary}
          </p>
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

            {page.slug === "sitemap" && (
              <div className="legal-section">
                <h2>Quick Links</h2>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 10,
                    marginTop: 10,
                  }}
                >
                  <Link href="/" className="btn btn--outline">
                    Home
                  </Link>
                  <Link href="/about" className="btn btn--outline">
                    About Us
                  </Link>
                  <Link href="/divisions" className="btn btn--outline">
                    Our Divisions
                  </Link>
                  <Link href="/services" className="btn btn--outline">
                    Services
                  </Link>
                  <Link href="/projects" className="btn btn--outline">
                    Projects
                  </Link>
                  <Link href="/leadership" className="btn btn--outline">
                    Leadership
                  </Link>
                  <Link href="/testimonials" className="btn btn--outline">
                    Testimonials
                  </Link>
                  <Link href="/partners" className="btn btn--outline">
                    Partners
                  </Link>
                  <Link href="/news" className="btn btn--outline">
                    News
                  </Link>
                  <Link href="/careers" className="btn btn--outline">
                    Careers
                  </Link>
                  <Link href="/resources" className="btn btn--outline">
                    Resources
                  </Link>
                  <Link href="/contact" className="btn btn--outline">
                    Contact Us
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}