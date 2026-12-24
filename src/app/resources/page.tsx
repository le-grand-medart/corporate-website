// src/app/resources/page.tsx

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { siteFaqs, siteResources } from "@/data/site";

export const metadata = {
  title: "Resources & Publications | LE GRAND MEDART",
  description:
    "Corporate profile, annual reports, strategic publications, policies, downloadable documents and FAQs.",
};

export default function ResourcesPage() {
  return (
    <>
      <Navbar />

      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Resources &amp; Publications</span>
          </div>
          <span className="eyebrow">Resources &amp; Publications</span>
          <h1>Institutional documents &amp; FAQs.</h1>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Publications</span>
            <h2 className="h2">Reports, profiles &amp; frameworks.</h2>
          </div>
          <div className="grid grid--2">
            {siteResources.map((r) => (
              <article className="card" key={r.title}>
                <h3 className="card__title">{r.title}</h3>
                <p className="card__text">{r.desc}</p>
                <span className="card__promise">
                  Downloadable files can be attached via backend
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Frequently Asked Questions</span>
            <h2 className="h2">Common questions.</h2>
          </div>
          <div className="grid grid--2">
            {siteFaqs.map((f) => (
              <article className="card" key={f.q}>
                <h3 className="card__title">{f.q}</h3>
                <p className="card__text">{f.a}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}