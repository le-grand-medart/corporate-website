// src/components/Footer.tsx

import Link from "next/link";
import { brand, divisions } from "@/data/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <p className="footer__brand-name">LE GRAND MEDART</p>
            <p style={{ marginTop: 12, fontSize: "0.88rem", maxWidth: "40ch" }}>
              {brand.motto}
            </p>
            <p
              style={{
                marginTop: 12,
                fontSize: "0.74rem",
                letterSpacing: "0.14em",
                color: "#C9A227",
                fontWeight: 700,
              }}
            >
              {brand.identityLine}
            </p>
            <p style={{ marginTop: 12, fontSize: "0.8rem" }}>
              {brand.location} · {brand.website}
            </p>
          </div>

          <div>
            <h4>Divisions 1–5</h4>
            <ul>
              {divisions.slice(0, 5).map((d) => (
                <li key={d.slug}>
                  <Link href={`/divisions/${d.slug}`}>{d.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Divisions 6–10</h4>
            <ul>
              {divisions.slice(5).map((d) => (
                <li key={d.slug}>
                  <Link href={`/divisions/${d.slug}`}>{d.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Corporate &amp; Legal</h4>
            <ul>
              <li>
                <Link href="/about">About Us</Link>
              </li>
              <li>
                <Link href="/services">Services &amp; Solutions</Link>
              </li>
              <li>
                <Link href="/projects">Projects &amp; Initiatives</Link>
              </li>
              <li>
                <Link href="/leadership">Leadership &amp; Governance</Link>
              </li>
              <li>
                <Link href="/careers">Careers</Link>
              </li>
              <li>
                <Link href="/contact">Contact Us</Link>
              </li>
              <li>
                <Link href="/legal/privacy-policy">Privacy Policy</Link>
              </li>
              <li>
                <Link href="/legal/terms">Terms &amp; Conditions</Link>
              </li>
              <li>
                <Link href="/legal/data-protection">Data Protection</Link>
              </li>
              <li>
                <Link href="/legal/sitemap">Global Sitemap</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            © {new Date().getFullYear()} {brand.legalName}. All rights reserved.
          </span>
          <span>Framework period 2027–2037 · {brand.location}</span>
        </div>
      </div>
    </footer>
  );
}