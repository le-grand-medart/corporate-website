import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PhotoGallery from "@/components/PhotoGallery";
import PageHeroSlideshow from "@/components/PageHeroSlideshow";
import { brand, generalGallery, pillars } from "@/data/site";

export const metadata = {
  title: "About Us | LE GRAND MEDART",
  description:
    "Company overview, vision, mission, core values and the 10-11-12 philosophy of LE GRAND MEDART LTD.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <section className="page-hero">
        <PageHeroSlideshow />
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>About Us</span>
          </div>
          <span className="eyebrow">{brand.identityLine}</span>
          <h1>About LE GRAND MEDART.</h1>
          <p className="lede" style={{ marginTop: 12 }}>{brand.motto}</p>
        </div>
      </section>

      <section id="vision" className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">Vision &amp; Mission</span>
            <h2 className="h2" style={{ marginTop: 10 }}>
              Our institutional purpose.
            </h2>
            <p className="lede" style={{ marginTop: 14 }}>
              <strong>Vision:</strong> {brand.vision}
            </p>
            <p className="lede" style={{ marginTop: 12 }}>
              <strong>Mission:</strong> {brand.mission}
            </p>
          </div>

          <div id="values">
            <span className="eyebrow">Corporate Philosophy &amp; Core Values</span>
            <h2 className="h2" style={{ marginTop: 10 }}>
              10 · 11 · 12 Philosophy.
            </h2>
            <p className="lede" style={{ marginTop: 14 }}>{brand.philosophy}</p>
            <p className="lede" style={{ marginTop: 10 }}>{brand.philosophyDetail}</p>
            <div className="values-strip">
              {brand.values.map((v) => (
                <span className="value-pill" key={v}>{v}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="story" className="section section--color-band">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Group Structure &amp; Strategic Framework</span>
            <h2 className="h2">Ten divisions, twelve pillars (2027–2037).</h2>
          </div>
          <div className="grid grid--3">
            {pillars.map((p, idx) => (
              <article
                className="card card--colorful"
                key={p.number}
                style={{
                  borderTopColor:
                    idx === 0 ? "#800020" : idx === 1 ? "#1F4E9C" : "#2E7D4F",
                }}
              >
                <span className="pillar__letter">{p.number}</span>
                <h3 className="card__title">{p.title}</h3>
                <p className="card__text">{p.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {generalGallery.length > 0 && (
        <section className="section section--light">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Institutional Gallery</span>
              <h2 className="h2">Corporate moments &amp; community events.</h2>
            </div>
            <PhotoGallery items={generalGallery} accent="#800020" />
          </div>
        </section>
      )}

      <Footer />
    </>
  );
}