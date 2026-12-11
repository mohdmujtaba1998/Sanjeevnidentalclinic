
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, CalendarDays, Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { CLINIC_INFO } from "@/data/clinicData";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Clinic" },
  { href: "/doctor", label: "Dr. Rohit Tomar" },
  { href: "/services", label: "Treatments" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const whatsappUrl = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
    "Hello, I would like to enquire about an appointment at Sanjeevni Dental Clinic & Implant Centre."
  )}`;

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-md shadow-[#173B59]/5 py-3"
          : "bg-white py-4 border-b border-[#DDF2FC]"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Logo />

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-6"
        >
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative whitespace-nowrap text-sm font-semibold transition-colors ${
                  active
                    ? "text-[#126EAD]"
                    : "text-[#173B59] hover:text-[#126EAD]"
                }`}
              >
                {link.label}

                {active && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    className="absolute -bottom-1.5 left-0 right-0 h-0.5 rounded-full bg-[#126EAD]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href={CLINIC_INFO.phoneHref}
            className="inline-flex items-center gap-2 rounded-full border border-[#DDF2FC] bg-[#F5FAFD] px-4 py-2.5 text-sm font-semibold text-[#173B59] transition hover:border-[#42A5DB] hover:text-[#126EAD]"
          >
            <Phone className="h-4 w-4 text-[#126EAD]" />
            Call Now
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full primary-gradient px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#126EAD]/20 transition hover:opacity-95 hover:-translate-y-0.5"
          >
            <CalendarDays className="h-4 w-4" />
            Book Appointment
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((previous) => !previous)}
          aria-label={mobileOpen ? "Close Menu" : "Open Menu"}
          aria-expanded={mobileOpen}
          className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-xl bg-[#F5FAFD] text-[#173B59] hover:bg-[#DDF2FC]"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="overflow-hidden border-t border-[#DDF2FC] bg-white lg:hidden"
          >
            <div className="space-y-2 px-4 py-5">
              {NAV_LINKS.map((link) => {
                const active = isActive(link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block rounded-xl px-4 py-2.5 text-sm font-semibold ${
                      active
                        ? "bg-[#DDF2FC] text-[#126EAD]"
                        : "text-[#173B59] hover:bg-[#F5FAFD]"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}

              <div className="grid grid-cols-2 gap-3 pt-3">
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="flex items-center justify-center gap-2 rounded-full border border-[#42A5DB] py-2.5 text-sm font-semibold text-[#126EAD]"
                >
                  <Phone className="h-4 w-4" />
                  Call Now
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full primary-gradient py-2.5 text-sm font-semibold text-white"
                >
                  <CalendarDays className="h-4 w-4" />
                  Book Now
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
