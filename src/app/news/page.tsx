import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getAllImages, imageAt, siteNews } from "@/data/site";

export const metadata = {
  title: "News & Insights | LE GRAND MEDART",
  description:
    "Institutional updates, division announcements, project milestones and public notices from LE GRAND MEDART LTD.",
};

export default function NewsPage() {
  const pool = getAllImages();
  const img = (i: number) => imageAt(pool, i + 26);

  return (
    <>
      <Navbar />

      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>News &amp; Insights</span>
          </div>
          <span className="eyebrow">News and Institutional Updates</span>
          <h1>News &amp; Insights.</h1>
          <p className="lede" style={{ marginTop: 12 }}>
            The official public information platform for institutional developments,
            division updates, project milestones and public notices.
          </p>
        </div>
      </section>

      <section className="section section--vivid-gradient-2">
        <div className="container">
          <div className="news-cards">
            {siteNews.map((n, i) => {
              const photo = img(i);
              return (
                <Link key={n.slug} href={`/news/${n.slug}`} className="news-card-vivid">
                  <div
                    className="news-card-vivid__img"
                    style={
                      photo
                        ? { backgroundImage: `url(${photo})` }
                        : { background: "linear-gradient(135deg, #4c1d95, #be185d)" }
                    }
                  />
                  <div className="news-card-vivid__body">
                    <span className="news-card-vivid__date">{n.date}</span>
                    <h3>{n.title}</h3>
                    <p>{n.excerpt}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow eyebrow--vivid">Stay Informed</span>
            <h2 className="h2">Public announcements &amp; updates.</h2>
          </div>
          <div className="grid grid--3">
            <article className="card card--colorful">
              <span className="card__num">Institutional News</span>
              <h3 className="card__title">Corporate developments</h3>
              <p className="card__text">
                Major announcements, institutional milestones and new strategic
                initiatives across the group.
              </p>
            </article>
            <article className="card card--colorful" style={{ borderTopColor: "#2563EB" }}>
              <span className="card__num">Division Updates</span>
              <h3 className="card__title">Division activities</h3>
              <p className="card__text">
                New services, professional developments and achievements from our ten
                specialist divisions.
              </p>
            </article>
            <article className="card card--colorful" style={{ borderTopColor: "#10B981" }}>
              <span className="card__num">Project Updates</span>
              <h3 className="card__title">Milestones &amp; outcomes</h3>
              <p className="card__text">
                Project commencement announcements, implementation updates and
                verified outcomes.
              </p>
            </article>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}