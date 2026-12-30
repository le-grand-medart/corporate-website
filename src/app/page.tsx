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

  add(heroImage, "LE GRAND MEDART");
  for (const [key, src] of Object.entries(pageHeroes)) {
    if (slides.length >= 8) break;
    add(src, key.replace(/^page-/, "").replace(/[-_]/g, " "));
  }
  for (const g of generalGallery) {
    if (slides.length >= 8) break;
    add(g.src, g.caption);
  }
  if (slides.length < 8) {
    for (const d of divisions) {
      for (const g of d.gallery) {
        if (slides.length >= 8) break;
        add(g.src, g.caption);
      }
      if (slides.length >= 8) break;
    }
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

      {/* ===== FULL-BLEED HERO ===== */}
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

      {/* ===== OVERVIEW with image collage ===== */}
      <section className="section section--white">
        <div className="container">
          <div className="overview-grid">
            <div className="overview-grid__text">
              <span className="eyebrow eyebrow--vivid">Company Overview</span>
              <h2 className="h2">An African multidisciplinary institution.</h2>
              <p className="lede"><strong>Vision:</strong> {brand.vision}</p>
              <p className="lede"><strong>Mission:</strong> {brand.mission}</p>
              <ul className="list-check" style={{ marginTop: 16 }}>
                <li><span><strong>Independent divisions:</strong> each has its own director, accounts and service standard.</span></li>
                <li><span><strong>Shared services:</strong> governance, finance, brand, technology and partnerships support every division.</span></li>
                <li><span><strong>Accountability:</strong> restricted grants ring-fenced; licences and donor funds tracked.</span></li>
              </ul>
              <div style={{ marginTop: 20 }}>
                <Link href="/about" className="btn-vivid btn-vivid--purple">Read more about the institution →</Link>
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

      {/* ===== TEN DIVISIONS with photo tiles ===== */}
      <section id="divisions" className="section section--vivid-gradient">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow eyebrow--vivid">Our Divisions</span>
            <h2 className="h2 h2--white">One institution. Ten specialist divisions.</h2>
            <p className="lede lede--white">Click any division to open its dedicated page with full mandate, services, sources of money, roles, opportunities and photo gallery.</p>
          </div>

          <div className="division-cards">
            {divisions.map((d, i) => {
              const cover = d.gallery[0]?.src || img(i);
              return (
                <Link key={d.slug} href={`/divisions/${d.slug}`} className="division-card">
                  <div className="division-card__bg" style={{ backgroundImage: `url(${cover})` }} />
                  <div className="division-card__overlay" style={{ background: `linear-gradient(180deg, transparent 30%, ${d.accent}f0 100%)` }} />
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

      {/* ===== FEATURED SERVICES with photo cards ===== */}
      <section className="section section--white">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow eyebrow--vivid">Featured Services</span>
            <h2 className="h2">Practical solutions across the group.</h2>
          </div>
          <div className="service-cards">
            {siteServices.slice(0, 6).map((s, i) => {
              const photo = img(4 + i);
              return (
                <Link key={s.slug} href={`/services/${s.slug}`} className="service-card-vivid">
                  <div className="service-card-vivid__bg" style={{ backgroundImage: `url(${photo})` }} />
                  <div className="service-card-vivid__overlay" style={{ background: `linear-gradient(180deg, transparent 20%, ${s.color}ee 100%)` }} />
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
            <Link href="/services" className="btn-vivid btn-vivid--blue">View all services →</Link>
          </div>
        </div>
      </section>

      {/* ===== CORPORATE GALLERY ===== */}
      {generalGallery.length > 0 && (
        <section className="section section--vivid-gradient-2">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow eyebrow--vivid">Corporate Gallery</span>
              <h2 className="h2 h2--white">Institutional moments &amp; events.</h2>
            </div>
            <PhotoGallery items={generalGallery.slice(0, 8)} accent="#F5B700" />
          </div>
        </section>
      )}

      {/* ===== PROJECTS with photo cards ===== */}
      <section className="section section--white">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow eyebrow--vivid">Strategic Projects</span>
            <h2 className="h2">Flagship initiatives and milestones.</h2>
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

      {/* ===== TESTIMONIALS with photo backgrounds ===== */}
      <section className="section section--vivid-gradient">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow eyebrow--vivid">Testimonials</span>
            <h2 className="h2 h2--white">What partners and clients say.</h2>
          </div>
          <div className="testimonial-cards">
            {siteTestimonials.map((t, i) => {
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
            <h2 className="h2">We deliver through institutions.</h2>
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
            <Link href="/partners" className="btn-vivid btn-vivid--purple">Explore partnerships →</Link>
          </div>
        </div>
      </section>

      {/* ===== NEWS with photo cards ===== */}
      <section className="section section--vivid-gradient-2">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow eyebrow--vivid">Latest News</span>
            <h2 className="h2 h2--white">News &amp; Insights.</h2>
          </div>
          <div className="news-cards">
            {siteNews.map((n, i) => {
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

      {/* ===== 10 · 11 · 12 PHILOSOPHY with bg image ===== */}
      <section className="section section--image-bg" style={{ backgroundImage: `url(${img(30)})` }}>
        <div className="section--image-bg__overlay" />
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div className="section-head">
            <span className="eyebrow eyebrow--vivid">The 10 · 11 · 12 philosophy</span>
            <h2 className="h2 h2--white">{brand.philosophy}</h2>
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

      {/* ===== CONTACT CTA with image bg ===== */}
      <section className="section section--cta-image" style={{ backgroundImage: `url(${img(33)})` }}>
        <div className="section--cta-image__overlay" />
        <div className="container" style={{ position: "relative", zIndex: 1, textAlign: "center", maxWidth: 820, marginInline: "auto" }}>
          <span className="eyebrow eyebrow--vivid" style={{ justifyContent: "center" }}>Get in touch</span>
          <h2 className="h2 h2--white" style={{ marginTop: 12 }}>Let&apos;s build something that lasts.</h2>
          <p className="lede lede--white" style={{ margin: "16px auto 26px" }}>
            For corporate enquiries, division consultations, tenders or partnerships, contact our Nairobi headquarters.
          </p>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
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