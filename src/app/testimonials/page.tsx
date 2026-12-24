// src/app/testimonials/page.tsx

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { siteTestimonials } from "@/data/site";

export const metadata = {
  title: "Testimonials | LE GRAND MEDART",
  description:
    "Client experiences, partner testimonials and institutional feedback.",
};

export default function TestimonialsPage() {
  return (
    <>
      <Navbar />

      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Testimonials</span>
          </div>
          <span className="eyebrow">Testimonials</span>
          <h1>Client &amp; partner experiences.</h1>
          <p className="lede" style={{ marginTop: 12 }}>
            Approved feedback from employers, institutions and community
            partners across the group.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid grid--3">
            {siteTestimonials.map((t) => (
              <article className="card" key={t.name}>
                <p className="card__text">“{t.quote}”</p>
                <div className="card__title" style={{ fontSize: "0.96rem" }}>
                  {t.name}
                </div>
                <div className="card__num">{t.role}</div>
              </article>
            ))}
          </div>

          <div style={{ marginTop: 28 }}>
            <Link href="/contact" className="btn btn--gold">
              Share your feedback
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}