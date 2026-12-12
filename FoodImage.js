"use client";
import { useState } from "react";

// Shows the photo if it exists in /public/images, otherwise a warm emoji tile.
export default function FoodImage({ src, emoji, alt, className = "" }) {
  const [failed, setFailed] = useState(false);
  if (failed || !src) {
    return (
      <div className={`flex items-center justify-center bg-gradient-to-br from-chai-saffron/40 to-chai-tea/50 text-5xl ${className}`} aria-label={alt}>
        {emoji}
      </div>
    );
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={`object-cover ${className}`} />;
}
