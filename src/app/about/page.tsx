// src/app/about/page.tsx

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { brand, pillars, trademarkRegister } from "@/data/site";

export const metadata = {
  title: "About & Brand Foundation | LE GRAND MEDART",
  description:
    "Brand foundation, vision, mission, core values, brand manual, trademark register, and governance rules of LE GRAND MEDART.",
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
            <span>About</span>
          </div>
          <span className="eyebrow">{brand.identityLine}</span>
          <h1>An African multidisciplinary institution.</h1>
          <p className="lede" style={{ marginTop: 14 }}>
            {brand.motto}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">Brand foundation</span>
            <h2 className="h2" style={{ marginTop: 10 }}>
              Vision, mission &amp; values.
            </h2>
            <p className="lede" style={{ marginTop: 14 }}>
              <strong>Vision:</strong> {brand.vision}
            </p>
            <p className="lede" style={{ marginTop: 12 }}>
              <strong>Mission:</strong> {brand.mission}
            </p>
            <p className="lede" style={{ marginTop: 12 }}>
              <strong>Philosophy:</strong> {brand.philosophy}
            </p>
            <div className="values-strip">
              {brand.values.map((v) => (
                <span className="value-pill" key={v}>
                  {v}
                </span>
              ))}
            </div>
          </div>

          <div>
            <span className="eyebrow">Brand manual</span>
            <h2 className="h2" style={{ marginTop: 10 }}>
              Six brand colours.
            </h2>
            <p className="lede" style={{ marginTop: 14 }}>
              Burgundy and gold lead every piece. Royal blue and jungle green
              support them. White and black carry the reading and the space.
            </p>

            <div style={{ display: "grid", gap: 10, marginTop: 20 }}>
              {[
                { name: "Burgundy", hex: "#800020", role: "Primary, dominant" },
                { name: "Gold", hex: "#C9A227", role: "Signature accent" },
                { name: "Royal Blue", hex: "#1F4E9C", role: "Secondary" },
                { name: "Jungle Green", hex: "#2E7D4F", role: "Secondary / ART" },
                { name: "White", hex: "#FFFFFF", role: "Support, background" },
                { name: "Black", hex: "#111111", role: "Support, body text" },
              ].map((c) => (
                <div
                  key={c.name}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    padding: "10px 14px",
                    border: "1px solid #e6e1e1",
                    borderRadius: 12,
                    background: "#fff",
                  }}
                >
                  <span
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 8,
                      background: c.hex,
                      border: "1px solid #ddd",
                      flexShrink: 0,
                    }}
                  />
                  <div>
                    <strong style={{ color: "#800020" }}>
                      {c.name} — {c.hex}
                    </strong>
                    <div style={{ fontSize: "0.82rem", color: "#4b4f56" }}>
                      {c.role}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Trademark register</span>
            <h2 className="h2">
              Final names submitted for availability and similarity searches.
            </h2>
          </div>

          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>No.</th>
                  <th>Proposed mark</th>
                  <th>Division</th>
                </tr>
              </thead>
              <tbody>
                {trademarkRegister.map((t) => (
                  <tr key={t.no}>
                    <td>{t.no}</td>
                    <td>{t.mark}</td>
                    <td>{t.division}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section section--burgundy">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">The 10 · 11 · 12 philosophy</span>
            <h2 className="h2">{brand.philosophy}</h2>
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

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">Money &amp; governance rules</span>
            <h2 className="h2" style={{ marginTop: 10 }}>
              How the group protects its money.
            </h2>
          </div>
          <div>
            <ul className="list-check">
              <li>
                <span>
                  Every division earns and holds its money in its own company
                  account.
                </span>
              </li>
              <li>
                <span>
                  Donations and grants are restricted and cannot pay for
                  commercial activity.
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
                  Each director reports weekly to the Managing Director &amp; CEO
                  on results, safety, licences and money.
                </span>
              </li>
              <li>
                <span>
                  Personal brand LE GRAND G belongs to the Founder &amp; CEO and
                  is kept separate from company branding and the trademark
                  register.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}