// src/app/about/page.tsx

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { brand, pillars } from "@/data/site";

export const metadata = {
  title: "About Us | LE GRAND MEDART",
  description:
    "Company overview, story, vision, mission, corporate philosophy, core values, strategic framework and governance of LE GRAND MEDART LTD.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>About Us</span>
          </div>
          <span className="eyebrow">{brand.identityLine}</span>
          <h1>About LE GRAND MEDART.</h1>
          <p className="lede" style={{ marginTop: 12 }}>
            {brand.motto}
          </p>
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
            <p className="lede" style={{ marginTop: 14 }}>
              {brand.philosophy}
            </p>
            <div className="values-strip">
              {brand.values.map((v) => (
                <span className="value-pill" key={v}>
                  {v}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="story" className="section section--light">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Our Story &amp; Strategic Objectives</span>
            <h2 className="h2">
              A ten-year institutional framework (2027–2037).
            </h2>
            <p className="lede">
              LE GRAND MEDART brings ten specialist divisions, shared corporate
              services and group-wide protection under one corporate identity
              and governance standard.
            </p>
          </div>

          <div className="grid grid--3">
            {pillars.map((p) => (
              <article className="card" key={p.number}>
                <span className="pillar__letter">{p.number}</span>
                <h3 className="card__title">{p.title}</h3>
                <p className="card__text">{p.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="governance" className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">Governance &amp; Accountability</span>
            <h2 className="h2" style={{ marginTop: 10 }}>
              Built to outlast its founders.
            </h2>
            <p className="lede" style={{ marginTop: 12 }}>
              Transparency, licensed practice and clear financial separation
              govern every division and shared-service unit.
            </p>
          </div>

          <ul className="list-check">
            <li>
              <span>
                Each division earns and holds its money in its own company
                account.
              </span>
            </li>
            <li>
              <span>
                Donations and grants are restricted and never fund commercial
                activity.
              </span>
            </li>
            <li>
              <span>
                Cross-subsidy between units is allowed only by board decision
                and must be recorded.
              </span>
            </li>
            <li>
              <span>
                Each divisional director reports weekly to the Managing Director
                &amp; CEO on results, safety, licences and money.
              </span>
            </li>
            <li>
              <span>
                Personal brand LE GRAND G belongs to the Founder &amp; CEO and
                remains separate from company branding.
              </span>
            </li>
          </ul>
        </div>
      </section>

      <Footer />
    </>
  );
}