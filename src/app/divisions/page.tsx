// src/app/divisions/page.tsx

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DivisionLogo from "@/components/DivisionLogo";
import { divisions } from "@/data/site";

export const metadata = {
  title: "Our Divisions | LE GRAND MEDART",
  description:
    "Directory of the ten specialist divisions of Le Grand MedArt Ltd.",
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
          <span className="eyebrow">Our Divisions</span>
          <h1>Ten specialist divisions. One greater impact.</h1>
          <p className="lede" style={{ marginTop: 12 }}>
            Click any division to open its dedicated page with mandate,
            objectives, services, projects, partnerships, leadership, gallery
            and enquiry form.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="div-directory">
            {divisions.map((d) => (
              <Link
                key={d.slug}
                href={`/divisions/${d.slug}`}
                className="div-tile"
              >
                <div className="div-tile__logo">
                  <DivisionLogo src={d.logo} alt={d.name} number={d.number} />
                </div>
                <div>
                  <span className="div-tile__num">{d.number}</span>
                  <div className="div-tile__name">{d.name}</div>
                  <div className="div-tile__focus">{d.focus}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}