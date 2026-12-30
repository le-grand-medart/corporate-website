import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DivisionLogo from "@/components/DivisionLogo";
import { divisions } from "@/data/site";

export const metadata = {
  title: "Our Ten Divisions | LE GRAND MEDART",
  description:
    "Explore the ten specialist divisions of LE GRAND MEDART LTD — healthcare, French language and culture, corporate wellness, professional training, aeromedical, networks, finance, arts, humanitarian action and sustainable development.",
};

export default function DivisionsPage() {
  return (
    <>
      <Navbar />

      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Our Divisions</span>
          </div>
          <span className="eyebrow">One Institution. Ten Divisions. One Greater Impact.</span>
          <h1>Our Ten Specialist Divisions.</h1>
          <p className="lede" style={{ marginTop: 12 }}>
            Each division operates with its own director, accounts, service portfolio
            and performance targets while drawing on group shared services for
            governance, finance, brand, technology and partnerships.
          </p>
        </div>
      </section>

      <section className="section section--vivid-gradient">
        <div className="container">
          <div className="division-cards">
            {divisions.map((d, i) => {
              const cover = d.gallery?.[0]?.src || "";
              return (
                <Link
                  key={d.slug}
                  href={`/divisions/${d.slug}`}
                  className="division-card"
                >
                  <div
                    className="division-card__bg"
                    style={
                      cover
                        ? { backgroundImage: `url(${cover})` }
                        : { background: `linear-gradient(135deg, ${d.accent}, #4c1d95)` }
                    }
                  />
                  <div
                    className="division-card__overlay"
                    style={{
                      background: `linear-gradient(180deg, transparent 25%, ${d.accent}f0 100%)`,
                    }}
                  />
                  <div className="division-card__logo">
                    <DivisionLogo src={d.logo} alt={d.name} number={d.number} />
                  </div>
                  <div className="division-card__content">
                    <span className="division-card__num">{d.number}</span>
                    <span className="division-card__name">{d.name}</span>
                    <span className="division-card__focus">{d.focus}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow eyebrow--vivid">How the Group Works</span>
            <h2 className="h2">Independent divisions, shared standards.</h2>
          </div>
          <div className="grid grid--3">
            <article className="card card--colorful">
              <span className="card__num">01 · Specialisation</span>
              <h3 className="card__title">Dedicated leadership</h3>
              <p className="card__text">
                Every division is led by its own director who reports weekly to the
                Managing Director &amp; CEO on results, safety, licences and money.
              </p>
            </article>
            <article className="card card--colorful" style={{ borderTopColor: "#2563EB" }}>
              <span className="card__num">02 · Governance</span>
              <h3 className="card__title">Shared institutional services</h3>
              <p className="card__text">
                Strategy, finance, brand, technology and partnerships run as group
                shared services supporting all ten divisions.
              </p>
            </article>
            <article className="card card--colorful" style={{ borderTopColor: "#10B981" }}>
              <span className="card__num">03 · Accountability</span>
              <h3 className="card__title">Ring-fenced funds</h3>
              <p className="card__text">
                Restricted grants and donor funds are held separately and never used
                for commercial activity.
              </p>
            </article>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}