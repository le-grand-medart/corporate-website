// src/app/projects/page.tsx

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { siteProjects } from "@/data/site";

export const metadata = {
  title: "Projects & Initiatives | LE GRAND MEDART",
  description:
    "Project portfolio, flagship initiatives, milestones and measurable impact across the ten divisions.",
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
          <span className="eyebrow">Projects &amp; Initiatives</span>
          <h1>Project portfolio &amp; flagship initiatives.</h1>
          <p className="lede" style={{ marginTop: 12 }}>
            Ongoing and planned initiatives spanning healthcare, language,
            aeromedical coordination, training, finance and community
            resilience.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid grid--3">
            {siteProjects.map((p) => (
              <Link
                key={p.slug}
                href={`/projects/${p.slug}`}
                className="card"
              >
                <span className="card__num">
                  {p.status} · {p.division}
                </span>
                <h3 className="card__title">{p.title}</h3>
                <p className="card__text">{p.desc}</p>
                <span className="card__promise">Read project profile →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}