import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeroSlideshow from "@/components/PageHeroSlideshow";
import { siteTestimonials } from "@/data/site";

export const metadata = { title: "Testimonials | LE GRAND MEDART" };

export default function TestimonialsPage() {
  return (
    <>
      <Navbar />

      <section className="page-hero">
        <PageHeroSlideshow />
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Testimonials</span>
          </div>
          <span className="eyebrow">Testimonials</span>
          <h1>Client &amp; partner experiences.</h1>
          <p className="lede" style={{ marginTop: 12 }}>
            Feedback from employers, educational institutions, county programmes and corporate
            clients who work with our divisions.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid grid--3">
            {siteTestimonials.map((t) => (
              <article
                className="card card--colorful"
                key={t.name}
                style={{ borderTopColor: t.color }}
              >
                <p className="card__text">“{t.quote}”</p>
                <div className="card__title" style={{ fontSize: "0.96rem" }}>{t.name}</div>
                <div className="card__num">{t.role}</div>
              </article>
            ))}
          </div>
          <div style={{ marginTop: 28 }}>
            <Link href="/contact" className="btn-vivid btn-vivid--gold">
              Share your feedback →
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}