import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DivisionLogo from "@/components/DivisionLogo";
import PhotoGallery from "@/components/PhotoGallery";
import HeroCarousel from "@/components/HeroCarousel";
import {
  brand,
  divisions,
  generalGallery,
  getAllImages,
  heroImage,
  imageAt,
  pageHeroes,
  pillars,
  siteNews,
  sitePartners,
  siteProjects,
  siteServices,
  siteTestimonials,
} from "@/data/site";

function buildHeroSlides() {
  const slides: { src: string; caption: string }[] = [];
  const seen = new Set<string>();
  const add = (src: string | undefined, caption: string) => {
    if (!src || seen.has(src)) return;
    seen.add(src);
    slides.push({ src, caption });
  };

  const TARGET = 14;

  add(heroImage, "LE GRAND MEDART");
  for (const [key, src] of Object.entries(pageHeroes)) {
    if (slides.length >= TARGET) break;
    add(src, key.replace(/^page-/, "").replace(/[-_]/g, " "));
  }
  for (const g of generalGallery) {
    if (slides.length >= TARGET) break;
    add(g.src, g.caption);
  }
  for (const d of divisions) {
    for (const g of d.gallery) {
      if (slides.length >= TARGET) break;
      add(g.src, g.caption);
    }
    if (slides.length >= TARGET) break;
  }
  return slides;
}

export default function Home() {
  const heroSlides = buildHeroSlides();
  const pool = getAllImages();
  const img = (i: number) => imageAt(pool, i);

  return (
    <>
      <Navbar />

      {/* ===== FULL-BLEED HERO WITH 14+ SLIDING IMAGES ===== */}
      <section className="hero-vivid">
        <HeroCarousel images={heroSlides} interval={5000} />
        <div className="hero-vivid__content">
          <span className="hero-vivid__hashtag">{brand.identityLine}</span>
          <h1 className="hero-vivid__title">
            Where Care Meets <em>Innovation</em>
            <br />
            and <em>Creativity</em>
          </h1>
          <p className="hero-vivid__subtitle">{brand.motto}</p>
          <div className="hero-vivid__actions">
            <Link href="/divisions" className="hero-btn hero-btn--gold">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <path d="M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20z" />
              </svg>
              Explore Ten Divisions
            </Link>
            <Link href="/contact" className="hero-btn hero-btn--green">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              Partner With Us
            </Link>
          </div>
        </div>
      </section>

      {/* ===== VIVID STATS STRIP ===== */}
      <section className="vivid-stats">
        <div className="container">
          <div className="vivid-stats__grid">
            {[
              { v: "10", l: "Specialist Divisions", c: "#F5B700" },
              { v: "12", l: "Institutional Pillars", c: "#22D3EE" },
              { v: "2027–37", l: "Framework Period", c: "#F472B6" },
              { v: "1", l: "Parent Institution", c: "#A3E635" },
            ].map((s) => (
              <div key={s.l} className="vivid-stats__cell">
                <div className="vivid-stats__value" style={{ color: s.c }}>{s.v}</div>
                <div className="vivid-stats__label">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== WHO WE ARE — DETAILED OVERVIEW ===== */}
      <section className="section section--white">
        <div className="container">
          <div className="overview-grid">
            <div className="overview-grid__text">
              <span className="eyebrow eyebrow--vivid">Who We Are · Institutional Overview</span>
              <h2 className="h2">An African multidisciplinary institution built for lasting impact.</h2>
              <p className="lede" style={{ marginTop: 12 }}>
                <strong>{brand.legalName}</strong> is a Kenyan multidisciplinary institution
                bringing together ten specialised divisions under one governance, financial
                and shared-service framework.
              </p>
              <p className="lede" style={{ marginTop: 12 }}>
                {brand.overview}
              </p>
              <p className="lede" style={{ marginTop: 12 }}>
                Our institutional philosophy — <strong>10 · 11 · 12</strong> — explains how we
                operate: ten divisions, ten values and ten founding roles build the institution;
                executive and partnering leadership governs excellence; and Pillar 12 protects
                the future through group-wide insurance and protection.
              </p>
              <ul className="list-check" style={{ marginTop: 16 }}>
                <li><span><strong>Independent divisions:</strong> each division operates with its own director, accounts, compliance registers and service portfolio.</span></li>
                <li><span><strong>Shared institutional services:</strong> strategy, finance, brand, technology and partnerships support every division.</span></li>
                <li><span><strong>Strict accountability:</strong> restricted grants and donor funds are ring-fenced and never used for commercial activity.</span></li>
                <li><span><strong>Weekly executive reporting:</strong> divisional directors report to the Managing Director &amp; CEO on results, safety, licences and money.</span></li>
              </ul>
              <div style={{ marginTop: 20, display: "flex", gap: 12, flexWrap: "wrap" }}>
                <Link href="/about" className="btn-vivid btn-vivid--purple">Read more about the institution →</Link>
                <Link href="/leadership" className="btn-vivid btn-vivid--blue">Leadership &amp; Governance →</Link>
              </div>
            </div>
            <div className="overview-grid__images">
              <div className="overview-photo overview-photo--a" style={{ backgroundImage: `url(${img(0)})` }} />
              <div className="overview-photo overview-photo--b" style={{ backgroundImage: `url(${img(1)})` }} />
              <div className="overview-photo overview-photo--c" style={{ backgroundImage: `url(${img(2)})` }} />
              <div className="overview-photo overview-photo--d" style={{ backgroundImage: `url(${img(3)})` }} />
            </div>
          </div>
        </div>
      </section>

      {/* ===== WHAT WE DO — DETAILED EXPLANATION ===== */}
      <section className="section section--color-band">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow eyebrow--vivid">What We Do</span>
            <h2 className="h2">Detailed services across our ten divisions.</h2>
            <p className="lede">{brand.whatWeDoDetail}</p>
          </div>
          <div className="grid grid--4">
            {[
              { t: "Clinical & Preventive Healthcare", d: "Outpatient consultations, diagnostics, pharmacy, home-based nursing, chronic disease management, wound care, telemedicine and community screening." },
              { t: "Language, Translation & Culture", d: "French language courses, corporate French, DELF/DALF preparation, English–French translation, interpretation and Le Petit Café cultural experiences." },
              { t: "Occupational Health & Wellness", d: "Pre-employment assessments, workplace screenings, wellness programmes, safety audits, first-aid training and corporate medical consultancy." },
              { t: "Accredited Professional Training", d: "Clinical short courses, CPD modules, emergency certification, digital health training and aviation medicine awareness." },
              { t: "Aeromedical Patient Mobility", d: "International patient transfer coordination, qualified clinical escorts, medical clearance and airline-hospital assistance partnerships." },
              { t: "Networking & Enterprise Marketplace", d: "Professional memberships, ethical matchmaking, verified provider listings, disclosed-commission marketplace and cyber training." },
              { t: "Responsible Enterprise Finance", d: "Regulated small-business lending, financial literacy programmes and linkage to licensed insurance and finance partners." },
              { t: "Arts, Media & Le Grand Studios", d: "Stage, music, film, festivals, cultural showcases, commissioned creative productions and media work through Le Grand Studios." },
              { t: "Humanitarian & Community Action", d: "Agribusiness, poultry, food processing, community connectivity and accountable charitable field programmes." },
              { t: "Public Health & Sustainability", d: "Donor-funded public health programmes, county contracts, monitoring, evaluation, impact reporting and resilience projects." },
              { t: "Governance, Legal & Compliance", d: "Board governance, contract registers, trademarks, regulatory compliance, conflict-of-interest registers and policy frameworks." },
              { t: "Technology, Systems & Innovation", d: "Cybersecurity, cloud hosting, business automation, digital learning, digital health support and data protection compliance." },
            ].map((item) => (
              <article className="card card--colorful" key={item.t}>
                <h3 className="card__title" style={{ fontSize: "0.98rem" }}>{item.t}</h3>
                <p className="card__text">{item.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TEN DIVISIONS ===== */}
      <section id="divisions" className="section section--vivid-gradient">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow eyebrow--vivid">Our Ten Specialist Divisions</span>
            <h2 className="h2 h2--white">One institution. Ten divisions. One greater impact.</h2>
            <p className="lede lede--white">
              Each division is a specialised unit with a defined mandate, leadership structure,
              service portfolio, photo gallery and measurable objectives. Click any division to
              explore its full work, activities and enquiry form.
            </p>
          </div>

          <div className="division-cards">
            {divisions.map((d, i) => {
              const cover = d.gallery[0]?.src || img(i);
              return (
                <Link key={d.slug} href={`/divisions/${d.slug}`} className="division-card">
                  <div className="division-card__bg" style={{ backgroundImage: `url(${cover})` }} />
                  <div className="division-card__overlay" style={{ background: `linear-gradient(180deg, transparent 25%, ${d.accent}f0 100%)` }} />
                  <div className="division-card__logo">
                    <DivisionLogo src={d.logo} alt={d.name} number={d.number} />
                  </div>
                  <div className="division-card__content">
                    <span className="division-card__num">{d.number}</span>
                    <span className="division-card__name">{d.name}</span>
                    <span className="division-card__focus">{d.focus}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== FEATURED SERVICES ===== */}
      <section className="section section--white">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow eyebrow--vivid">Featured Services</span>
            <h2 className="h2">Practical, ethical solutions across the group.</h2>
            <p className="lede">
              Every service we deliver is backed by clear governance, qualified professionals,
              transparent pricing, regulatory compliance and measurable reporting.
            </p>
          </div>
          <div className="service-cards">
            {siteServices.slice(0, 6).map((s, i) => {
              const photo = img(4 + i);
              return (
                <Link key={s.slug} href={`/services/${s.slug}`} className="service-card-vivid">
                  <div className="service-card-vivid__bg" style={{ backgroundImage: `url(${photo})` }} />
                  <div className="service-card-vivid__overlay" style={{ background: `linear-gradient(180deg, transparent 15%, ${s.color}ee 100%)` }} />
                  <div className="service-card-vivid__content">
                    <h3>{s.title}</h3>
                    <p>{s.desc}</p>
                    <span className="service-card-vivid__cta">Read more →</span>
                  </div>
                </Link>
              );
            })}
          </div>
          <div style={{ marginTop: 26, textAlign: "center" }}>
            <Link href="/services" className="btn-vivid btn-vivid--blue">View all services &amp; solutions →</Link>
          </div>
        </div>
      </section>

      {/* ===== CORPORATE GALLERY ===== */}
      {generalGallery.length > 0 && (
        <section className="section section--vivid-gradient-2">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow eyebrow--vivid">Corporate Gallery</span>
              <h2 className="h2 h2--white">Institutional moments &amp; community events.</h2>
              <p className="lede lede--white">
                A visual record of our work across healthcare, education, enterprise, arts and
                community development.
              </p>
            </div>
            <PhotoGallery items={generalGallery.slice(0, 12)} accent="#F5B700" />
          </div>
        </section>
      )}

      {/* ===== STRATEGIC PROJECTS ===== */}
      <section className="section section--white">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow eyebrow--vivid">Strategic Projects</span>
            <h2 className="h2">Flagship initiatives and milestones.</h2>
            <p className="lede">
              Our projects translate institutional objectives into practical delivery across
              communities, workplaces, hospitals, schools and counties.
            </p>
          </div>
          <div className="project-cards">
            {siteProjects.slice(0, 3).map((p, i) => {
              const photo = img(10 + i);
              return (
                <Link key={p.slug} href={`/projects/${p.slug}`} className="project-card-vivid">
                  <div className="project-card-vivid__img" style={{ backgroundImage: `url(${photo})` }} />
                  <div className="project-card-vivid__body">
                    <span className="project-card-vivid__status" style={{ background: p.color }}>{p.status}</span>
                    <h3>{p.title}</h3>
                    <p>{p.desc}</p>
                    <span className="project-card-vivid__div">{p.division}</span>
                  </div>
                </Link>
              );
            })}
          </div>
          <div style={{ marginTop: 26, textAlign: "center" }}>
            <Link href="/projects" className="btn-vivid btn-vivid--green">All projects &amp; initiatives →</Link>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="section section--vivid-gradient">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow eyebrow--vivid">Testimonials</span>
            <h2 className="h2 h2--white">What partners and clients say.</h2>
          </div>
          <div className="testimonial-cards">
            {siteTestimonials.slice(0, 3).map((t, i) => {
              const photo = img(14 + i);
              return (
                <article key={t.name} className="testimonial-card-vivid">
                  <div className="testimonial-card-vivid__bg" style={{ backgroundImage: `url(${photo})` }} />
                  <div className="testimonial-card-vivid__overlay" />
                  <div className="testimonial-card-vivid__content">
                    <p className="testimonial-card-vivid__quote">“{t.quote}”</p>
                    <div className="testimonial-card-vivid__name">{t.name}</div>
                    <div className="testimonial-card-vivid__role">{t.role}</div>
                  </div>
                </article>
              );
            })}
          </div>
          <div style={{ marginTop: 26, textAlign: "center" }}>
            <Link href="/testimonials" className="btn-vivid btn-vivid--white">View all testimonials →</Link>
          </div>
        </div>
      </section>

      {/* ===== PARTNERS ===== */}
      <section className="section section--white">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow eyebrow--vivid">Partners &amp; Affiliations</span>
            <h2 className="h2">We deliver through strong institutional partnerships.</h2>
            <p className="lede">
              We collaborate with hospitals, diagnostic networks, airlines, schools, universities,
              county governments, insurers, development partners and cultural institutions.
            </p>
          </div>
          <div className="partner-strip">
            {sitePartners.map((name, i) => (
              <div key={name} className="partner-chip">
                <div className="partner-chip__img" style={{ backgroundImage: `url(${img(20 + i)})` }} />
                <span>{name}</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 26, textAlign: "center" }}>
            <Link href="/partners" className="btn-vivid btn-vivid--purple">Explore partnership opportunities →</Link>
          </div>
        </div>
      </section>

      {/* ===== NEWS ===== */}
      <section className="section section--vivid-gradient-2">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow eyebrow--vivid">Latest News</span>
            <h2 className="h2 h2--white">News &amp; institutional insights.</h2>
          </div>
          <div className="news-cards">
            {siteNews.slice(0, 3).map((n, i) => {
              const photo = img(26 + i);
              return (
                <Link key={n.slug} href={`/news/${n.slug}`} className="news-card-vivid">
                  <div className="news-card-vivid__img" style={{ backgroundImage: `url(${photo})` }} />
                  <div className="news-card-vivid__body">
                    <span className="news-card-vivid__date">{n.date}</span>
                    <h3>{n.title}</h3>
                    <p>{n.excerpt}</p>
                  </div>
                </Link>
              );
            })}
          </div>
          <div style={{ marginTop: 26, textAlign: "center" }}>
            <Link href="/news" className="btn-vivid btn-vivid--white">All news &amp; updates →</Link>
          </div>
        </div>
      </section>

      {/* ===== 10 · 11 · 12 PHILOSOPHY ===== */}
      <section className="section section--image-bg" style={{ backgroundImage: `url(${img(30)})` }}>
        <div className="section--image-bg__overlay" />
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div className="section-head">
            <span className="eyebrow eyebrow--vivid">The 10 · 11 · 12 philosophy</span>
            <h2 className="h2 h2--white">{brand.philosophy}</h2>
            <p className="lede lede--white">{brand.philosophyDetail}</p>
          </div>
          <div className="pillar-cards">
            {pillars.map((p) => (
              <article key={p.number} className="pillar-card-vivid">
                <div className="pillar-card-vivid__number">{p.number}</div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CONTACT CTA WITH FULL DETAILS ===== */}
      <section className="section section--cta-image" style={{ backgroundImage: `url(${img(33)})` }}>
        <div className="section--cta-image__overlay" />
        <div className="container" style={{ position: "relative", zIndex: 1, textAlign: "center", maxWidth: 860, marginInline: "auto" }}>
          <span className="eyebrow eyebrow--vivid" style={{ justifyContent: "center" }}>Connect With Us</span>
          <h2 className="h2 h2--white" style={{ marginTop: 12 }}>Let&apos;s build something that lasts.</h2>
          <p className="lede lede--white" style={{ margin: "16px auto 10px" }}>
            For healthcare, corporate wellness, language training, professional education,
            aeromedical coordination, enterprise finance, creative productions, humanitarian
            programmes, sustainability projects, tenders or institutional partnerships, contact
            our Nairobi headquarters.
          </p>
          <div style={{ marginTop: 18, color: "#fff", fontSize: "0.98rem", lineHeight: 1.8 }}>
            <div><strong>LE GRAND MEDART</strong></div>
            <div>{brand.postalAddress}</div>
            <div>Tel: <strong>{brand.phone}</strong> · Email: <strong>{brand.email}</strong></div>
          </div>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap", marginTop: 24 }}>
            <Link href="/contact" className="hero-btn hero-btn--gold">Contact Us</Link>
            <Link href="/careers" className="hero-btn hero-btn--blue">Careers</Link>
            <Link href="/resources" className="hero-btn hero-btn--green">Resources &amp; Publications</Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}