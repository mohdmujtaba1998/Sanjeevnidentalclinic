"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Search,
  Sparkles,
  CheckCircle2,
  Clock,
  Activity,
  MessageCircle,
  Phone,
  ArrowRight,
  Stethoscope,
} from "lucide-react";

import {
  CLINIC_INFO,
  SERVICES,
  type ServiceCategory,
  getWhatsAppBookingUrl,
} from "@/data/clinicData";
import { SafeImage } from "@/components/SafeImage";
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/MotionPrimitives";

const CATEGORIES: ("All" | ServiceCategory)[] = [
  "All",
  "Implantology",
  "Restorative",
  "Surgical",
  "Preventive & Diagnostics",
];

export default function ServicesPage() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ServiceCategory
  >("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredServices = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return SERVICES.filter((service) => {
      const matchesCategory =
        selectedCategory === "All" || service.category === selectedCategory;
      const matchesQuery =
        !query ||
        service.title.toLowerCase().includes(query) ||
        service.shortDesc.toLowerCase().includes(query) ||
        service.fullDesc.toLowerCase().includes(query) ||
        service.benefits.some((benefit) =>
          benefit.toLowerCase().includes(query)
        );
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <main className="min-h-screen overflow-hidden bg-white text-[#173B59] selection:bg-[#DDF2FC] selection:text-[#126EAD]">
      {/* ================= HERO ================= */}
      <section className="clinical-gradient clinical-dots relative border-b border-[#DDF2FC]/80 py-20 md:py-24">
        <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#42A5DB]/15 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-[#126EAD]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#42A5DB]/30 bg-white/90 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#126EAD] shadow-sm backdrop-blur-sm">
              <Stethoscope className="h-4 w-4 text-[#42A5DB]" />
              Dental Treatments
            </span>

            <h1 className="mx-auto mt-5 max-w-4xl text-4xl font-extrabold leading-tight tracking-tight text-[#173B59] sm:text-5xl lg:text-[3.25rem]">
              Treatments &{" "}
              <span className="bg-gradient-to-r from-[#126EAD] to-[#42A5DB] bg-clip-text text-transparent">
                Clinical Services
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#536779] sm:text-lg">
              Explore dental implants, restorative procedures, oral surgery,
              and preventive care available at{" "}
              <strong className="font-semibold text-[#173B59]">
                {CLINIC_INFO.name}
              </strong>
              .
            </p>
          </Reveal>
        </div>
      </section>

      {/* ================= FILTER & SEARCH BAR ================= */}
      <section className="border-b border-[#DDF2FC]/70 bg-[#F5FAFD] py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-stretch justify-between gap-4 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition-all duration-200 sm:text-sm ${
                    isSelected
                      ? "primary-gradient text-white shadow-md shadow-[#126EAD]/20"
                      : "border border-[#DDF2FC] bg-white text-[#536779] hover:border-[#42A5DB] hover:text-[#126EAD]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#126EAD]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search treatments..."
              aria-label="Search treatments"
              className="w-full rounded-full border border-[#DDF2FC] bg-white py-2.5 pl-10 pr-4 text-sm font-medium text-[#173B59] outline-none transition placeholder:text-[#8193A1] focus:border-[#42A5DB] focus:ring-4 focus:ring-[#42A5DB]/15"
            />
          </div>
        </div>
      </section>

      {/* ================= TREATMENTS CATALOG ================= */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {filteredServices.length === 0 ? (
            <div className="rounded-3xl border border-[#DDF2FC] bg-[#F5FAFD] p-12 text-center">
              <p className="text-lg font-extrabold text-[#173B59]">
                No treatments matched &ldquo;{searchQuery}&rdquo;
              </p>
              <p className="mt-2 text-sm text-[#536779]">
                Try clearing your search or selecting &ldquo;All&rdquo;
                categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
                className="mt-5 inline-flex items-center gap-2 rounded-full primary-gradient px-6 py-2.5 text-sm font-bold text-white"
              >
                <span>Reset Filters</span>
              </button>
            </div>
          ) : (
            <StaggerGroup className="space-y-8">
              {filteredServices.map((service) => (
                <StaggerItem key={service.id}>
                  <article
                    id={service.slug}
                    className="interactive-card scroll-mt-28 overflow-hidden rounded-3xl border border-[#DDF2FC] bg-white shadow-sm"
                  >
                    <div className="grid items-stretch lg:grid-cols-[0.42fr_0.58fr]">
                      {/* Properly Framed Treatment Image */}
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E7F5FC] lg:aspect-auto lg:min-h-[300px]">
                        <SafeImage
                          src={service.image}
                          alt={service.title}
                          className="h-full w-full object-cover object-center"
                          badge={service.category}
                        />
                      </div>

                      {/* Treatment Details */}
                      <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-9">
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5FAFD] px-3 py-1 text-xs font-bold text-[#126EAD]">
                              <Sparkles className="h-3.5 w-3.5 text-[#42A5DB]" />
                              {service.category}
                            </span>
                          </div>

                          <h2 className="mt-3 text-2xl font-extrabold text-[#173B59] sm:text-[1.65rem]">
                            {service.title}
                          </h2>

                          <p className="mt-3 text-sm leading-7 text-[#536779] sm:text-base">
                            {service.fullDesc}
                          </p>

                          {/* Key Benefits */}
                          <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                            {service.benefits.map((benefit) => (
                              <li
                                key={benefit}
                                className="flex items-start gap-2 text-xs font-semibold text-[#173B59] sm:text-sm"
                              >
                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#126EAD]" />
                                <span>{benefit}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Metadata & Booking Actions */}
                        <div className="mt-7 flex flex-col justify-between gap-4 border-t border-[#F5FAFD] pt-5 sm:flex-row sm:items-center">
                          <div className="flex flex-wrap gap-4 text-xs font-semibold text-[#536779]">
                            <span className="inline-flex items-center gap-1.5">
                              <Clock className="h-4 w-4 text-[#126EAD]" />
                              <span>Duration: {service.duration}</span>
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                              <Activity className="h-4 w-4 text-[#126EAD]" />
                              <span>Recovery: {service.recovery}</span>
                            </span>
                          </div>

                          <div className="flex flex-wrap gap-2.5">
                            <a
                              href={getWhatsAppBookingUrl(service.title)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 rounded-full primary-gradient px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:-translate-y-0.5 sm:text-sm"
                            >
                              <MessageCircle className="h-4 w-4" />
                              <span>Enquire on WhatsApp</span>
                            </a>

                            <Link
                              href={`/appointment?treatment=${encodeURIComponent(
                                service.title
                              )}`}
                              className="inline-flex items-center gap-1.5 rounded-full border border-[#126EAD]/30 bg-white px-4 py-2.5 text-xs font-bold text-[#126EAD] transition hover:bg-[#F5FAFD] sm:text-sm"
                            >
                              <span>Book Form</span>
                              <ArrowRight className="h-3.5 w-3.5" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                </StaggerItem>
              ))}
            </StaggerGroup>
          )}
        </div>
      </section>

      {/* ================= BOTTOM CTA ================= */}
      <section className="navy-gradient relative overflow-hidden py-20">
        <div className="pointer-events-none absolute -left-20 top-0 h-72 w-72 rounded-full bg-[#42A5DB]/15 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-[#126EAD]/25 blur-3xl" />

        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              Not Sure Which Treatment You Need?
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-white/75">
              Book a clinical examination with {CLINIC_INFO.doctorName} to
              discuss your symptoms and receive a personalized treatment plan.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a
                href={getWhatsAppBookingUrl("General Dental Consultation")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-bold text-[#126EAD] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#DDF2FC]"
              >
                <MessageCircle className="h-5 w-5" />
                <span>Book Consultation</span>
              </a>

              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 px-7 py-4 text-sm font-bold text-white transition hover:bg-white/15"
              >
                <Phone className="h-5 w-5 text-[#42A5DB]" />
                <span>{CLINIC_INFO.phoneDisplay}</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}