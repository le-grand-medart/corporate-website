// src/app/partners/page.tsx

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { sitePartners } from "@/data/site";

export const metadata = {
  title: "Partners & Collaborations | LE GRAND MEDART",
  description:
    "Strategic partnerships, institutional collaborations, development partners and partnership opportunities.",
};

export default function PartnersPage() {
  return (
    <>
      <Navbar />

      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Partners &amp; Collaborations</span>
          </div>
          <span className="eyebrow">Partners &amp; Collaborations</span>
          <h1>Strategic partnerships &amp; affiliations.</h1>
          <p className="lede" style={{ marginTop: 12 }}>
            Hospitals, airlines, schools, universities, counties, insurers and
            development partners.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="logos">
            {sitePartners.map((name) => (
              <div className="logo-box" key={name}>
                {name}
              </div>
            ))}
          </div>

          <div className="split" style={{ marginTop: 44 }}>
            <div>
              <span className="eyebrow">Partnership Opportunities</span>
              <h2 className="h2" style={{ marginTop: 10 }}>
                Become a partner.
              </h2>
              <p className="lede" style={{ marginTop: 12 }}>
                We partner through documented agreements, joint projects,
                tenders, corporate social investment and institutional training
                contracts.
              </p>
            </div>
            <div>
              <Link href="/contact" className="btn btn--gold">
                Submit partnership enquiry
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}