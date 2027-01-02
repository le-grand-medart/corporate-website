import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeroSlideshow from "@/components/PageHeroSlideshow";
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
        <PageHeroSlideshow />
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Services &amp; Solutions</span>
          </div>
          <span className="eyebrow">What We Do</span>
          <h1>Our Services &amp; Solutions.</h1>
          <p className="lede" style={{ marginTop: 12 }}>
            Professional services delivered through our ten specialist divisions — built on
            quality, reliability, ethical delivery, regulatory compliance and measurable impact.
          </p>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <div className="service-cards">
            {siteServices.map((s, i) => {
              const division = divisions.find((d) => d.slug === s.divisionSlug);
              const bg = img(i) || division?.gallery?.[0]?.src || "";
              return (
                <Link key={s.slug} href={`/services/${s.slug}`} className="service-card-vivid">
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

      <Footer />
    </>
  );
}