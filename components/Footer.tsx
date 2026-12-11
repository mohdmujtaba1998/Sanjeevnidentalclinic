
import Link from "next/link";
import { MapPin, Phone, Mail, ArrowUpRight } from "lucide-react";
import { Logo } from "./Logo";
import { FacebookIcon, InstagramIcon } from "./SocialIcons";
import { CLINIC_INFO, SERVICES } from "@/data/clinicData";

export function Footer() {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    CLINIC_INFO.address
  )}`;

  const navigationLinks = [
    { label: "Home", href: "/" },
    { label: "About Clinic", href: "/about" },
    { label: "Dr. Rohit Tomar", href: "/doctor" },
    { label: "Treatments", href: "/services" },
    { label: "Contact Us", href: "/contact" },
    { label: "Book Appointment", href: "/appointment" },
  ];

  return (
    <footer className="bg-[#173B59] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div className="space-y-5">
            <Logo variant="light" />

            <p className="max-w-xs text-sm leading-7 text-white/70">
              Sanjeevni Dental Clinic & Implant Centre is committed to
              providing patient-focused dental care and helping people
              maintain healthy, confident smiles.
            </p>

            <div className="flex items-center gap-3">
              <a
                href={CLINIC_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit our Facebook page"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition hover:bg-white hover:text-[#173B59]"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>

              <a
                href={CLINIC_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit our Instagram profile"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition hover:bg-white hover:text-[#173B59]"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-lg font-bold text-white">
              Quick Links
            </h3>

            <ul className="space-y-3">
              {navigationLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-2 text-sm text-white/70 transition hover:text-white"
                  >
                    <ArrowUpRight className="h-3.5 w-3.5" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Treatments */}
          <div>
            <h3 className="mb-5 text-lg font-bold text-white">
              Our Treatments
            </h3>

            <ul className="space-y-3">
              {SERVICES.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <Link
                    href="/services"
                    className="text-sm text-white/70 transition hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 text-lg font-bold text-white">
              Contact Information
            </h3>

            <div className="space-y-5">
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-sm leading-6 text-white/70 transition hover:text-white"
              >
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#42A5DB]" />
                <span>{CLINIC_INFO.address}</span>
              </a>

              <a
                href={CLINIC_INFO.phoneHref}
                className="flex items-center gap-3 text-sm text-white/70 transition hover:text-white"
              >
                <Phone className="h-5 w-5 shrink-0 text-[#42A5DB]" />
                {CLINIC_INFO.phoneDisplay}
              </a>

              <a
                href={`mailto:${CLINIC_INFO.email}`}
                className="flex items-center gap-3 break-all text-sm text-white/70 transition hover:text-white"
              >
                <Mail className="h-5 w-5 shrink-0 text-[#42A5DB]" />
                {CLINIC_INFO.email}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-7 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-white/60">
            © 2026 Sanjeevni Dental Clinic & Implant
            Centre. All rights reserved.
          </p>

          <p className="text-xs text-white/60">
            Dr. Rohit Tomar | BDS | Implantologist | MPH
          </p>
        </div>
      </div>
    </footer>
  );
}
