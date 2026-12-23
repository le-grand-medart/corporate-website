// src/components/DivisionLogo.tsx

"use client";

import { useState } from "react";

type Props = {
  src: string;
  alt: string;
  number: string;
};

export default function DivisionLogo({ src, alt, number }: Props) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="card__logo-wrap">
      {!failed ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          className="card__logo"
          loading="lazy"
          onError={() => setFailed(true)}
        />
      ) : (
        <span className="card__logo-fallback">{number}</span>
      )}
    </div>
  );
}