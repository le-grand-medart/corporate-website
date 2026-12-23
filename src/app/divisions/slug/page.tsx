// src/app/divisions/[slug]/page.tsx

import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LeaderAvatar from "@/components/LeaderAvatar";
import { divisions } from "@/data/site";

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

      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/#divisions">Divisions</Link>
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
              <p className="lede" style={{ marginTop: 14 }}>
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
              <div className="detail-director__name">Focus</div>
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

      {/* SOURCES OF MONEY */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Sources of money</span>
            <h2 className="h2">How this division earns.</h2>
            <p className="lede">
              Each division earns and holds its money in its own company
              account. Restricted donations and grants never fund commercial
              activity.
            </p>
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
        </div>
      </section>

      {/* SERVICE PORTFOLIO */}
      <section className="section section--light">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Service portfolio</span>
            <h2 className="h2">What this division delivers.</h2>
          </div>

          <div className="grid grid--2">
            {division.portfolio.map((group) => (
              <div className="service-group" key={group.group}>
                <h3>{group.group}</h3>
                <div className="service-list">
                  {group.services.map((s) => (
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

      {/* ROLES & OPPORTUNITIES */}
      <section className="section">
        <div className="container split">
          <div>
            <div className="section-head" style={{ marginBottom: 18 }}>
              <span className="eyebrow">Executive &amp; operational roles</span>
              <h2 className="h2" style={{ fontSize: "clamp(1.5rem,2.6vw,2rem)" }}>
                Who runs the division.
              </h2>
            </div>

            <div style={{ display: "grid", gap: 12 }}>
              {division.roles.map((r) => (
                <div className="role-item" key={r.role}>
                  <strong>{r.role}</strong>
                  <span>{r.desc}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="section-head" style={{ marginBottom: 18 }}>
              <span className="eyebrow">Market opportunities</span>
              <h2 className="h2" style={{ fontSize: "clamp(1.5rem,2.6vw,2rem)" }}>
                Where growth comes from.
              </h2>
            </div>

            <div className="opp-grid">
              {division.opportunities.map((o) => (
                <div className="opp-item" key={o}>
                  {o}
                </div>
              ))}
            </div>

            <div style={{ marginTop: 28 }}>
              <Link href="/#contact" className="btn btn--gold">
                Enquire about {division.name}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* PREV / NEXT DIVISION */}
      <section className="section section--light" style={{ paddingTop: 40 }}>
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