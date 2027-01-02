import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeroSlideshow from "@/components/PageHeroSlideshow";
import { siteResources } from "@/data/site";

export const metadata = {
  title: "Resources & Publications | LE GRAND MEDART",
  description:
    "Access publicly approved institutional information, publications and knowledge materials from LE GRAND MEDART LTD.",
};

export default function ResourcesPage() {
  return (
    <>
      <Navbar />

      <section className="page-hero">
        <PageHeroSlideshow />
        <div className="container">
          <span className="eyebrow">Resources and Publications</span>
          <h1>Institutional Documents.</h1>
          <p className="lede" style={{ marginTop: 14 }}>
            Access publicly approved institutional information, publications and knowledge
            materials covering our ten divisions, governance standards and service frameworks.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid grid--2">
            {siteResources.map((res) => (
              <div key={res.title} className="card">
                <h3 className="card__title">{res.title}</h3>
                <p className="card__text">{res.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}