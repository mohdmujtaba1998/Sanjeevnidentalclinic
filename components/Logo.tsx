
import Image from "next/image";
import Link from "next/link";

interface LogoProps {
  variant?: "light" | "dark";
  className?: string;
}

export function Logo({
  variant = "dark",
  className = "",
}: LogoProps) {
  return (
    <Link
      href="/"
      aria-label="Sanjeevni Dental Clinic Home"
      className={`inline-flex items-center shrink-0 ${className}`}
    >
      <Image
        src="/images/Sanjeevni%20Dental%20Clinic%20Logo.png"
        alt="Sanjeevni Dental Clinic and Implant Centre"
        width={700}
        height={533}
        priority
        className="h-20 w-auto max-w-[340px] object-contain sm:h-[100px] sm:max-w-[420px]"
      />
    </Link>
  );
}
