// src/components/Navbar.tsx

"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { divisions, mainLogo } from "@/data/site";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const logoRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const img = logoRef.current;
    if (img && img.complete && img.naturalWidth === 0) setLogoError(true);
  }, []);

  return (
    <>
      <header className="header">
        <div className="container header__inner">
          <Link href="/" className="brand" onClick={() => setOpen(false)}>
            {!logoError ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                ref={logoRef}
                src={mainLogo}
                alt="LE GRAND MEDART LTD"
                className="brand__logo"
                onError={() => setLogoError(true)}
              />
            ) : (
              <>
                <span className="brand__mark">LG</span>
                <span>
                  <span className="brand__name">LE GRAND MEDART</span>
                  <span className="brand__tag">
                    Care · Excellence · Innovation
                  </span>
                </span>
              </>
            )}
          </Link>

          <nav className="nav" aria-label="Primary">
            <ul className="nav__list">
              <li className="nav__item">
                <Link className="nav__link" href="/">
                  Home
                </Link>
              </li>

              <li className="nav__item">
                <Link className="nav__link" href="/about">
                  About <span className="nav__caret" />
                </Link>
                <div className="dropdown" style={{ width: 300 }}>
                  <Link href="/about" className="dropdown__link">
                    <span className="dropdown__name">Company Overview</span>
                  </Link>
                  <Link href="/about#story" className="dropdown__link">
                    <span className="dropdown__name">Our Story & Framework</span>
                  </Link>
                  <Link href="/about#vision" className="dropdown__link">
                    <span className="dropdown__name">Vision, Mission & Values</span>
                  </Link>
                  <Link href="/about#governance" className="dropdown__link">
                    <span className="dropdown__name">Governance & Accountability</span>
                  </Link>
                </div>
              </li>

              <li className="nav__item">
                <Link className="nav__link" href="/divisions">
                  Divisions <span className="nav__caret" />
                </Link>
                <div className="dropdown">
                  {divisions.map((d) => (
                    <Link
                      key={d.slug}
                      href={`/divisions/${d.slug}`}
                      className="dropdown__link"
                    >
                      <span className="dropdown__num">{d.number}</span>
                      <span className="dropdown__name">{d.name}</span>
                    </Link>
                  ))}
                </div>
              </li>

              <li className="nav__item">
                <Link className="nav__link" href="/services">
                  Services
                </Link>
              </li>

              <li className="nav__item">
                <Link className="nav__link" href="/projects">
                  Projects
                </Link>
              </li>

              <li className="nav__item">
                <Link className="nav__link" href="/partners">
                  Partners
                </Link>
              </li>

              <li className="nav__item">
                <Link className="nav__link" href="/news">
                  News
                </Link>
              </li>

              <li className="nav__item">
                <Link className="nav__link" href="/careers">
                  Careers
                </Link>
              </li>

              <li className="nav__item">
                <Link className="nav__link" href="/resources">
                  Resources
                </Link>
              </li>

              <li className="nav__item">
                <Link className="nav__link" href="/leadership">
                  Leadership
                </Link>
              </li>
            </ul>
          </nav>

          <Link href="/contact" className="btn btn--gold header__cta">
            Contact Us
          </Link>

          <button
            className="burger"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <div className="mobile-panel" hidden={!open}>
        <Link className="mobile-link" href="/" onClick={() => setOpen(false)}>
          Home
        </Link>
        <Link className="mobile-link" href="/about" onClick={() => setOpen(false)}>
          About Us
        </Link>

        <details className="mobile-details">
          <summary>Our Divisions</summary>
          {divisions.map((d) => (
            <Link
              key={d.slug}
              href={`/divisions/${d.slug}`}
              className="dropdown__link"
              onClick={() => setOpen(false)}
            >
              <span className="dropdown__num">{d.number}</span>
              <span className="dropdown__name">{d.name}</span>
            </Link>
          ))}
        </details>

        {[
          { href: "/services", label: "Services & Solutions" },
          { href: "/projects", label: "Projects & Initiatives" },
          { href: "/partners", label: "Partners & Collaborations" },
          { href: "/news", label: "News & Insights" },
          { href: "/careers", label: "Careers" },
          { href: "/resources", label: "Resources & Publications" },
          { href: "/testimonials", label: "Testimonials" },
          { href: "/leadership", label: "Leadership & Governance" },
          { href: "/contact", label: "Contact Us" },
        ].map((l) => (
          <Link
            key={l.href}
            className="mobile-link"
            href={l.href}
            onClick={() => setOpen(false)}
          >
            {l.label}
          </Link>
        ))}
      </div>
    </>
  );
}