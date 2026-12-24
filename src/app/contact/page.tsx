// src/app/contact/page.tsx

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { brand, divisions } from "@/data/site";

export const metadata = {
  title: "Contact Us | LE GRAND MEDART",
  description:
    "General enquiries, corporate office, departmental contacts, partnership enquiries and consultation requests.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />

      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Contact Us</span>
          </div>
          <span className="eyebrow">Contact Us</span>
          <h1>Reach our corporate office.</h1>
          <p className="lede" style={{ marginTop: 12 }}>
            General enquiries, departmental contacts, partnership proposals and
            consultation requests.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">Corporate Office</span>
            <h2 className="h2" style={{ marginTop: 10 }}>
              {brand.location}
            </h2>
            <p className="lede" style={{ marginTop: 12 }}>
              {brand.legalName} · {brand.website}
            </p>

            <ul className="list-check" style={{ marginTop: 20 }}>
              <li>
                <span>
                  <strong>General enquiries:</strong> {brand.email}
                </span>
              </li>
              <li>
                <span>
                  <strong>Partnerships:</strong>{" "}
                  partnerships@legrandmedart.com
                </span>
              </li>
              <li>
                <span>
                  <strong>Careers:</strong> careers@legrandmedart.com
                </span>
              </li>
              <li>
                <span>
                  <strong>Media &amp; Communications:</strong>{" "}
                  media@legrandmedart.com
                </span>
              </li>
            </ul>

            <div style={{ marginTop: 22 }}>
              <Link href="/divisions" className="btn btn--outline">
                View all division contacts →
              </Link>
            </div>
          </div>

          <div>
            <span className="eyebrow">Request a Consultation / Enquiry</span>
            <h2 className="h2" style={{ marginTop: 10 }}>
              Send us a message.
            </h2>
            {/* BACKEND HOOK: connect form to API/email */}
            <form className="form" style={{ marginTop: 14 }}>
              <div className="field">
                <label className="label">Full name</label>
                <input className="input" placeholder="Your name" />
              </div>
              <div className="field">
                <label className="label">Email</label>
                <input
                  className="input"
                  type="email"
                  placeholder="you@organisation.com"
                />
              </div>
              <div className="field">
                <label className="label">Division / Department</label>
                <select className="select">
                  <option value="">General / Corporate Office</option>
                  {divisions.map((d) => (
                    <option key={d.slug} value={d.slug}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label className="label">Message</label>
                <textarea
                  className="textarea"
                  placeholder="Tell us about your enquiry, partnership or consultation request."
                />
              </div>
              <button type="button" className="btn btn--gold">
                Send enquiry
              </button>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}