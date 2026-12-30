import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DivisionLogo from "@/components/DivisionLogo";
import PageHeroSlideshow from "@/components/PageHeroSlideshow";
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
        <PageHeroSlideshow />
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
            {divisions.map((d) => {
              const cover = d.gallery?.[0]?.src || "";
              return (
                <Link key={d.slug} href={`/divisions/${d.slug}`} className="division-card">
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

      <Footer />
    </>
  );
}