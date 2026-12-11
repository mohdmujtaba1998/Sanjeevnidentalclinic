"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import {
  MapPin,
  Phone,
  Mail,
  ArrowUpRight,
  CalendarDays,
  Copy,
  Check,
  Sparkles,
} from "lucide-react";

import { Logo } from "./Logo";
import { FacebookIcon, InstagramIcon } from "./SocialIcons";
import { CLINIC_INFO, SERVICES } from "@/data/clinicData";

export function Footer() {
  const [copiedField, setCopiedField] = useState<"phone" | "email" | null>(
    null
  );
  const [currentYear, setCurrentYear] = useState<number>(2026);

  useEffect(() => {
    setCurrentYear(Math.max(2026, new Date().getFullYear()));
  }, []);

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    CLINIC_INFO.address
  )}`;

  const whatsappUrl = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
    "Hello, I would like to book an appointment at Sanjeevni Dental Clinic & Implant Centre."
  )}`;

  const navigationLinks = [
    { label: "Home", href: "/" },
    { label: "About Clinic", href: "/about" },
    { label: "Dr. Rohit Tomar", href: "/doctor" },
    { label: "Treatments", href: "/services" },
    { label: "Contact Us", href: "/contact" },
    { label: "Book Appointment", href: "/appointment" },
  ];

  const handleCopy = async (value: string, field: "phone" | "email") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      toast.success(
        field === "phone"
          ? "Clinic phone number copied!"
          : "Clinic email copied!"
      );
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      toast.error("Unable to copy automatically.");
    }
  };

  return (
    <footer className="relative overflow-hidden bg-[#173B59] text-white border-t border-white/10">
      {/* Subtle Ambient Glows */}
      <div className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-[#42A5DB]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-[#126EAD]/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand & Socials */}
          <div className="space-y-5">
            <Logo variant="light" />

            <p className="max-w-xs text-sm leading-7 text-white/75">
              Sanjeevni Dental Clinic & Implant Centre is committed to
              patient-focused dental care, clinical hygiene, and confident,
              healthy smiles in Vikasnagar.
            </p>

            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-[#DDF2FC]">
              <Sparkles className="h-3.5 w-3.5 text-[#42A5DB]" />
              Dental Implants & Family Dentistry
            </div>

            <div className="flex items-center gap-3 pt-1">
              {CLINIC_INFO.facebookUrl && (
                <a
                  href={CLINIC_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit our Facebook page"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition-all duration-300 hover:-translate-y-1 hover:border-white hover:bg-white hover:text-[#173B59] hover:shadow-lg"
                >
                  <FacebookIcon className="h-4 w-4" />
                </a>
              )}

              {CLINIC_INFO.instagramUrl && (
                <a
                  href={CLINIC_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit our Instagram profile"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition-all duration-300 hover:-translate-y-1 hover:border-white hover:bg-white hover:text-[#173B59] hover:shadow-lg"
                >
                  <InstagramIcon className="h-4 w-4" />
                </a>
              )}

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-full primary-gradient px-4 text-xs font-bold text-white shadow-md shadow-[#126EAD]/30 transition-all duration-300 hover:-translate-y-1"
              >
                <CalendarDays className="h-3.5 w-3.5" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 flex items-center gap-2 text-base font-extrabold uppercase tracking-wider text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-[#42A5DB]" />
              Quick Links
            </h3>

            <ul className="space-y-3">
              {navigationLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-white/75 transition-colors duration-200 hover:text-white"
                  >
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#42A5DB] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Treatments */}
          <div>
            <h3 className="mb-5 flex items-center gap-2 text-base font-extrabold uppercase tracking-wider text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-[#42A5DB]" />
              Our Treatments
            </h3>

            <ul className="space-y-3">
              {SERVICES.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.id}`}
                    className="group inline-flex items-center gap-2 text-sm text-white/75 transition-colors duration-200 hover:text-[#DDF2FC]"
                  >
                    <span className="h-1 w-1 rounded-full bg-[#42A5DB]/70 transition-all duration-200 group-hover:w-2.5 group-hover:bg-[#42A5DB]" />
                    <span>{service.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="mb-5 flex items-center gap-2 text-base font-extrabold uppercase tracking-wider text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-[#42A5DB]" />
              Contact Information
            </h3>

            <div className="space-y-4">
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3 text-sm leading-6 text-white/80 transition-all duration-200 hover:border-[#42A5DB]/50 hover:bg-white/[0.07] hover:text-white"
              >
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#42A5DB] transition-transform duration-200 group-hover:scale-110" />
                <span>{CLINIC_INFO.address}</span>
              </a>

              <div className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-3 transition-all duration-200 hover:border-[#42A5DB]/50 hover:bg-white/[0.07]">
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="flex items-center gap-3 text-sm font-medium text-white/85 transition hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#42A5DB]" />
                  <span>{CLINIC_INFO.phoneDisplay}</span>
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy(CLINIC_INFO.phoneDisplay, "phone")}
                  aria-label="Copy phone number"
                  className="rounded-lg p-1.5 text-white/60 transition hover:bg-white/10 hover:text-white"
                  title="Copy phone number"
                >
                  {copiedField === "phone" ? (
                    <Check className="h-3.5 w-3.5 text-[#42A5DB]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-3 transition-all duration-200 hover:border-[#42A5DB]/50 hover:bg-white/[0.07]">
                <a
                  href={`mailto:${CLINIC_INFO.email}`}
                  className="flex min-w-0 items-center gap-3 text-sm text-white/85 transition hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#42A5DB]" />
                  <span className="truncate">{CLINIC_INFO.email}</span>
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy(CLINIC_INFO.email, "email")}
                  aria-label="Copy email address"
                  className="shrink-0 rounded-lg p-1.5 text-white/60 transition hover:bg-white/10 hover:text-white"
                  title="Copy email address"
                >
                  {copiedField === "email" ? (
                    <Check className="h-3.5 w-3.5 text-[#42A5DB]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-7 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-white/65">
            © {currentYear} Sanjeevni Dental Clinic & Implant Centre. All rights
            reserved.
          </p>

          <p className="text-xs font-medium text-[#DDF2FC]/80">
            Dr. Rohit Tomar | BDS | Implantologist | MPH
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;