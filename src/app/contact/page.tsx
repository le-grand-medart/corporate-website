import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeroSlideshow from "@/components/PageHeroSlideshow";
import EnquiryForm from "@/components/EnquiryForm";
import { brand } from "@/data/site";

export const metadata = {
  title: "Contact Us | LE GRAND MEDART",
  description:
    "Contact LE GRAND MEDART LTD — P.O BOX 7394-00100, Nairobi, Kenya. Tel: 188379949. Email: info@legrandmedart.com.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />

      <section className="page-hero">
        <PageHeroSlideshow />
        <div className="container">
          <span className="eyebrow">Connect With Us</span>
          <h1>Contact LE GRAND MEDART.</h1>
          <p className="lede" style={{ marginTop: 14 }}>
            We welcome enquiries about our clinical services, corporate wellness, professional
            training, language and culture, aeromedical coordination, enterprise finance, arts
            and studios, humanitarian action, sustainable development, careers and partnerships.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">Headquarters</span>
            <h2 className="h2" style={{ marginTop: 8 }}>Get in Touch</h2>
            <div
              className="card"
              style={{ marginTop: 16, borderTopColor: "#C9A227" }}
            >
              <p className="card__title" style={{ fontSize: "1.1rem" }}>LE GRAND MEDART</p>
              <p className="card__text" style={{ lineHeight: 1.9, fontSize: "1rem" }}>
                <strong>P.O BOX 7394-00100,</strong>
                <br />
                <strong>Nairobi, Kenya.</strong>
                <br />
                <strong>Tel:</strong> {brand.phone}
                <br />
                <strong>Email:</strong> {brand.email}
                <br />
                <strong>Website:</strong> {brand.website}
              </p>
            </div>
            <p className="lede" style={{ marginTop: 18 }}>
              For division-specific matters, you may also open the relevant division page under
              Our Divisions and submit a division enquiry directly. For career applications,
              partnership proposals or general institutional requests, use the form beside this
              section.
            </p>
          </div>

          <div className="card" style={{ borderTopColor: "#F5B700" }}>
            <h3 className="card__title">Send an Enquiry or Application</h3>
            <p className="card__text" style={{ marginBottom: 10 }}>
              All submissions are delivered privately to the institutional office.
            </p>
            <EnquiryForm buttonText="Submit Enquiry / Application" />
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}