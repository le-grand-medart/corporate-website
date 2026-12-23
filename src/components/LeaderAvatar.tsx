// src/components/LeaderAvatar.tsx

"use client";

import { useState } from "react";

type Props = {
  name: string;
  photo?: string;
  className?: string;
};

export default function LeaderAvatar({ name, photo, className = "" }: Props) {
  const [failed, setFailed] = useState(false);

  const initials = name
    .replace(/\//g, " ")
    .split(" ")
    .filter(Boolean)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const showImage = photo && !failed;

  return (
    <div className={`avatar ${className}`.trim()}>
      {showImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={photo}
          alt={name}
          loading="lazy"
          onError={() => setFailed(true)}
        />
      ) : (
        <span className="avatar__initials">{initials}</span>
      )}
    </div>
  );
}