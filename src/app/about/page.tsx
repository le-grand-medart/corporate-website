import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PhotoGallery from "@/components/PhotoGallery";
import PageHeroSlideshow from "@/components/PageHeroSlideshow";
import { brand, divisions, generalGallery, pillars } from "@/data/site";

export const metadata = {
  title: "About Us | LE GRAND MEDART",
  description:
    "Detailed institutional overview, vision, mission, ten core values, 10-11-12 philosophy, ten divisions and governance commitment of LE GRAND MEDART LTD.",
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
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Who We Are</span>
            <h2 className="h2">A multidisciplinary institution built to serve people, enterprises and communities.</h2>
          </div>
          <p className="lede">{brand.overview}</p>
          <p className="lede" style={{ marginTop: 14 }}>{brand.whatWeDoDetail}</p>

          <div className="split" style={{ marginTop: 28 }}>
            <div className="card" style={{ borderTopColor: "#800020" }}>
              <span className="card__num">Our Vision</span>
              <h3 className="card__title">Where we are going</h3>
              <p className="card__text">{brand.vision}</p>
              <p className="card__text" style={{ marginTop: 8 }}>
                Becoming a respected African multidisciplinary institution means setting credible
                standards in care, professional education, innovation, creativity, enterprise and
                service, while remaining accountable to clients, communities and partners.
              </p>
            </div>
            <div className="card" style={{ borderTopColor: "#1F4E9C" }}>
              <span className="card__num">Our Mission</span>
              <h3 className="card__title">How we deliver every day</h3>
              <p className="card__text">{brand.mission}</p>
              <p className="card__text" style={{ marginTop: 8 }}>
                We achieve our mission by operating licensed and approved services, equipping
                people through accredited training, maintaining transparent governance, and
                developing specialised institutions that respond to evolving needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--color-band">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Corporate Philosophy</span>
            <h2 className="h2">The 10 · 11 · 12 Philosophy explained.</h2>
            <p className="lede">{brand.philosophy}</p>
            <p className="lede">{brand.philosophyDetail}</p>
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

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Core Values</span>
            <h2 className="h2">Ten values that guide conduct and service delivery.</h2>
          </div>
          <div className="grid grid--2">
            {brand.valueDefinitions.map((v, idx) => (
              <article className="card" key={v.name}>
                <span className="card__num">Value {idx + 1}</span>
                <h3 className="card__title">{v.name}</h3>
                <p className="card__text">{v.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Our Ten Divisions</span>
            <h2 className="h2">Specialised expertise under one institutional standard.</h2>
            <p className="lede">
              Each division is led by a director, operates with separate accounts and service
              standards, and reports weekly to the Managing Director &amp; CEO on results,
              safety, licences and money.
            </p>
          </div>
          <div className="grid grid--2">
            {divisions.map((d) => (
              <article className="card" key={d.slug} style={{ borderTopColor: d.accent }}>
                <span className="card__num">{d.number} · {d.focus}</span>
                <h3 className="card__title">{d.name}</h3>
                <p className="card__text">{d.summary}</p>
                <div style={{ marginTop: 8 }}>
                  <Link href={`/divisions/${d.slug}`} className="btn-vivid btn-vivid--blue">
                    Open division page →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">Governance &amp; Accountability</span>
            <h2 className="h2">Built to outlast its founders.</h2>
            <p className="lede" style={{ marginTop: 12 }}>
              LE GRAND MEDART operates with clear financial, compliance and governance rules to
              protect clients, donors, staff and public trust.
            </p>
          </div>
          <ul className="list-check">
            <li><span>Each division earns and manages money through its own designated account and cost centre.</span></li>
            <li><span>Restricted grants, donations and public-benefit funds are ring-fenced and never used for commercial activity.</span></li>
            <li><span>Cross-subsidy between units is permitted only by board decision and must be recorded transparently.</span></li>
            <li><span>Every divisional director reports weekly to the Managing Director &amp; CEO on results, safety, licences and money.</span></li>
            <li><span>Shared group services cover strategy, finance, legal, brand, technology, procurement and partnerships.</span></li>
          </ul>
        </div>
      </section>

      {generalGallery.length > 0 && (
        <section className="section section--light">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Institutional Gallery</span>
              <h2 className="h2">Corporate moments &amp; community events.</h2>
            </div>
            <PhotoGallery items={generalGallery.slice(0, 16)} accent="#800020" />
          </div>
        </section>
      )}

      <Footer />
    </>
  );
}