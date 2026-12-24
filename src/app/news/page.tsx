// src/app/news/page.tsx

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { siteNews } from "@/data/site";

export const metadata = {
  title: "News & Insights | LE GRAND MEDART",
  description:
    "Corporate announcements, news updates, articles, press releases and events.",
};

export default function NewsPage() {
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
          <span className="eyebrow">News &amp; Insights</span>
          <h1>Latest from the group.</h1>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid grid--3">
            {siteNews.map((n) => (
              <Link key={n.slug} href={`/news/${n.slug}`} className="card">
                <span className="card__num">{n.date}</span>
                <h3 className="card__title">{n.title}</h3>
                <p className="card__text">{n.excerpt}</p>
                <span className="card__promise">Read article →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}