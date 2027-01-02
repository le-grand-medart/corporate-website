import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PhotoGallery from "@/components/PhotoGallery";
import PageHeroSlideshow from "@/components/PageHeroSlideshow";
import EnquiryForm from "@/components/EnquiryForm";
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
        <PageHeroSlideshow extraImage={division.gallery?.[0]?.src} />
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
            <div>
              <div className="detail-director__name">Division Leadership</div>
              <div className="detail-director__role">{division.lead}</div>
            </div>
            <div>
              <div className="detail-director__name">Group Reporting Line</div>
              <div className="detail-director__role">{division.leadRole}</div>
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

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">Mandate, Vision &amp; Mission</span>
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
                <li key={o}><span>{o}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section--color-band">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Core Activities</span>
            <h2 className="h2">Day-to-day work of the division.</h2>
          </div>
          <div className="opp-grid">
            {division.activities.map((a) => (
              <div
                className="opp-item"
                key={a}
                style={{ borderLeftColor: division.accent }}
              >
                {a}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Services &amp; Programmes</span>
            <h2 className="h2">Detailed service portfolio.</h2>
          </div>
          <div className="grid grid--2">
            {division.portfolio.map((g) => (
              <div
                className="service-group"
                key={g.group}
                style={{ borderTopColor: division.accent }}
              >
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

      <section className="section section--light">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Photo Gallery</span>
            <h2 className="h2">
              {division.name} in action ({division.gallery.length} photos).
            </h2>
            <p className="lede">
              Click any photo to view full size and browse through the gallery.
            </p>
          </div>
          <PhotoGallery
            items={division.gallery}
            accent={division.accent}
            emptyText={`Photos for ${division.name} will appear here once placed in public/images/gallery/${division.slug}/ and you run npm run scan.`}
          />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Market Opportunities</span>
            <h2 className="h2">Where we see potential.</h2>
          </div>
          <div className="opp-grid">
            {division.opportunities.map((o) => (
              <div
                className="opp-item"
                key={o}
                style={{ borderLeftColor: division.accent }}
              >
                {o}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--light">
        <div className="container split">
          <div>
            <span className="eyebrow">Projects &amp; Initiatives</span>
            <h2 className="h2" style={{ marginTop: 8, fontSize: "1.5rem" }}>
              Ongoing and planned work.
            </h2>
            <div style={{ display: "grid", gap: 10, marginTop: 14 }}>
              {division.projects.map((p) => (
                <div
                  className="role-item"
                  key={p.title}
                  style={{ borderLeftColor: division.accent }}
                >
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
                <li key={p}><span>{p}</span></li>
              ))}
            </ul>
          </div>

          <div>
            <span className="eyebrow">Leadership &amp; Roles</span>
            <h2 className="h2" style={{ marginTop: 8, fontSize: "1.5rem" }}>
              Executive &amp; operational roles.
            </h2>
            <div style={{ display: "grid", gap: 10, marginTop: 14 }}>
              {division.roles.map((r) => (
                <div className="role-item" key={r.role}>
                  <strong>{r.role}</strong>
                  <span>{r.desc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">Division Enquiry / Application</span>
            <h2 className="h2" style={{ marginTop: 8 }}>
              Engage {division.name}.
            </h2>
            <p className="lede" style={{ marginTop: 10 }}>
              Submit your enquiry or application directly through this form. Your message is
              delivered privately to the relevant division office.
            </p>
          </div>

          <EnquiryForm
            divisionName={division.name}
            subjectDefault={`Enquiry for ${division.name}`}
            buttonText="Send Division Enquiry"
          />
        </div>
      </section>

      <section className="section section--light" style={{ paddingTop: 32 }}>
        <div className="container">
          <div className="div-nav">
            {prev ? (
              <Link href={`/divisions/${prev.slug}`} className="btn btn--outline">
                ← {prev.number}: {prev.name}
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link href={`/divisions/${next.slug}`} className="btn btn--outline">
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