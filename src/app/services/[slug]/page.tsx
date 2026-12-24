// src/app/services/[slug]/page.tsx

import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { divisions, siteServices } from "@/data/site";

export function generateStaticParams() {
  return siteServices.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = siteServices.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: `${service.title} | LE GRAND MEDART`,
    description: service.desc,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = siteServices.find((s) => s.slug === slug);
  if (!service) notFound();

  const division = divisions.find((d) => d.slug === service.divisionSlug);

  return (
    <>
      <Navbar />

      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/services">Services</Link>
            <span>/</span>
            <span>{service.title}</span>
          </div>
          <span className="eyebrow">Service Area</span>
          <h1>{service.title}</h1>
          <p className="lede" style={{ marginTop: 12 }}>
            {service.desc}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">Delivered Through</span>
            <h2 className="h2" style={{ marginTop: 10 }}>
              {division ? division.name : "Le Grand MedArt Group"}
            </h2>
            <p className="lede" style={{ marginTop: 12 }}>
              {division
                ? division.summary
                : "Delivered under the group ART standard by specialist teams."}
            </p>
            {division && (
              <div style={{ marginTop: 16, display: "flex", gap: 12, flexWrap: "wrap" }}>
                <Link
                  href={`/divisions/${division.slug}`}
                  className="btn btn--gold"
                >
                  Open {division.name} page →
                </Link>
              </div>
            )}
          </div>

          <div>
            <div className="card">
              <span className="card__num">Request Consultation</span>
              <h3 className="card__title">Discuss your requirement</h3>
              <p className="card__text">
                Connect with our corporate office for scope, approvals and
                division-specific enquiries.
              </p>
              <div style={{ marginTop: 12 }}>
                <Link href="/contact" className="btn btn--outline">
                  Contact the group →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}