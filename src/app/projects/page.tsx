import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { divisions, siteProjects } from "@/data/site";

export const metadata = {
  title: "Projects & Initiatives | LE GRAND MEDART",
  description:
    "Flagship projects and initiatives delivered across the ten divisions of LE GRAND MEDART.",
};

export default function ProjectsPage() {
  return (
    <>
      <Navbar />

      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Projects &amp; Initiatives</span>
          </div>
          <span className="eyebrow">Our Work in Action</span>
          <h1>Projects &amp; Initiatives.</h1>
          <p className="lede" style={{ marginTop: 12 }}>
            LE GRAND MEDART translates its mission into practical projects across
            healthcare, education, enterprise, aviation and community development.
          </p>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <div className="project-cards">
            {siteProjects.map((p) => {
              const div = divisions.find((d) => d.slug === p.divisionSlug);
              const photo = div?.gallery?.[0]?.src || "";
              return (
                <Link
                  key={p.slug}
                  href={`/projects/${p.slug}`}
                  className="project-card-vivid"
                >
                  <div
                    className="project-card-vivid__img"
                    style={
                      photo
                        ? { backgroundImage: `url(${photo})`, backgroundSize: "cover", backgroundPosition: "center" }
                        : { background: `linear-gradient(135deg, ${p.color}, #4c1d95)` }
                    }
                  />
                  <div className="project-card-vivid__body">
                    <span
                      className="project-card-vivid__status"
                      style={{ background: p.color }}
                    >
                      {p.status}
                    </span>
                    <h3>{p.title}</h3>
                    <p>{p.desc}</p>
                    <span className="project-card-vivid__div">{p.division}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section--vivid-gradient">
        <div className="container" style={{ textAlign: "center", maxWidth: 760, marginInline: "auto" }}>
          <span className="eyebrow eyebrow--vivid" style={{ justifyContent: "center" }}>
            Collaborate With Us
          </span>
          <h2 className="h2 h2--white" style={{ marginTop: 10 }}>
            Have a project or initiative in mind?
          </h2>
          <p className="lede lede--white" style={{ margin: "14px auto 24px" }}>
            Partner with the relevant division or contact our headquarters to discuss
            collaboration, funding or implementation.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/contact" className="hero-btn hero-btn--gold">
              Contact Us
            </Link>
            <Link href="/partners" className="hero-btn hero-btn--green">
              Become a Partner
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}