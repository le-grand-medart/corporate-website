"use client";

import { useEffect, useState } from "react";
import { getAllImages } from "@/data/site";

export default function PageHeroSlideshow({
  extraImage,
  interval = 5000,
}: {
  extraImage?: string;
  interval?: number;
}) {
  const pool = getAllImages().map((i) => i.src);
  const images =
    extraImage && !pool.includes(extraImage)
      ? [extraImage, ...pool]
      : pool.length > 0
        ? pool
        : ["/images/hero/hero-main.jpg"];

  const slides = images.slice(0, 10);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;
    const t = setInterval(() => {
      setIndex((p) => (p + 1) % slides.length);
    }, interval);
    return () => clearInterval(t);
  }, [slides.length, interval]);

  return (
    <div className="page-hero__bg" aria-hidden="true">
      {slides.map((src, i) => (
        <div
          key={`${src}-${i}`}
          className={`page-hero__bg-slide ${i === index ? "is-active" : ""}`}
          style={{ backgroundImage: `url(${src})` }}
        />
      ))}
      <div className="page-hero__bg-overlay" />
    </div>
  );
}