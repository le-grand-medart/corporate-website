import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeroSlideshow from "@/components/PageHeroSlideshow";
import { sitePartners } from "@/data/site";

export const metadata = {
  title: "Partners & Collaborations | LE GRAND MEDART",
  description:
    "Strategic partnerships and collaboration opportunities with LE GRAND MEDART LTD.",
};

export default function PartnersPage() {
  return (
    <>
      <Navbar />

      <section className="page-hero">
        <PageHeroSlideshow />
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Partners &amp; Collaborations</span>
          </div>
          <span className="eyebrow">Building Strategic Relationships</span>
          <h1>Our Partners and Collaborators.</h1>
          <p className="lede" style={{ marginTop: 12 }}>
            Partnerships are central to our institutional development, innovation and sustainable
            impact. We work with hospitals, diagnostic networks, airlines, assistance companies,
            schools, universities, county governments, licensed insurers, development partners
            and cultural institutions.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Strategic Partnerships</span>
            <h2 className="h2">Who We Work With</h2>
          </div>
          <div className="logos">
            {sitePartners.map((p) => (
              <div key={p} className="logo-box">{p}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Working Together</span>
            <h2 className="h2">Collaboration Opportunities</h2>
          </div>
          <div className="grid grid--2">
            {[
              { t: "Joint projects", d: "Co-designed healthcare, training, wellness, finance and community programmes." },
              { t: "Institutional development", d: "Capacity building, accreditation support and shared institutional standards." },
              { t: "Professional collaboration", d: "Clinical, technical, educational and creative partnerships." },
              { t: "Knowledge exchange", d: "Research, evaluation, data sharing and best-practice exchange." },
              { t: "Innovation", d: "Digital health, automation, creative media and enterprise solutions." },
              { t: "Community initiatives", d: "Screening camps, school health, agribusiness and field outreach." },
              { t: "Long‑term strategic relationships", d: "Structured multi-year agreements with clear governance and reporting." },
            ].map((item) => (
              <div key={item.t} className="card">
                <h3 className="card__title" style={{ fontSize: "0.95rem" }}>{item.t}</h3>
                <p className="card__text">{item.d}</p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 28 }}>
            <Link href="/contact" className="btn-vivid btn-vivid--purple">
              Submit a partnership enquiry →
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}