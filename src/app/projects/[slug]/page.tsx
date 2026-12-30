import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PhotoGallery from "@/components/PhotoGallery";
import { divisions, siteProjects } from "@/data/site";

export function generateStaticParams() {
  return siteProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = siteProjects.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} | LE GRAND MEDART`,
    description: project.desc,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = siteProjects.find((p) => p.slug === slug);
  if (!project) notFound();

  const division = divisions.find((d) => d.slug === project.divisionSlug);

  return (
    <>
      <Navbar />

      <section
        className="page-hero"
        style={{
          background: `linear-gradient(135deg, #2b0009 0%, ${project.color} 58%, #102a54 100%)`,
        }}
      >
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/projects">Projects</Link>
            <span>/</span>
            <span>{project.title}</span>
          </div>
          <span className="eyebrow">{project.status} · {project.division}</span>
          <h1>{project.title}</h1>
          <p className="lede" style={{ marginTop: 12 }}>{project.desc}</p>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">Project Overview</span>
            <h2 className="h2" style={{ marginTop: 10 }}>{project.title}</h2>
            <p className="lede" style={{ marginTop: 14 }}>{project.desc}</p>

            <ul className="list-check" style={{ marginTop: 16 }}>
              <li><span><strong>Status:</strong> {project.status}</span></li>
              <li><span><strong>Responsible division:</strong> {project.division}</span></li>
              <li><span><strong>Focus:</strong> Practical delivery aligned with the institutional mission and 10·11·12 framework.</span></li>
            </ul>

            <div style={{ marginTop: 20, display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link href="/projects" className="btn-vivid btn-vivid--purple">
                ← Back to all projects
              </Link>
              {division && (
                <Link href={`/divisions/${division.slug}`} className="btn-vivid btn-vivid--blue">
                  View {division.name} →
                </Link>
              )}
            </div>
          </div>

          <div className="card" style={{ borderTopColor: project.color }}>
            <span className="card__num">Responsible Division</span>
            <h3 className="card__title">{project.division}</h3>
            {division && (
              <>
                <p className="card__text">{division.summary}</p>
                <p className="card__text" style={{ marginTop: 10 }}>
                  <strong>Lead:</strong> {division.lead} — {division.leadRole}
                </p>
                <p className="card__text" style={{ marginTop: 10 }}>
                  <strong>Enquiries:</strong> {division.enquiryEmail}
                </p>
                <div style={{ marginTop: 16 }}>
                  <Link href={`/divisions/${division.slug}`} className="btn-vivid btn-vivid--green">
                    Open division page →
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {division && division.gallery.length > 0 && (
        <section className="section section--light">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Project Gallery</span>
              <h2 className="h2">{division.name} in action</h2>
            </div>
            <PhotoGallery items={division.gallery} accent={project.color} />
          </div>
        </section>
      )}

      <section className="section section--vivid-gradient">
        <div className="container" style={{ textAlign: "center", maxWidth: 760, marginInline: "auto" }}>
          <span className="eyebrow eyebrow--vivid" style={{ justifyContent: "center" }}>
            Engage With This Project
          </span>
          <h2 className="h2 h2--white" style={{ marginTop: 10 }}>
            Support, partner or request more information.
          </h2>
          <div style={{ marginTop: 22, display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/contact" className="hero-btn hero-btn--gold">Contact Us</Link>
            <Link href="/partners" className="hero-btn hero-btn--green">Partnerships</Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}