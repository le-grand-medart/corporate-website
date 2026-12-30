import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LeaderAvatar from "@/components/LeaderAvatar";
import { additionalLeadershipRoles, leadership } from "@/data/site";

export const metadata = { title: "Leadership & Governance | LE GRAND MEDART" };

export default function LeadershipPage() {
  const founder = leadership[0];
  const directors = leadership.slice(1);

  return (
    <>
      <Navbar />
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb"><Link href="/">Home</Link><span>/</span><span>Leadership &amp; Governance</span></div>
          <span className="eyebrow">Pillar 11 · Leadership &amp; Governance</span>
          <h1>Board &amp; executive leadership.</h1>
          <p className="lede" style={{ marginTop: 12 }}>
            LE GRAND MEDART is led by its Managing Director &amp; CEO, Regan Chisienya Mmasi, together with the founding partnering directors overseeing the ten divisions and their branches.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="founder-card">
            <LeaderAvatar name={founder.name} photo={founder.photo} />
            <div>
              <span className="eyebrow">Managing Director &amp; CEO · Pillar 11</span>
              <h2 className="founder-card__name">{founder.name}</h2>
              <p className="founder-card__role">{founder.role}</p>
              {founder.note && <p className="founder-card__note">{founder.note}</p>}
            </div>
          </div>

          <div className="section-head" style={{ marginTop: 36 }}>
            <span className="eyebrow">Founding Partnering Directors</span>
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

          <div className="section-head" style={{ marginTop: 48 }}>
            <span className="eyebrow">Additional Leadership &amp; Governance Roles</span>
            <h2 className="h2" style={{ fontSize: "1.6rem" }}>Insurance, Investment, Legal &amp; International Liaison.</h2>
          </div>
          <div className="grid grid--3">
            {additionalLeadershipRoles.map((r) => (
              <article className="card" key={r.role}>
                <span className="card__num">{r.who}</span>
                <h3 className="card__title">{r.role}</h3>
                <p className="card__text">{r.oversees}</p>
              </article>
            ))}
          </div>

          <div style={{ marginTop: 28 }}>
            <Link href="/contact" className="btn btn--gold">Contact the leadership office</Link>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}