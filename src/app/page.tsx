// src/app/page.tsx

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LeaderAvatar from "@/components/LeaderAvatar";
import DivisionLogo from "@/components/DivisionLogo";
import { brand, divisions, leadership, sharedServices } from "@/data/site";

export default function Home() {
  const founder = leadership[0];
  const directors = leadership.slice(1);

  return (
    <>
      <Navbar />

      {/* ---------------- HERO ---------------- */}
      <section className="hero">
        <div className="container">
          <div className="hero__inner">
            <span className="hero__identity">{brand.identityLine}</span>
            <h1 className="h1 hero__title">
              Where Care Meets <em>Innovation</em> and <em>Creativity</em>.
            </h1>
            <p className="lede">
              {brand.motto} LE GRAND MEDART brings together ten divisions and
              twelve pillars under one corporate identity, headquarters and
              governance standard.
            </p>
            <div className="hero__actions">
              <Link href="/#divisions" className="btn btn--gold">
                Explore our ten divisions
              </Link>
              <Link href="/#contact" className="btn btn--ghost">
                Partner with us
              </Link>
            </div>
          </div>

          <div className="hero__stats">
            <div className="stat">
              <div className="stat__value">10</div>
              <div className="stat__label">
                Divisions · Values · Founding Roles
              </div>
            </div>
            <div className="stat">
              <div className="stat__value">11</div>
              <div className="stat__label">MD &amp; Partnering Directors</div>
            </div>
            <div className="stat">
              <div className="stat__value">12</div>
              <div className="stat__label">Global Health Assurance</div>
            </div>
            <div className="stat">
              <div className="stat__value">2027–37</div>
              <div className="stat__label">Framework Period</div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- ABOUT / BRAND FOUNDATION ---------------- */}
      <section id="about" className="section">
        <div className="container split">
          <div className="section-head" style={{ marginBottom: 0 }}>
            <span className="eyebrow">Brand foundation</span>
            <h2 className="h2">An African multidisciplinary institution.</h2>
            <p className="lede">
              <strong>Vision:</strong> {brand.vision}
            </p>
            <p className="lede">
              <strong>Mission:</strong> {brand.mission}
            </p>
            <div className="values-strip">
              {brand.values.map((v) => (
                <span className="value-pill" key={v}>
                  {v}
                </span>
              ))}
            </div>
          </div>

          <div>
            <ul className="list-check">
              <li>
                <span>
                  <strong>Parent company:</strong> LE GRAND MEDART provides
                  corporate identity, headquarters, governance and brand across
                  all ten divisions.
                </span>
              </li>
              <li>
                <span>
                  <strong>Independent businesses:</strong> each division is an
                  independent business with its own director, accounts and
                  investor.
                </span>
              </li>
              <li>
                <span>
                  <strong>Reporting:</strong> each divisional director reports
                  weekly to the Managing Director &amp; CEO on results, safety,
                  licences and money.
                </span>
              </li>
              <li>
                <span>
                  <strong>Personal brand:</strong> LE GRAND G belongs to the
                  Founder and CEO and is kept separate from company branding and
                  the trademark register.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* ---------------- DIVISIONS ---------------- */}
      <section id="divisions" className="section section--light">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Ten divisions · Ten services</span>
            <h2 className="h2">
              One institution. Ten divisions. One greater impact.
            </h2>
            <p className="lede">
              Final division names as submitted for trademark search, each led
              by a director accountable for its results and service standard.
            </p>
          </div>

          <div className="grid grid--3">
            {divisions.map((d) => (
              <article key={d.slug} id={d.slug} className="card">
                <DivisionLogo
                  src={d.logo}
                  alt={d.name}
                  number={d.number}
                />
                <span className="card__num">{d.number}</span>
                <h3 className="card__title">{d.name}</h3>
                {d.promise && <p className="card__promise">“{d.promise}”</p>}
                <p className="card__text">{d.summary}</p>

                <p className="art-statement">
                  ART — A: {d.art.a} R: {d.art.r} T: {d.art.t}
                </p>

                <div className="card__tags">
                  {d.tags.map((t) => (
                    <span className="tag" key={t}>
                      {t}
                    </span>
                  ))}
                </div>

                <div className="card__director">
                  <LeaderAvatar name={d.lead} photo={d.leadPhoto} />
                  <div>
                    <div className="card__director-name">{d.lead}</div>
                    <div className="card__director-role">Director</div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- PILLARS 10 · 11 · 12 ---------------- */}
      <section id="pillars" className="section section--burgundy">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">The 10 · 11 · 12 philosophy</span>
            <h2 className="h2">{brand.philosophy}</h2>
            <p className="lede">
              10 builds the institution. 11 governs its success. 12 protects its
              future.
            </p>
          </div>

          <div className="grid grid--3">
            <article className="card">
              <span className="pillar__letter">10</span>
              <h3 className="card__title">Ten Divisions &amp; Ten Values</h3>
              <p className="card__text">
                The ten operating divisions, ten core values and ten founding
                roles form the operating foundation of LE GRAND MEDART.
              </p>
            </article>

            <article className="card">
              <span className="pillar__letter">11</span>
              <h3 className="card__title">
                Leadership — MD &amp; Partnering Directors
              </h3>
              <p className="card__text">
                Pillar 11 is the Managing Director &amp; CEO together with the
                founding partnering directors: the leadership that builds the
                institution and governs the excellence of its success.
              </p>
            </article>

            <article className="card">
              <span className="pillar__letter">12</span>
              <h3 className="card__title">Le Grand Global Health Assurance</h3>
              <p className="card__text">
                Pillar 12 is the group-wide insurance and protection pillar,
                safeguarding the future of the institution and its clients.
              </p>
            </article>
          </div>

          <div className="section-head" style={{ marginTop: 72 }}>
            <span className="eyebrow">Group shared services</span>
            <h2 className="h2" style={{ fontSize: "clamp(1.5rem,2.6vw,2rem)" }}>
              The corporate backbone behind the ten divisions.
            </h2>
          </div>

          <div className="grid grid--3">
            {sharedServices.map((s) => (
              <article className="card" key={s.name}>
                <h3 className="card__title">{s.name}</h3>
                <p className="card__text">{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- LEADERSHIP ---------------- */}
      <section id="leadership" className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Pillar 11 · Leadership</span>
            <h2 className="h2">
              Led by the Managing Director &amp; founding partnering directors.
            </h2>
            <p className="lede">
              LE GRAND MEDART is led by its Managing Director &amp; CEO, Regan
              Chisienya Mmasi, together with the founding partnering directors
              overseeing the ten divisions and their branches.
            </p>
          </div>

          <div className="founder-card">
            <LeaderAvatar name={founder.name} photo={founder.photo} />
            <div>
              <span className="eyebrow">
                Managing Director &amp; CEO · Pillar 11
              </span>
              <h3 className="founder-card__name">{founder.name}</h3>
              <p className="founder-card__role">{founder.role}</p>
              {founder.note && (
                <p className="founder-card__note">{founder.note}</p>
              )}
            </div>
          </div>

          <div className="grid grid--2">
            {directors.map((p) => (
              <div className="leader-card" key={p.name}>
                <LeaderAvatar name={p.name} photo={p.photo} />
                <div>
                  <h3 className="leader-card__name">{p.name}</h3>
                  <p className="leader-card__role">{p.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- PARTNERS ---------------- */}
      <section className="section section--light">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Partnerships</span>
            <h2 className="h2">We deliver through institutions.</h2>
            <p className="lede">
              Hospitals, airlines, schools, universities, counties, insurers and
              donors — our partnerships are documented, reviewed and renewed on
              performance.
            </p>
          </div>

          <div className="logos">
            {[
              "Hospital networks",
              "Aviation & assistance",
              "Universities & schools",
              "County programmes",
              "Insurance partners",
              "Development partners",
            ].map((name) => (
              <div className="logo-box" key={name}>
                {name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- CONTACT ---------------- */}
      <section id="contact" className="section section--light">
        <div className="container split">
          <div>
            <span className="eyebrow">Contact</span>
            <h2 className="h2" style={{ marginTop: 14 }}>
              Let&apos;s build something that lasts.
            </h2>
            <p className="lede" style={{ marginTop: 14 }}>
              For partnerships, tenders, institutional programmes or division
              enquiries, reach the headquarters in {brand.location}.
            </p>

            <ul className="list-check" style={{ marginTop: 28 }}>
              <li>
                <span>
                  <strong>Headquarters:</strong> {brand.location}
                </span>
              </li>
              <li>
                <span>
                  <strong>Email:</strong> {brand.email}
                </span>
              </li>
              <li>
                <span>
                  <strong>Web:</strong> {brand.website}
                </span>
              </li>
            </ul>
          </div>

          <form className="form">
            <div className="field">
              <label className="label" htmlFor="name">
                Full name
              </label>
              <input
                id="name"
                name="name"
                className="input"
                placeholder="Your name"
              />
            </div>

            <div className="field">
              <label className="label" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                className="input"
                placeholder="you@organisation.com"
              />
            </div>

            <div className="field">
              <label className="label" htmlFor="division">
                Division of interest
              </label>
              <select id="division" name="division" className="select">
                <option value="">Select a division</option>
                {divisions.map((d) => (
                  <option value={d.slug} key={d.slug}>
                    {d.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label className="label" htmlFor="message">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                className="textarea"
                placeholder="Tell us about your organisation and what you need."
              />
            </div>

            <button type="button" className="btn btn--gold">
              Send enquiry
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </>
  );
}