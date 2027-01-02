"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { getAllImages } from "@/data/site";

export default function SiteBackground() {
  const pathname = usePathname();
  const [bgIndex, setBgIndex] = useState(0);

  const pool = getAllImages().map((i) => i.src);
  const images =
    pool.length > 0
      ? pool
      : [
          "/images/hero/hero-main.jpg",
          "/images/hero/page-about.jpg",
          "/images/hero/page-contact.jpg",
          "/images/hero/page-divisions.jpg",
        ];

  useEffect(() => {
    if (images.length === 0) return;
    const t = setInterval(() => {
      setBgIndex((p) => (p + 1) % images.length);
    }, 5500);
    return () => clearInterval(t);
  }, [images.length]);

  return (
    <div className="site-blur-bg" aria-hidden="true">
      {images.slice(0, 24).map((src, i) => (
        <div
          key={`${src}-${i}`}
          className={`site-blur-bg__slide ${i === bgIndex ? "is-active" : ""}`}
          style={{ backgroundImage: `url(${src})` }}
        />
      ))}
      <div className="site-blur-bg__tint" />
    </div>
  );
}