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
            A professional environment for individuals interested in contributing to
            our multidisciplinary objectives.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Why Work With Us?</span>
            <h2 className="h2">Professional Development</h2>
          </div>
          <div className="grid grid--3">
            {[
              "Professional development",
              "Opportunities for learning",
              "Collaboration",
              "Innovation",
              "Multidisciplinary exposure",
              "Professional growth",
              "Meaningful contribution",
            ].map((item) => (
              <div key={item} className="card">
                <h3 className="card__title" style={{ fontSize: "0.95rem" }}>{item}</h3>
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
              Send your details and CV through this form. We are an equal opportunity
              employer committed to fair, professional and non-discriminatory recruitment.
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