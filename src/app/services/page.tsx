// src/app/services/page.tsx

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { sharedServices, siteServices } from "@/data/site";

export const metadata = {
  title: "Services & Solutions | LE GRAND MEDART",
  description:
    "Services overview, division solutions, consulting, financial, technology and sustainable development offerings.",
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
            <span>Services &amp; Solutions</span>
          </div>
          <span className="eyebrow">Services &amp; Solutions</span>
          <h1>Practical solutions across ten divisions.</h1>
          <p className="lede" style={{ marginTop: 12 }}>
            Explore our approved service areas delivered under the ART standard.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Division Service Offerings</span>
            <h2 className="h2">How the group serves institutions &amp; communities.</h2>
          </div>

          <div className="grid grid--3">
            {siteServices.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="card"
              >
                <h3 className="card__title">{s.title}</h3>
                <p className="card__text">{s.desc}</p>
                <span className="card__promise">View service details →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Group Shared Services</span>
            <h2 className="h2">The corporate backbone.</h2>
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

      <Footer />
    </>
  );
}