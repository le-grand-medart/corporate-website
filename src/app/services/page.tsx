import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { divisions, getAllImages, imageAt, siteServices } from "@/data/site";

export const metadata = {
  title: "Services & Solutions | LE GRAND MEDART",
  description:
    "Professional services delivered through the ten divisions of LE GRAND MEDART — healthcare, corporate wellness, professional training, language, aeromedical, finance, technology and sustainable development.",
};

export default function ServicesPage() {
  const pool = getAllImages();
  const img = (i: number) => imageAt(pool, i + 4);

  return (
    <>
      <Navbar />

      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Services &amp; Solutions</span>
          </div>
          <span className="eyebrow">What We Do</span>
          <h1>Our Services &amp; Solutions.</h1>
          <p className="lede" style={{ marginTop: 12 }}>
            Professional services delivered through our ten specialist divisions —
            built on quality, reliability, ethical delivery and measurable impact.
          </p>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <div className="service-cards">
            {siteServices.map((s, i) => {
              const photo = img(i);
              const division = divisions.find((d) => d.slug === s.divisionSlug);
              const bg = photo || division?.gallery?.[0]?.src || "";
              return (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="service-card-vivid"
                >
                  <div
                    className="service-card-vivid__bg"
                    style={
                      bg
                        ? { backgroundImage: `url(${bg})` }
                        : { background: `linear-gradient(135deg, ${s.color}, #4c1d95)` }
                    }
                  />
                  <div
                    className="service-card-vivid__overlay"
                    style={{
                      background: `linear-gradient(180deg, transparent 15%, ${s.color}ee 100%)`,
                    }}
                  />
                  <div className="service-card-vivid__content">
                    <h3>{s.title}</h3>
                    <p>{s.desc}</p>
                    <span className="service-card-vivid__cta">Read more →</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section--vivid-gradient-2">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow eyebrow--vivid">Our Commitment to Quality</span>
            <h2 className="h2 h2--white">How we deliver.</h2>
          </div>
          <div className="pillar-cards">
            {[
              { t: "Professional standards", d: "Licensed and governed delivery across all divisions." },
              { t: "Reliability", d: "Clear scopes, timelines and reporting for every engagement." },
              { t: "Customer satisfaction", d: "Listening to clients and partners and improving continuously." },
              { t: "Accountability", d: "Transparent pricing, ring-fenced funds and clear ownership." },
              { t: "Continuous improvement", d: "Learning from every project to raise the standard." },
              { t: "Ethical service delivery", d: "Integrity, confidentiality and compliance at every step." },
            ].map((item) => (
              <article key={item.t} className="pillar-card-vivid">
                <h3>{item.t}</h3>
                <p>{item.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--image-bg" style={{ backgroundImage: `url(${img(5)})` }}>
        <div className="section--image-bg__overlay" />
        <div
          className="container"
          style={{ position: "relative", zIndex: 1, textAlign: "center", maxWidth: 760, marginInline: "auto" }}
        >
          <span className="eyebrow eyebrow--vivid" style={{ justifyContent: "center" }}>
            Need a Custom Solution?
          </span>
          <h2 className="h2 h2--white" style={{ marginTop: 10 }}>
            Talk to our team about your needs.
          </h2>
          <div style={{ marginTop: 22, display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/contact" className="hero-btn hero-btn--gold">Contact Us</Link>
            <Link href="/divisions" className="hero-btn hero-btn--green">Browse Divisions</Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}