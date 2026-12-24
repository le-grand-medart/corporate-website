// src/app/projects/[slug]/page.tsx

import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { siteProjects } from "@/data/site";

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

  return (
    <>
      <Navbar />

      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/projects">Projects</Link>
            <span>/</span>
            <span>{project.title}</span>
          </div>
          <span className="eyebrow">
            {project.status} · {project.division}
          </span>
          <h1>{project.title}</h1>
          <p className="lede" style={{ marginTop: 12 }}>
            {project.desc}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">Implementation &amp; Impact</span>
            <h2 className="h2" style={{ marginTop: 10 }}>
              Milestones &amp; measurable outcomes.
            </h2>
            <p className="lede" style={{ marginTop: 12 }}>
              This project page is structured for backend updates including
              detailed milestones, beneficiary numbers, partner contributions
              and evaluation reports.
            </p>
          </div>

          <div className="card">
            <span className="card__num">Division</span>
            <h3 className="card__title">{project.division}</h3>
            <p className="card__text">Status: {project.status}</p>
            <div style={{ marginTop: 12, display: "flex", gap: 10, flexWrap: "wrap" }}>
              <Link
                href={`/divisions/${project.divisionSlug}`}
                className="btn btn--outline"
              >
                View division page →
              </Link>
              <Link href="/contact" className="btn btn--gold">
                Partner on this initiative
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}