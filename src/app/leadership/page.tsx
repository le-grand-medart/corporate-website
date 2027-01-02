import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeroSlideshow from "@/components/PageHeroSlideshow";
import {
  additionalLeadershipRoles,
  leadership,
  sharedServices,
} from "@/data/site";

export const metadata = { title: "Leadership & Governance | LE GRAND MEDART" };

export default function LeadershipPage() {
  const chief = leadership[0];
  const directors = leadership.slice(1);

  return (
    <>
      <Navbar />

      <section className="page-hero">
        <PageHeroSlideshow />
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Leadership &amp; Governance</span>
          </div>
          <span className="eyebrow">Pillar 11 · Leadership &amp; Governance</span>
          <h1>Board &amp; executive leadership.</h1>
          <p className="lede" style={{ marginTop: 12 }}>
            LE GRAND MEDART is governed through Pillar 11: the Managing Director &amp; CEO
            together with the founding partnering directors who oversee the ten divisions,
            shared services, compliance and institutional performance.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="founder-card">
            <span className="eyebrow">Managing Director &amp; CEO · Pillar 11</span>
            <h2 className="founder-card__name">{chief.name}</h2>
            <p className="founder-card__role">{chief.role}</p>
            {chief.note && <p className="founder-card__note">{chief.note}</p>}
          </div>

          <div className="section-head" style={{ marginTop: 20 }}>
            <span className="eyebrow">Founding Partnering Directors</span>
            <h2 className="h2">Group directors &amp; divisional leadership.</h2>
            <p className="lede">
              Each partnering director carries group-wide responsibility in addition to direct
              oversight of specific divisions, ensuring integration across healthcare, finance,
              operations, creative media, business development, executive office, technology and
              Mosaic Networks.
            </p>
          </div>

          <div className="grid grid--2">
            {directors.map((p) => (
              <article className="leader-card" key={p.name}>
                <h3 className="leader-card__name">{p.name}</h3>
                <p className="leader-card__role">{p.role}</p>
              </article>
            ))}
          </div>

          <div className="section-head" style={{ marginTop: 48 }}>
            <span className="eyebrow">Additional Leadership &amp; Governance Roles</span>
            <h2 className="h2" style={{ fontSize: "1.6rem" }}>
              Insurance, Investment, Legal &amp; International Liaison.
            </h2>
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

          <div className="section-head" style={{ marginTop: 48 }}>
            <span className="eyebrow">Group Shared Services</span>
            <h2 className="h2" style={{ fontSize: "1.6rem" }}>
              Support functions serving all ten divisions.
            </h2>
          </div>
          <div className="grid grid--2">
            {sharedServices.map((s) => (
              <article className="card" key={s.name}>
                <h3 className="card__title">{s.name}</h3>
                <p className="card__text">{s.text}</p>
                <p className="card__promise">{s.art}</p>
              </article>
            ))}
          </div>

          <div style={{ marginTop: 32 }}>
            <Link href="/contact" className="hero-btn hero-btn--gold">
              Contact the leadership office
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}