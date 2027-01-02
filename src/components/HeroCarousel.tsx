"use client";

import { useEffect, useState, useCallback } from "react";

type Item = { src: string; caption?: string };

type Props = {
  images: Item[];
  interval?: number;
  overlay?: string;
};

export default function HeroCarousel({
  images,
  interval = 5000,
  overlay = "linear-gradient(180deg, rgba(12,6,20,0.30) 0%, rgba(12,6,20,0.55) 55%, rgba(12,6,20,0.82) 100%)",
}: Props) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback(
    (i: number) => {
      if (!images || images.length === 0) return;
      setIndex(((i % images.length) + images.length) % images.length);
    },
    [images]
  );

  useEffect(() => {
    if (!images || images.length === 0 || paused) return;
    const t = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, interval);
    return () => clearInterval(t);
  }, [images, interval, paused]);

  if (!images || images.length === 0) {
    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(135deg, #4c1d95 0%, #be185d 50%, #0e7490 100%)",
        }}
      />
    );
  }

  return (
    <div
      className="hero-carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {images.map((img, i) => (
        <div
          key={`${img.src}-${i}`}
          className={`hero-carousel__slide ${i === index ? "is-active" : ""}`}
          style={{ backgroundImage: `url(${img.src})` }}
          aria-hidden={i !== index}
        />
      ))}

      <div className="hero-carousel__overlay" style={{ background: overlay }} />

      <button
        type="button"
        className="hero-carousel__arrow hero-carousel__arrow--prev"
        onClick={() => go(index - 1)}
        aria-label="Previous slide"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>
      <button
        type="button"
        className="hero-carousel__arrow hero-carousel__arrow--next"
        onClick={() => go(index + 1)}
        aria-label="Next slide"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>

      <div className="hero-carousel__dots" role="tablist" aria-label="Hero slides">
        {images.map((img, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={`Show slide ${i + 1}: ${img.caption || ""}`}
            className={`hero-carousel__dot ${i === index ? "is-active" : ""}`}
            onClick={() => go(i)}
          />
        ))}
      </div>
    </div>
  );
}