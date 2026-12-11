"use client";

import { useState } from "react";

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  badge?: string;
  priority?: boolean;
}

const FALLBACK_SVG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
      <rect width="800" height="600" fill="#E7F5FC"/>
      <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#126EAD" font-family="sans-serif" font-size="22" font-weight="bold">
        Sanjeevni Dental Clinic
      </text>
    </svg>`
  );

export function SafeImage({
  src,
  alt,
  className = "",
  badge,
}: SafeImageProps) {
  const [imgSrc, setImgSrc] = useState(src || FALLBACK_SVG);

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#E7F5FC]">
      <img
        src={imgSrc}
        alt={alt}
        onError={() => {
          if (imgSrc !== FALLBACK_SVG) {
            setImgSrc(FALLBACK_SVG);
          }
        }}
        className={`block h-full w-full object-cover ${className}`}
      />
      {badge && (
        <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-[#126EAD] shadow-sm backdrop-blur-sm">
          {badge}
        </span>
      )}
    </div>
  );
}

export default SafeImage;