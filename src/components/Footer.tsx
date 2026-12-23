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
            <p style={{ marginTop: 14, fontSize: "0.9rem", maxWidth: "40ch" }}>
              {brand.motto}
            </p>
            <p
              style={{
                marginTop: 14,
                fontSize: "0.76rem",
                letterSpacing: "0.14em",
                color: "#C9A227",
                fontWeight: 700,
              }}
            >
              {brand.identityLine}
            </p>
            <p style={{ marginTop: 14, fontSize: "0.82rem" }}>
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
            <h4>Institution</h4>
            <ul>
              <li>
                <Link href="/about">About &amp; Brand</Link>
              </li>
              <li>
                <Link href="/services">Services &amp; Pillars</Link>
              </li>
              <li>
                <Link href="/leadership">Leadership</Link>
              </li>
              <li>
                <Link href="/#contact">Contact</Link>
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