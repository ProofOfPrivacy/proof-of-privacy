"use client";

import { useState } from "react";

type Props = {
  slug: string;
  name: string;
  variant: "dark" | "light";
};

/**
 * Renders the partner's PNG from /public/partners/<slug>.png.
 * Falls back to the partner's name in Poppins if the image isn't found.
 */
export function PartnerLogo({ slug, name, variant }: Props) {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <span
        className={`text-sm font-semibold tracking-tight px-3 text-center ${
          variant === "dark" ? "text-proof-cream/85" : "text-black/80"
        }`}
      >
        {name}
      </span>
    );
  }

  /* eslint-disable @next/next/no-img-element */
  return (
    <img
      src={`/partners/${slug}.png`}
      alt={name}
      className={`max-h-10 max-w-[70%] object-contain ${
        variant === "dark" ? "opacity-80" : "opacity-90"
      }`}
      onError={() => setError(true)}
    />
  );
  /* eslint-enable @next/next/no-img-element */
}
