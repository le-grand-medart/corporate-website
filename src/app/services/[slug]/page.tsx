import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PhotoGallery from "@/components/PhotoGallery";
import { divisions, getAllImages, imageAt, siteServices } from "@/data/site";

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
  const pool = getAllImages();
  const serviceIndex = siteServices.findIndex((s) => s.slug === slug);
  const photo = imageAt(pool, serviceIndex + 4);

  return (
    <>
      <Navbar />

      <section
        className="page-hero"
        style={{
          background: photo
            ? `linear-gradient(135deg, rgba(43,0,9,0.92) 0%, ${service.color}e6 58%, rgba(16,42,84,0.92) 100%), url(${photo}) center/cover no-repeat`
            : `linear-gradient(135deg, #2b0009 0%, ${service.color} 58%, #102a54 100%)`,
        }}
      >
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/services">Services</Link>
            <span>/</span>
            <span>{service.title}</span>
          </div>
          <span className="eyebrow">Service · {division?.name || "LE GRAND MEDART"}</span>
          <h1>{service.title}</h1>
          <p className="lede" style={{ marginTop: 12 }}>{service.desc}</p>
        </div>
      </section>

      <section className="section section--white">
        <div className="container split">
          <div>
            <span className="eyebrow eyebrow--vivid">Service Overview</span>
            <h2 className="h2" style={{ marginTop: 10 }}>What this service involves.</h2>
            <p className="lede" style={{ marginTop: 14 }}>{service.desc}</p>

            <ul className="list-check" style={{ marginTop: 16 }}>
              <li><span><strong>Purpose:</strong> Practical, ethical and high-quality delivery that responds to real client and partner needs.</span></li>
              <li><span><strong>Scope:</strong> Scoped to the client’s requirements under a clear service agreement.</span></li>
              <li><span><strong>Beneficiaries:</strong> Organisations, institutions, businesses and individuals seeking specialist support in this area.</span></li>
              <li><span><strong>Delivery approach:</strong> Initial enquiry, scoping, formal engagement, delivery and reporting.</span></li>
            </ul>

            <div style={{ marginTop: 20, display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link href="/services" className="btn-vivid btn-vivid--purple">← All services</Link>
              {division && (
                <Link href={`/divisions/${division.slug}`} className="btn-vivid btn-vivid--blue">
                  View responsible division →
                </Link>
              )}
            </div>
          </div>

          <div className="card" style={{ borderTopColor: service.color }}>
            <span className="card__num">Responsible Division</span>
            <h3 className="card__title">
              {division ? division.name : "LE GRAND MEDART"}
            </h3>
            {division && (
              <>
                <p className="card__text">{division.summary}</p>
                <p className="card__text" style={{ marginTop: 10 }}>
                  <strong>Lead:</strong> {division.lead}
                </p>
                <p className="card__text" style={{ marginTop: 10 }}>
                  <strong>Enquiries:</strong> {division.enquiryEmail}
                </p>
                <div style={{ marginTop: 16 }}>
                  <Link href={`/divisions/${division.slug}`} className="btn-vivid btn-vivid--green">
                    Open division page →
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {division && division.gallery.length > 0 && (
        <section className="section section--vivid-gradient">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow eyebrow--vivid">Related Gallery</span>
              <h2 className="h2 h2--white">{division.name} in action</h2>
            </div>
            <PhotoGallery items={division.gallery.slice(0, 8)} accent="#F5B700" />
          </div>
        </section>
      )}

      <section className="section section--color-band">
        <div className="container" style={{ textAlign: "center", maxWidth: 760, marginInline: "auto" }}>
          <span className="eyebrow eyebrow--vivid" style={{ justifyContent: "center" }}>
            Enquire About This Service
          </span>
          <h2 className="h2" style={{ marginTop: 10 }}>
            Request more information or a consultation.
          </h2>
          <div style={{ marginTop: 22, display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/contact" className="hero-btn hero-btn--gold">Contact Us</Link>
            <Link href="/partners" className="hero-btn hero-btn--green">Partnerships</Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}