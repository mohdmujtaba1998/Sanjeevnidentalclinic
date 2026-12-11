"use client";

import Image from "next/image";
import Link from "next/link";

interface LogoProps {
  variant?: "light" | "dark";
  className?: string;
  imageClassName?: string;
  compact?: boolean;
}

export function Logo({
  variant = "dark",
  className = "",
  imageClassName = "",
  compact = false,
}: LogoProps) {
  const isLightSurface = variant === "light";

  return (
    <Link
      href="/"
      aria-label="Sanjeevni Dental Clinic & Implant Centre Home"
      className={`group inline-flex shrink-0 items-center transition-all duration-300 ease-out focus:outline-none ${className}`}
    >
      <span
        className={`inline-flex items-center justify-center transition-all duration-300 ${
          isLightSurface
            ? "rounded-2xl border border-white/15 bg-white/95 px-3.5 py-2 shadow-md shadow-[#102B42]/30 group-hover:border-[#42A5DB]/60 group-hover:bg-white"
            : "rounded-xl px-1 py-0.5 group-hover:drop-shadow-[0_4px_12px_rgba(18,110,173,0.14)]"
        }`}
      >
        <Image
          src="/images/Sanjeevni%20Dental%20Clinic%20Logo.png"
          alt="Sanjeevni Dental Clinic and Implant Centre"
          width={700}
          height={533}
          priority
          unoptimized
          className={`w-auto object-contain transition-transform duration-300 ease-out group-hover:scale-[1.02] ${
            imageClassName
              ? imageClassName
              : compact
              ? "h-14 max-w-[240px] sm:h-16 sm:max-w-[280px]"
              : "h-20 max-w-[340px] sm:h-24 sm:max-w-[440px] lg:h-28 lg:max-w-[500px]"
          }`}
        />
      </span>
    </Link>
  );
}