import Link from "next/link";
import { brand, divisions } from "@/data/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <p className="footer__brand-name">LE GRAND MEDART</p>
            <p style={{ marginTop: 10, fontSize: "0.86rem", maxWidth: "44ch" }}>
              {brand.overview}
            </p>
            <div style={{ marginTop: 14, fontSize: "0.84rem", lineHeight: 1.75 }}>
              <div><strong>Address:</strong> {brand.postalAddress}</div>
              <div><strong>Tel:</strong> {brand.phone}</div>
              <div><strong>Email:</strong> {brand.email}</div>
              <div><strong>Website:</strong> {brand.website}</div>
            </div>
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
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/divisions">Our Divisions</Link></li>
              <li><Link href="/services">Services &amp; Solutions</Link></li>
              <li><Link href="/projects">Projects &amp; Initiatives</Link></li>
              <li><Link href="/leadership">Leadership &amp; Governance</Link></li>
              <li><Link href="/partners">Partners</Link></li>
              <li><Link href="/news">News &amp; Insights</Link></li>
              <li><Link href="/careers">Careers</Link></li>
              <li><Link href="/resources">Resources</Link></li>
              <li><Link href="/contact">Contact Us</Link></li>
              <li><Link href="/legal/privacy-policy">Privacy Policy</Link></li>
              <li><Link href="/legal/terms">Terms &amp; Conditions</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© 2027 {brand.legalName}. All rights reserved.</span>
          <span>
            {brand.postalAddress} · Tel: {brand.phone} · {brand.email}
          </span>
          <span>Framework period 2027–2037</span>
        </div>
      </div>
    </footer>
  );
}