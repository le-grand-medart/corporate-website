"use client";

import { useState } from "react";
import type { GalleryItem } from "@/data/site";

type Props = {
  items: GalleryItem[];
  accent?: string;
  emptyText?: string;
};

export default function PhotoGallery({
  items,
  accent = "#800020",
  emptyText = "Photos will appear here once added to the gallery folder.",
}: Props) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const active = activeIndex !== null ? items[activeIndex] : null;

  if (!items || items.length === 0) {
    return <div className="gallery-empty">{emptyText}</div>;
  }

  return (
    <>
      <div className="gallery-grid">
        {items.map((item, idx) => (
          <button
            type="button"
            key={`${item.src}-${idx}`}
            className="gallery-card"
            style={{ borderColor: accent }}
            onClick={() => setActiveIndex(idx)}
            aria-label={`Open photo: ${item.caption}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={item.src} alt={item.caption} loading="lazy" />
            <span className="gallery-card__caption">{item.caption}</span>
          </button>
        ))}
      </div>

      {active && activeIndex !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveIndex(null)}
        >
          <div className="lightbox__box" onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={active.src} alt={active.caption} />
            <div className="lightbox__bar">
              <span>
                {active.caption} ({activeIndex + 1} / {items.length})
              </span>
              <div style={{ display: "flex", gap: 8 }}>
                <button
                  type="button"
                  className="lightbox__close"
                  onClick={() =>
                    setActiveIndex((activeIndex - 1 + items.length) % items.length)
                  }
                >
                  ← Prev
                </button>
                <button
                  type="button"
                  className="lightbox__close"
                  onClick={() => setActiveIndex((activeIndex + 1) % items.length)}
                >
                  Next →
                </button>
                <button
                  type="button"
                  className="lightbox__close"
                  onClick={() => setActiveIndex(null)}
                >
                  Close ✕
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}