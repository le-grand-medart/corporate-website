// src/app/careers/page.tsx

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

export const metadata = {
  title: "Careers | LE GRAND MEDART",
  description:
    "Careers overview, current vacancies, internships, recruitment process and application.",
};

export default function CareersPage() {
  return (
    <>
      <Navbar />

      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Careers</span>
          </div>
          <span className="eyebrow">Careers</span>
          <h1>Build your career with LE GRAND MEDART.</h1>
          <p className="lede" style={{ marginTop: 12 }}>
            Join a multidisciplinary institution across ten specialist
            divisions and group shared services.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">Opportunities &amp; Recruitment</span>
            <h2 className="h2" style={{ marginTop: 10 }}>
              Current &amp; upcoming areas.
            </h2>
            <ul className="list-check" style={{ marginTop: 14 }}>
              <li>
                <span>Clinical, nursing &amp; home care roles (Healthcare)</span>
              </li>
              <li>
                <span>French trainers, translators &amp; exam coordinators</span>
              </li>
              <li>
                <span>Occupational health &amp; corporate wellness officers</span>
              </li>
              <li>
                <span>Aeromedical transfer coordinators &amp; clinical escorts</span>
              </li>
              <li>
                <span>Finance, grants &amp; field programme officers</span>
              </li>
              <li>
                <span>Creative production &amp; studio roles (Artemis)</span>
              </li>
            </ul>
            <p className="lede" style={{ marginTop: 14 }}>
              Internship and graduate attachment opportunities are available
              across divisions when advertised.
            </p>
          </div>

          <div>
            <span className="eyebrow">Submit an Application</span>
            <h2 className="h2" style={{ marginTop: 10 }}>
              Apply to join the team.
            </h2>
            {/* BACKEND HOOK: connect form to careers API/email */}
            <form className="form" style={{ marginTop: 14 }}>
              <div className="field">
                <label className="label">Full name</label>
                <input className="input" placeholder="Your full name" />
              </div>
              <div className="field">
                <label className="label">Email</label>
                <input
                  className="input"
                  type="email"
                  placeholder="you@email.com"
                />
              </div>
              <div className="field">
                <label className="label">Role / Division of interest</label>
                <input
                  className="input"
                  placeholder="e.g. Nursing, Français Connect, Finance"
                />
              </div>
              <div className="field">
                <label className="label">Brief profile / cover note</label>
                <textarea
                  className="textarea"
                  placeholder="Tell us about your experience and qualifications"
                />
              </div>
              <button type="button" className="btn btn--gold">
                Submit application
              </button>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}