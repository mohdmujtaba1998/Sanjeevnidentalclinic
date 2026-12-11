"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Phone, CalendarDays, Menu, X, ArrowUpRight } from "lucide-react";

import { Logo } from "./Logo";
import { ScrollProgressBar } from "./MotionPrimitives";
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
  const shouldReduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const whatsappUrl = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
    "Hello, I would like to enquire about an appointment at Sanjeevni Dental Clinic & Implant Centre."
  )}`;

  return (
    <>
      <ScrollProgressBar />

      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? "border-b border-[#DDF2FC]/90 bg-white/95 py-2.5 shadow-md shadow-[#173B59]/8 backdrop-blur-md"
            : "border-b border-[#DDF2FC] bg-white py-3.5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          {/* Top-Left Brand Logo */}
          <div className="flex shrink-0 items-center">
            <Logo
              imageClassName={
                scrolled
                  ? "h-16 max-w-[290px] sm:h-20 sm:max-w-[380px] lg:h-24 lg:max-w-[440px]"
                  : "h-[72px] max-w-[320px] sm:h-24 sm:max-w-[420px] lg:h-28 lg:max-w-[500px]"
              }
            />
          </div>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 lg:flex xl:gap-1.5"
          >
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative whitespace-nowrap rounded-full px-3 py-2 text-sm font-semibold transition-colors duration-200 xl:px-3.5 ${
                    active
                      ? "text-[#126EAD]"
                      : "text-[#173B59] hover:bg-[#F5FAFD] hover:text-[#126EAD]"
                  }`}
                >
                  <span className="relative z-10">{link.label}</span>

                  {active && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-full bg-[#DDF2FC]/70"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden shrink-0 items-center gap-2 lg:flex">
            <a
              href={CLINIC_INFO.phoneHref}
              className="group inline-flex whitespace-nowrap items-center gap-2 rounded-full border border-[#DDF2FC] bg-[#F5FAFD] px-3.5 py-2.5 text-sm font-bold text-[#173B59] transition-all duration-200 hover:border-[#42A5DB] hover:bg-white hover:text-[#126EAD] hover:shadow-sm"
            >
              <Phone className="h-4 w-4 text-[#126EAD] transition-transform duration-200 group-hover:scale-110" />
              <span>Call Now</span>
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex whitespace-nowrap items-center gap-2 rounded-full primary-gradient px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-[#126EAD]/20 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#126EAD]/25 active:translate-y-0"
            >
              <CalendarDays className="h-4 w-4" />
              <span>Book Appointment</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-85 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((previous) => !previous)}
            aria-label={mobileOpen ? "Close Menu" : "Open Menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#DDF2FC] bg-[#F5FAFD] text-[#173B59] transition-colors duration-200 hover:border-[#42A5DB] hover:bg-[#DDF2FC] hover:text-[#126EAD] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence initial={false}>
          {mobileOpen && (
            <motion.div
              key="mobile-drawer"
              initial={
                shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }
              }
              animate={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { height: "auto", opacity: 1 }
              }
              exit={
                shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }
              }
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-[#DDF2FC] bg-white/98 backdrop-blur-md lg:hidden"
            >
              <div className="space-y-1.5 px-4 py-5 sm:px-6">
                {NAV_LINKS.map((link, index) => {
                  const active = isActive(link.href);

                  return (
                    <motion.div
                      key={link.href}
                      initial={
                        shouldReduceMotion ? false : { opacity: 0, x: -10 }
                      }
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.22,
                        delay: index * 0.04,
                      }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-bold transition-colors ${
                          active
                            ? "bg-[#DDF2FC] text-[#126EAD]"
                            : "text-[#173B59] hover:bg-[#F5FAFD] hover:text-[#126EAD]"
                        }`}
                      >
                        <span>{link.label}</span>
                        {active && (
                          <span className="h-2 w-2 rounded-full bg-[#126EAD]" />
                        )}
                      </Link>
                    </motion.div>
                  );
                })}

                <div className="grid grid-cols-2 gap-3 pt-4">
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="flex items-center justify-center gap-2 rounded-full border border-[#42A5DB]/60 bg-[#F5FAFD] py-3 text-sm font-bold text-[#126EAD] transition hover:bg-[#DDF2FC]"
                  >
                    <Phone className="h-4 w-4" />
                    <span>Call Now</span>
                  </a>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-full primary-gradient py-3 text-sm font-bold text-white shadow-md shadow-[#126EAD]/20"
                  >
                    <CalendarDays className="h-4 w-4" />
                    <span>Book Now</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}

export default Navbar;