// src/app/leadership/page.tsx

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LeaderAvatar from "@/components/LeaderAvatar";
import { leadership } from "@/data/site";

export const metadata = {
  title: "Leadership | LE GRAND MEDART",
  description:
    "Pillar 11 leadership of LE GRAND MEDART — Managing Director & CEO Regan Chisienya Mmasi and the founding partnering directors.",
};

export default function LeadershipPage() {
  const founder = leadership[0];
  const directors = leadership.slice(1);

  return (
    <>
      <Navbar />

      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Leadership</span>
          </div>
          <span className="eyebrow">Pillar 11 · Leadership</span>
          <h1>Led by the MD &amp; founding partnering directors.</h1>
          <p className="lede" style={{ marginTop: 14 }}>
            LE GRAND MEDART is led by its Managing Director &amp; CEO, Regan
            Chisienya Mmasi, together with the founding partnering directors.
            Each divisional director reports weekly to the Managing Director
            &amp; CEO on results, safety, licences and money.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="founder-card">
            <LeaderAvatar name={founder.name} photo={founder.photo} />
            <div>
              <span className="eyebrow">
                Managing Director &amp; CEO · Pillar 11
              </span>
              <h2 className="founder-card__name">{founder.name}</h2>
              <p className="founder-card__role">{founder.role}</p>
              {founder.note && (
                <p className="founder-card__note">{founder.note}</p>
              )}
            </div>
          </div>

          <div className="section-head" style={{ marginTop: 40 }}>
            <span className="eyebrow">Founding partnering directors</span>
            <h2 className="h2">Group directors &amp; divisional leadership.</h2>
          </div>

          <div className="grid grid--2">
            {directors.map((p) => (
              <div className="leader-card" key={p.name}>
                <LeaderAvatar name={p.name} photo={p.photo} />
                <div>
                  <h3 className="leader-card__name">{p.name}</h3>
                  <p className="leader-card__role">{p.role}</p>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 32 }}>
            <Link href="/#contact" className="btn btn--gold">
              Contact the leadership office
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}