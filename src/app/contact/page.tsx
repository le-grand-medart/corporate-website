import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeroSlideshow from "@/components/PageHeroSlideshow";
import EnquiryForm from "@/components/EnquiryForm";
import { brand } from "@/data/site";

export const metadata = {
  title: "Contact Us | LE GRAND MEDART",
  description:
    "Contact LE GRAND MEDART LTD for enquiries, partnerships, careers and institutional services.",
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
            We welcome enquiries about our services, partnerships, careers and
            institutional matters.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <h2 className="h2">Get in Touch</h2>
            <p className="lede" style={{ marginTop: 12 }}>
              <strong>Website:</strong> {brand.website}
              <br />
              <strong>Location:</strong> {brand.location}
            </p>
            <p className="lede" style={{ marginTop: 12 }}>
              Use the form to send an enquiry or submit an application. All messages
              are delivered directly to the relevant office.
            </p>
          </div>

          <div className="card" style={{ borderTopColor: "#F5B700" }}>
            <h3 className="card__title">Send an Enquiry / Application</h3>
            <EnquiryForm buttonText="Submit Enquiry" />
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}