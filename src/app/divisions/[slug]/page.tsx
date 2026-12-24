// src/app/divisions/[slug]/page.tsx

import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LeaderAvatar from "@/components/LeaderAvatar";
import { divisions } from "@/data/site";

// BACKEND HOOK: replace with API/database fetch when ready
export function generateStaticParams() {
  return divisions.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const division = divisions.find((d) => d.slug === slug);
  if (!division) return { title: "Division Not Found" };
  return {
    title: `${division.name} | LE GRAND MEDART`,
    description: division.summary,
  };
}

export default async function DivisionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = divisions.findIndex((d) => d.slug === slug);
  if (index === -1) notFound();

  const division = divisions[index];
  const prev = index > 0 ? divisions[index - 1] : null;
  const next = index < divisions.length - 1 ? divisions[index + 1] : null;

  return (
    <>
      <Navbar />

      {/* 1. DIVISION INTRODUCTION & ART */}
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/divisions">Our Divisions</Link>
            <span>/</span>
            <span>{division.name}</span>
          </div>

          <div className="page-hero__grid">
            <div>
              <span className="eyebrow">{division.number}</span>
              <h1>{division.name}</h1>
              {division.promise && (
                <p className="page-hero__promise">“{division.promise}”</p>
              )}
              <p className="lede" style={{ marginTop: 12 }}>
                {division.summary}
              </p>
            </div>

            <div className="page-hero__logo-box">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={division.logo} alt={division.name} />
            </div>
          </div>

          <div className="detail-meta">
            <div className="detail-director">
              <LeaderAvatar
                name={division.lead}
                photo={division.leadPhoto}
              />
              <div>
                <div className="detail-director__name">{division.lead}</div>
                <div className="detail-director__role">
                  {division.leadRole}
                </div>
              </div>
            </div>
            <div>
              <div className="detail-director__name">Division Focus</div>
              <div className="detail-director__role">{division.focus}</div>
            </div>
          </div>

          <div className="art-banner">
            <div className="art-pill">
              <strong>Application</strong>
              <span>{division.art.a}</span>
            </div>
            <div className="art-pill">
              <strong>Responsibility</strong>
              <span>{division.art.r}</span>
            </div>
            <div className="art-pill">
              <strong>Transformation</strong>
              <span>{division.art.t}</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2 & 3. MANDATE, STRATEGIC OBJECTIVES, VISION & MISSION */}
      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">
              Mandate, Vision &amp; Mission
            </span>
            <h2 className="h2" style={{ marginTop: 10 }}>
              {division.mandate}
            </h2>
            <p className="lede" style={{ marginTop: 14 }}>
              <strong>Vision:</strong> {division.vision}
            </p>
            <p className="lede" style={{ marginTop: 10 }}>
              <strong>Mission:</strong> {division.mission}
            </p>
          </div>

          <div>
            <span className="eyebrow">Strategic Objectives</span>
            <h2 className="h2" style={{ marginTop: 10, fontSize: "1.4rem" }}>
              What this division commits to deliver.
            </h2>
            <ul className="list-check" style={{ marginTop: 14 }}>
              {division.objectives.map((o) => (
                <li key={o}>
                  <span>{o}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4. CORE ACTIVITIES */}
      <section className="section section--light">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Core Activities</span>
            <h2 className="h2">Day-to-day work of the division.</h2>
          </div>
          <div className="opp-grid">
            {division.activities.map((a) => (
              <div className="opp-item" key={a}>
                {a}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SERVICES & PROGRAMMES (PORTFOLIO) */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Services &amp; Programmes</span>
            <h2 className="h2">Detailed service portfolio.</h2>
          </div>
          <div className="grid grid--2">
            {division.portfolio.map((g) => (
              <div className="service-group" key={g.group}>
                <h3>{g.group}</h3>
                <div className="service-list">
                  {g.services.map((s) => (
                    <div className="service-item" key={s.name}>
                      <strong>{s.name}</strong>
                      <span>{s.desc}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SOURCES OF MONEY & MARKET OPPORTUNITIES */}
      <section className="section section--light">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Sustainability &amp; Income</span>
            <h2 className="h2">
              Sources of money &amp; market opportunities.
            </h2>
          </div>

          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Income stream</th>
                  <th>How it is earned</th>
                  <th>Billing basis</th>
                  <th>Who pays</th>
                </tr>
              </thead>
              <tbody>
                {division.income.map((row) => (
                  <tr key={row.stream}>
                    <td>{row.stream}</td>
                    <td>{row.how}</td>
                    <td>{row.basis}</td>
                    <td>{row.payer}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="opp-grid" style={{ marginTop: 20 }}>
            {division.opportunities.map((o) => (
              <div className="opp-item" key={o}>
                {o}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6 & 7. PROJECTS, PARTNERSHIPS & LEADERSHIP */}
      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">Projects &amp; Initiatives</span>
            <h2 className="h2" style={{ marginTop: 8, fontSize: "1.5rem" }}>
              Ongoing and planned work.
            </h2>
            <div style={{ display: "grid", gap: 10, marginTop: 14 }}>
              {division.projects.map((p) => (
                <div className="role-item" key={p.title}>
                  <strong>
                    {p.title}{" "}
                    <span
                      style={{
                        color: "#C9A227",
                        fontSize: "0.72rem",
                        textTransform: "uppercase",
                      }}
                    >
                      · {p.status}
                    </span>
                  </strong>
                  <span>{p.desc}</span>
                </div>
              ))}
            </div>

            <span
              className="eyebrow"
              style={{ marginTop: 26, display: "inline-flex" }}
            >
              Partnerships
            </span>
            <h2 className="h2" style={{ marginTop: 8, fontSize: "1.5rem" }}>
              Who we collaborate with.
            </h2>
            <ul className="list-check" style={{ marginTop: 12 }}>
              {division.partnerships.map((p) => (
                <li key={p}>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span className="eyebrow">Leadership &amp; Contacts</span>
            <h2 className="h2" style={{ marginTop: 8, fontSize: "1.5rem" }}>
              Division management &amp; roles.
            </h2>

            <div style={{ display: "grid", gap: 10, marginTop: 14 }}>
              {division.roles.map((r) => (
                <div className="role-item" key={r.role}>
                  <strong>{r.role}</strong>
                  <span>{r.desc}</span>
                </div>
              ))}
            </div>

            <div className="card" style={{ marginTop: 16 }}>
              <span className="card__num">Division Lead</span>
              <div className="card__title">{division.lead}</div>
              <p className="card__text">{division.leadRole}</p>
              <p className="card__text">
                <strong>Enquiries:</strong> {division.enquiryEmail}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 9. GALLERY (BACKEND-READY PLACEHOLDER) */}
      <section className="section section--light">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Gallery &amp; Imagery</span>
            <h2 className="h2">Division photos &amp; visual updates.</h2>
          </div>
          {division.gallery.length > 0 ? (
            <div className="gallery-grid">
              {division.gallery.map((img) => (
                <figure key={img.src} style={{ margin: 0 }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img.src}
                    alt={img.caption}
                    style={{ borderRadius: 12 }}
                  />
                  <figcaption
                    style={{
                      fontSize: "0.8rem",
                      color: "#4b4f56",
                      marginTop: 6,
                    }}
                  >
                    {img.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <div className="gallery-empty">
              Photos for <strong>{division.name}</strong> will appear here once
              added to <code>public/images/gallery/</code> via the backend /
              content admin.
            </div>
          )}
        </div>
      </section>

      {/* 10. ENQUIRY / ENGAGEMENT FORM */}
      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">Division Enquiry</span>
            <h2 className="h2" style={{ marginTop: 8 }}>
              Engage {division.name}.
            </h2>
            <p className="lede" style={{ marginTop: 10 }}>
              Send an enquiry directly to this division’s team. This form is
              ready to be connected to your backend API or email service.
            </p>
            <p className="lede" style={{ marginTop: 8 }}>
              Direct contact: <strong>{division.enquiryEmail}</strong>
            </p>
          </div>

          <form className="form">
            <div className="field">
              <label className="label">Full name</label>
              <input className="input" placeholder="Your full name" />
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
              <label className="label">Subject / Service</label>
              <input
                className="input"
                placeholder={`Enquiry for ${division.name}`}
              />
            </div>
            <div className="field">
              <label className="label">Message</label>
              <textarea
                className="textarea"
                placeholder={`Tell us what you need from ${division.name}`}
              />
            </div>
            <button type="button" className="btn btn--gold">
              Send division enquiry
            </button>
          </form>
        </div>
      </section>

      {/* PREV / NEXT DIVISION */}
      <section className="section section--light" style={{ paddingTop: 32 }}>
        <div className="container">
          <div className="div-nav">
            {prev ? (
              <Link
                href={`/divisions/${prev.slug}`}
                className="btn btn--outline"
              >
                ← {prev.number}: {prev.name}
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link
                href={`/divisions/${next.slug}`}
                className="btn btn--outline"
              >
                {next.number}: {next.name} →
              </Link>
            ) : (
              <span />
            )}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}