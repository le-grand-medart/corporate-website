// src/app/services/page.tsx

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { pillars, sharedServices } from "@/data/site";

export const metadata = {
  title: "Services & Pillars | LE GRAND MEDART",
  description:
    "Group shared services, the ART standard, and the 10-11-12 philosophy of LE GRAND MEDART.",
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />

      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Services &amp; Pillars</span>
          </div>
          <span className="eyebrow">The ART standard &amp; shared services</span>
          <h1>The corporate backbone behind the ten divisions.</h1>
          <p className="lede" style={{ marginTop: 14 }}>
            Application. Responsibility. Transformation. Every director, service
            area and division is governed by an ART statement.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">The ART standard</span>
            <h2 className="h2">Application · Responsibility · Transformation</h2>
          </div>

          <div className="grid grid--3">
            <article className="card">
              <span className="pillar__letter">A</span>
              <h3 className="card__title">Application</h3>
              <p className="card__text">
                We apply knowledge to real need — clinical care, language,
                technology, finance and creative arts put to work where they
                change outcomes.
              </p>
            </article>
            <article className="card">
              <span className="pillar__letter">R</span>
              <h3 className="card__title">Responsibility</h3>
              <p className="card__text">
                We hold the licence, the law and the money to account — clinical
                governance, data protection, safeguarding and donor compliance.
              </p>
            </article>
            <article className="card">
              <span className="pillar__letter">T</span>
              <h3 className="card__title">Transformation</h3>
              <p className="card__text">
                We measure success by what changes — access, dignity, capability
                and enterprise that outlasts us.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Group shared services</span>
            <h2 className="h2">Five shared-service pillars.</h2>
            <p className="lede">
              Group shared services provide the governance, finance, brand,
              technology and partnership backbone every division relies on.
            </p>
          </div>

          <div className="grid grid--2">
            {sharedServices.map((s) => (
              <article className="card" key={s.name}>
                <h3 className="card__title">{s.name}</h3>
                <p className="art-statement">{s.art}</p>
                <p className="card__text">{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--burgundy">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">The 10 · 11 · 12 philosophy</span>
            <h2 className="h2">
              10 builds. 11 governs. 12 protects.
            </h2>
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

          <div style={{ marginTop: 32 }}>
            <Link href="/#contact" className="btn btn--gold">
              Partner with the group
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}