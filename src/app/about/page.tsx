import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PhotoGallery from "@/components/PhotoGallery";
import {
  brand,
  generalGallery,
  palette,
  pillars,
  retiredNames,
  trademarkRegister,
} from "@/data/site";

export const metadata = {
  title: "About Us & Brand Foundation | LE GRAND MEDART",
  description: "Company overview, vision, mission, values, 10-11-12 philosophy, brand manual colours, trademark register and governance.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb"><Link href="/">Home</Link><span>/</span><span>About Us</span></div>
          <span className="eyebrow">{brand.identityLine}</span>
          <h1>About LE GRAND MEDART.</h1>
          <p className="lede" style={{ marginTop: 12 }}>{brand.motto}</p>
        </div>
      </section>

      <section id="vision" className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">Vision &amp; Mission</span>
            <h2 className="h2" style={{ marginTop: 10 }}>Our institutional purpose.</h2>
            <p className="lede" style={{ marginTop: 14 }}><strong>Vision:</strong> {brand.vision}</p>
            <p className="lede" style={{ marginTop: 12 }}><strong>Mission:</strong> {brand.mission}</p>
          </div>
          <div id="values">
            <span className="eyebrow">Corporate Philosophy &amp; Core Values</span>
            <h2 className="h2" style={{ marginTop: 10 }}>10 · 11 · 12 Philosophy.</h2>
            <p className="lede" style={{ marginTop: 14 }}>{brand.philosophy}</p>
            <p className="lede" style={{ marginTop: 10 }}>{brand.philosophyDetail}</p>
            <div className="values-strip">
              {brand.values.map((v) => <span className="value-pill" key={v}>{v}</span>)}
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
              <article className="card card--colorful" key={p.number} style={{ borderTopColor: idx === 0 ? "#800020" : idx === 1 ? "#1F4E9C" : "#2E7D4F" }}>
                <span className="pillar__letter">{p.number}</span>
                <h3 className="card__title">{p.title}</h3>
                <p className="card__text">{p.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="brand-manual" className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Brand Manual — Colour Palette</span>
            <h2 className="h2">Six brand colours across every touchpoint.</h2>
            <p className="lede">Burgundy and gold lead every piece. Royal blue and jungle green support them. White and black carry the reading and the space.</p>
          </div>
          <div className="grid grid--3">
            {palette.map((c) => (
              <div className="card" key={c.name} style={{ borderTopColor: c.hex }}>
                <div style={{ height: 56, borderRadius: 12, background: c.hex, border: "1px solid #ddd" }} />
                <h3 className="card__title">{c.name} — {c.hex}</h3>
                <span className="card__num">{c.role}</span>
                <p className="card__text">{c.use}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="governance" className="section section--light">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Trademark Register</span>
            <h2 className="h2">Final marks submitted for availability and similarity searches.</h2>
          </div>
          <div className="table-wrap">
            <table className="data-table">
              <thead><tr><th>No.</th><th>Proposed Mark</th><th>Division / Entity</th></tr></thead>
              <tbody>
                {trademarkRegister.map((t) => (
                  <tr key={t.no}><td>{t.no}</td><td>{t.mark}</td><td>{t.division}</td></tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="section-head" style={{ marginTop: 56 }}>
            <span className="eyebrow">Naming Rules — Retired Names</span>
            <h2 className="h2" style={{ fontSize: "1.6rem" }}>Retired names that must not be used.</h2>
          </div>
          <div className="table-wrap">
            <table className="data-table">
              <thead><tr><th>Retired name</th><th>Use instead</th></tr></thead>
              <tbody>
                {retiredNames.map((r) => (
                  <tr key={r.retired}><td>{r.retired}</td><td>{r.useInstead}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">Money Rules &amp; Accountability</span>
            <h2 className="h2" style={{ marginTop: 10 }}>Built to outlast its founders.</h2>
          </div>
          <ul className="list-check">
            <li><span>Every division earns and holds its money in its own company account.</span></li>
            <li><span>Donations and grants are restricted and cannot pay for commercial activity.</span></li>
            <li><span>Cross-subsidy between units is allowed only by board decision and must be recorded.</span></li>
            <li><span>Each director reports weekly to the Managing Director &amp; CEO on results, safety, licences and money.</span></li>
            <li><span>Founder personal brand LE GRAND G remains separate from company branding and trademark filings.</span></li>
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
            <PhotoGallery items={generalGallery} accent="#800020" />
          </div>
        </section>
      )}

      <Footer />
    </>
  );
}