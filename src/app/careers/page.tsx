import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeroSlideshow from "@/components/PageHeroSlideshow";
import EnquiryForm from "@/components/EnquiryForm";

export const metadata = {
  title: "Careers | LE GRAND MEDART",
  description:
    "Careers and opportunities at LE GRAND MEDART LTD — a professional environment for individuals contributing to multidisciplinary objectives.",
};

export default function CareersPage() {
  return (
    <>
      <Navbar />

      <section className="page-hero">
        <PageHeroSlideshow />
        <div className="container">
          <span className="eyebrow">Careers</span>
          <h1>Careers at LE GRAND MEDART.</h1>
          <p className="lede" style={{ marginTop: 14 }}>
            A professional environment for individuals interested in contributing to our
            multidisciplinary objectives across healthcare, education, corporate wellness,
            aeromedical, finance, arts, technology, humanitarian action and sustainable
            development.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Why Work With Us?</span>
            <h2 className="h2">Professional development &amp; meaningful contribution.</h2>
          </div>
          <div className="grid grid--3">
            {[
              { t: "Professional development", d: "Structured CPD, accredited courses and mentorship across clinical, technical and enterprise roles." },
              { t: "Opportunities for learning", d: "Exposure to cross-divisional projects, digital systems, governance and practical field delivery." },
              { t: "Collaboration", d: "Work alongside specialist directors, partnering teams and external institutional partners." },
              { t: "Innovation", d: "Contribute to digital health, creative media, technology automation and enterprise solutions." },
              { t: "Multidisciplinary exposure", d: "Build career breadth across ten specialised divisions under one institution." },
              { t: "Professional growth", d: "Clear reporting lines, defined roles and performance accountability." },
              { t: "Meaningful contribution", d: "Make measurable impact on patients, learners, workplaces, enterprises and communities." },
            ].map((item) => (
              <div key={item.t} className="card">
                <h3 className="card__title" style={{ fontSize: "0.95rem" }}>{item.t}</h3>
                <p className="card__text">{item.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--light">
        <div className="container split">
          <div>
            <span className="eyebrow">Recruitment Process</span>
            <h2 className="h2" style={{ marginTop: 8 }}>How We Hire</h2>
            <p className="lede" style={{ marginTop: 12 }}>
              We recruit fairly and professionally. Our process includes vacancy announcement,
              application submission, application review, shortlisting, interview, and selection
              with clear communication.
            </p>
            <div className="card" style={{ marginTop: 16 }}>
              <ul className="list-check">
                <li><span>Vacancy announcement</span></li>
                <li><span>Application submission</span></li>
                <li><span>Application review</span></li>
                <li><span>Shortlisting</span></li>
                <li><span>Interview</span></li>
                <li><span>Selection and communication</span></li>
              </ul>
            </div>
          </div>
          <div>
            <span className="eyebrow">Apply Now</span>
            <h2 className="h2" style={{ marginTop: 8 }}>Submit Your Application</h2>
            <p className="lede" style={{ marginTop: 10, marginBottom: 16 }}>
              Send your details, preferred division and CV summary through this form. We are an
              equal opportunity employer committed to fair, professional and non-discriminatory
              recruitment.
            </p>
            <EnquiryForm
              subjectDefault="Job Application / Career Enquiry"
              buttonText="Submit Application"
            />
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}