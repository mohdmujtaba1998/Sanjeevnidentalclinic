"use client";

import { useState } from "react";

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

const FALLBACK_DENTAL_IMAGE =
  "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1000&q=80";

export function SafeImage({ src, alt, className = "", priority = false }: SafeImageProps) {
  const [imgSrc, setImgSrc] = useState(src);

  return (
    <img
      src={imgSrc}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      onError={() => {
        if (imgSrc !== FALLBACK_DENTAL_IMAGE) {
          setImgSrc(FALLBACK_DENTAL_IMAGE);
        }
      }}
      className={`object-cover ${className}`}
    />
  );
}