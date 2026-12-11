"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  HeartHandshake,
  Stethoscope,
  Phone,
  CalendarDays,
  MapPin,
  Sparkles,
  Clock,
  Award,
  MessageCircle,
} from "lucide-react";

import {
  CLINIC_INFO,
  SERVICES,
  type ServiceItem,
  getWhatsAppBookingUrl,
} from "@/data/clinicData";
import { SafeImage } from "@/components/SafeImage";
import { Reveal } from "@/components/MotionPrimitives";
import { FAQAccordion } from "@/components/FaqAccordion";

const WHY_CHOOSE_US = [
  {
    icon: HeartHandshake,
    title: "Patient-Focused Care",
    description:
      "We take time to listen to your concerns, explain every step clearly, and deliver gentle, anxiety-free dental care.",
    badge: "Compassionate Approach",
  },
  {
    icon: Stethoscope,
    title: "Implant & Clinical Expertise",
    description:
      "Led by Dr. Rohit Tomar (BDS, Implantologist, MPH), combining surgical precision with evidence-based dentistry.",
    badge: "Specialized Care",
  },
  {
    icon: ShieldCheck,
    title: "Strict Sterilization & Hygiene",
    description:
      "Hospital-grade autoclave sterilization and international infection-control protocols for your complete safety.",
    badge: "100% Hygienic",
  },
  {
    icon: Sparkles,
    title: "Long-Term Healthy Smiles",
    description:
      "Preventive and restorative treatments designed to protect your natural teeth and keep you smiling confidently.",
    badge: "Lasting Results",
  },
];

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedTreatment, setSelectedTreatment] = useState<string>("");

  const categories = useMemo(() => {
    const cats = SERVICES.map((s: ServiceItem) => s.category).filter(Boolean);
    return ["All", ...Array.from(new Set(cats))];
  }, []);

  const filteredServices = useMemo(() => {
    const list =
      selectedCategory === "All"
        ? SERVICES
        : SERVICES.filter((s: ServiceItem) => s.category === selectedCategory);
    return list.slice(0, 6);
  }, [selectedCategory]);

  return (
    <div className="overflow-hidden bg-white text-[#173B59] selection:bg-[#DDF2FC] selection:text-[#126EAD]">
      {/* ================= HERO SECTION ================= */}
      <section className="clinical-gradient relative border-b border-[#DDF2FC]/80">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-24 top-12 h-72 w-72 rounded-full bg-[#42A5DB]/10 blur-3xl" />
          <div className="absolute right-0 top-1/3 h-96 w-96 rounded-full bg-[#126EAD]/10 blur-3xl" />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#42A5DB]/30 bg-white/90 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#126EAD] shadow-sm backdrop-blur-sm sm:text-sm sm:normal-case sm:tracking-normal">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#42A5DB] opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#126EAD]" />
                </span>
                Sanjeevni Dental Clinic & Implant Centre
              </div>

              <h1 className="text-4xl font-extrabold leading-[1.15] tracking-tight text-[#173B59] sm:text-5xl lg:text-[3.5rem]">
                Advanced Dental Care.
                <span className="mt-1 block bg-gradient-to-r from-[#126EAD] to-[#42A5DB] bg-clip-text text-transparent">
                  Healthy Smiles for Life.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-[#536779] sm:text-lg">
                Experience modern, patient-first dentistry with{" "}
                <strong className="font-semibold text-[#173B59]">
                  Dr. Rohit Tomar
                </strong>
                . From precision dental implants to gentle family dental care,
                we help you smile with lasting confidence.
              </p>

              {/* Interactive Quick-Select Booking Bar */}
              <div className="mt-8 rounded-2xl border border-[#DDF2FC] bg-white/95 p-3 shadow-lg shadow-[#173B59]/5 backdrop-blur-sm">
                <div className="flex flex-col gap-3 sm:flex-row">
                  <select
                    aria-label="Select treatment for quick booking"
                    value={selectedTreatment}
                    onChange={(e) => setSelectedTreatment(e.target.value)}
                    className="w-full rounded-xl border border-[#DDF2FC] bg-[#F5FAFD] px-4 py-3.5 text-sm font-medium text-[#173B59] outline-none transition focus:border-[#42A5DB] focus:bg-white sm:flex-1"
                  >
                    <option value="">General Consultation / Check-up</option>
                    {SERVICES.map((service) => (
                      <option key={service.id} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                  </select>

                  <a
                    href={getWhatsAppBookingUrl(
                      selectedTreatment || undefined
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-center gap-2 rounded-xl primary-gradient px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-[#126EAD]/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0"
                  >
                    <CalendarDays className="h-4 w-4" />
                    <span>Book on WhatsApp</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </div>

              {/* Secondary CTA & Trust Badges */}
              <div className="mt-6 flex flex-wrap items-center gap-6">
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#173B59] transition hover:text-[#126EAD]"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#DDF2FC] text-[#126EAD]">
                    <Phone className="h-4 w-4" />
                  </span>
                  Call Clinic Directly
                </a>

                <div className="hidden h-5 w-px bg-[#DDF2FC] sm:block" />

                <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-[#536779]">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-[#126EAD]" />
                    Implantology Specialist
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-[#126EAD]" />
                    Pain-Free Approach
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Hero Visual Card */}
          <Reveal delay={0.08}>
            <div className="relative mx-auto w-full max-w-xl pb-6 lg:ml-auto">
              <div className="absolute -left-6 -top-6 h-36 w-36 rounded-full bg-[#42A5DB]/25 blur-2xl" />
              <div className="absolute -bottom-6 -right-6 h-44 w-44 rounded-full bg-[#126EAD]/15 blur-2xl" />

              <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] border-8 border-white bg-[#E7F5FC] shadow-2xl shadow-[#173B59]/12">
                <SafeImage
                  src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=85"
                  alt="Modern dental clinic treatment room"
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  priority
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#173B59]/35 via-transparent to-transparent" />
              </div>

              {/* Floating Doctor Card */}
              <div className="absolute bottom-0 left-4 right-4 rounded-2xl border border-[#DDF2FC] bg-white/95 p-5 shadow-xl shadow-[#173B59]/10 backdrop-blur-md transition-transform duration-300 hover:-translate-y-1 sm:left-8 sm:right-8">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <span className="inline-block rounded-md bg-[#DDF2FC] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#126EAD]">
                      Chief Dental Surgeon
                    </span>
                    <p className="mt-1.5 text-lg font-extrabold text-[#173B59]">
                      Dr. Rohit Tomar
                    </p>
                    <p className="text-sm font-medium text-[#536779]">
                      BDS | Implantologist | MPH
                    </p>
                  </div>

                  <Link
                    href="/doctor"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F5FAFD] text-[#126EAD] transition hover:bg-[#126EAD] hover:text-white"
                    title="View Doctor Profile"
                  >
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= CLINIC INTRODUCTION ================= */}
      <section className="py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <div className="relative">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-3xl border border-[#DDF2FC] bg-[#E7F5FC] shadow-xl shadow-[#173B59]/5">
                <SafeImage
                  src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1100&q=85"
                  alt="Dental professional providing patient care"
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                />
              </div>

              {/* Floating Location & Hours Pill */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#DDF2FC] bg-[#F5FAFD] px-5 py-4 sm:relative sm:mx-6 sm:-mt-8 sm:bg-white sm:shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#DDF2FC] text-[#126EAD]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#536779]">
                      Location
                    </p>
                    <p className="text-sm font-bold text-[#173B59]">
                      Vikasnagar, Uttarakhand
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#DDF2FC] text-[#126EAD]">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#536779]">
                      Appointments
                    </p>
                    <p className="text-sm font-bold text-[#173B59]">
                      Walk-in & Scheduled
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <span className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-[#126EAD]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#42A5DB]" />
              Welcome to Sanjeevni
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#173B59] sm:text-4xl">
              Dental Care That Puts Patients First
            </h2>

            <p className="mt-5 leading-8 text-[#536779]">
              Sanjeevni Dental Clinic & Implant Centre is dedicated to
              delivering ethical, transparent, and comfortable dental care
              tailored to each individual.
            </p>

            <p className="mt-4 leading-8 text-[#536779]">
              Led by{" "}
              <strong className="font-semibold text-[#173B59]">
                Dr. Rohit Tomar
              </strong>
              , we combine advanced implantology with preventive public-health
              principles—ensuring you clearly understand every treatment option
              before we begin.
            </p>

            <div className="mt-7 grid grid-cols-2 gap-4 border-y border-[#DDF2FC] py-5">
              <div>
                <p className="text-2xl font-extrabold text-[#126EAD]">
                  Transparent
                </p>
                <p className="mt-1 text-sm text-[#536779]">
                  Clear treatment plans & honest guidance
                </p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-[#126EAD]">
                  Modern Care
                </p>
                <p className="mt-1 text-sm text-[#536779]">
                  Updated clinical equipment & sterilization
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 rounded-full primary-gradient px-7 py-3.5 text-sm font-bold text-white shadow-md shadow-[#126EAD]/20 transition hover:-translate-y-0.5"
              >
                <span>Discover Our Clinic</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= SERVICES SECTION ================= */}
      <section className="border-y border-[#DDF2FC]/70 bg-[#F5FAFD] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#126EAD]">
                Our Treatments
              </span>

              <h2 className="mt-3 text-3xl font-extrabold text-[#173B59] sm:text-4xl">
                Dental Services for Your Smile
              </h2>

              <p className="mt-4 leading-7 text-[#536779]">
                Explore comprehensive dental and implant treatments tailored to
                restore function, comfort, and aesthetics.
              </p>
            </div>
          </Reveal>

          {categories.length > 1 && (
            <div className="mb-10 flex flex-wrap justify-center gap-2.5">
              {categories.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-full px-5 py-2 text-sm font-bold transition-all duration-200 ${
                      active
                        ? "primary-gradient text-white shadow-md shadow-[#126EAD]/20"
                        : "border border-[#DDF2FC] bg-white text-[#536779] hover:border-[#42A5DB] hover:text-[#126EAD]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          )}

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((service) => (
              <Reveal key={service.id}>
                <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#DDF2FC] bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#42A5DB]/50 hover:shadow-xl hover:shadow-[#173B59]/8">
                  <Link
                    href={`/services#${service.slug}`}
                    className="relative block aspect-[16/10] w-full overflow-hidden bg-[#E7F5FC]"
                  >
                    <SafeImage
                      src={service.image}
                      alt={service.title}
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#173B59]/30 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  </Link>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="mb-4 flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#DDF2FC] text-[#126EAD] transition-colors duration-300 group-hover:bg-[#126EAD] group-hover:text-white">
                        <Stethoscope className="h-5 w-5" />
                      </div>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#42A5DB]">
                        {service.category}
                      </span>
                    </div>

                    <Link href={`/services#${service.slug}`}>
                      <h3 className="text-lg font-extrabold text-[#173B59] transition-colors group-hover:text-[#126EAD]">
                        {service.title}
                      </h3>
                    </Link>

                    <p className="mt-3 line-clamp-3 flex-1 text-sm leading-7 text-[#536779]">
                      {service.shortDesc}
                    </p>

                    <div className="mt-6 flex items-center justify-between border-t border-[#F5FAFD] pt-4">
                      <Link
                        href={`/services#${service.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-[#126EAD]"
                      >
                        <span>Details</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Link>

                      <a
                        href={getWhatsAppBookingUrl(service.title)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#F5FAFD] px-3.5 py-1.5 text-xs font-bold text-[#173B59] transition hover:bg-[#126EAD] hover:text-white"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>Enquire</span>
                      </a>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 rounded-full border-2 border-[#126EAD] bg-white px-8 py-3.5 text-sm font-bold text-[#126EAD] transition-all duration-300 hover:bg-[#126EAD] hover:text-white hover:shadow-lg hover:shadow-[#126EAD]/20"
            >
              <span>View All Dental Treatments</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#126EAD]">
                Why Sanjeevni
              </span>

              <h2 className="mt-3 text-3xl font-extrabold text-[#173B59] sm:text-4xl">
                A Thoughtful Approach to Dental Care
              </h2>
            </div>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_US.map((item) => {
              const Icon = item.icon;

              return (
                <Reveal key={item.title}>
                  <div className="group flex h-full flex-col rounded-2xl border border-[#DDF2FC] bg-white p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#42A5DB]/50 hover:shadow-xl hover:shadow-[#173B59]/8">
                    <div className="mb-5 flex items-center justify-between">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DDF2FC] text-[#126EAD] transition-colors duration-300 group-hover:bg-[#126EAD] group-hover:text-white">
                        <Icon className="h-7 w-7" />
                      </div>
                      <span className="rounded-full bg-[#F5FAFD] px-3 py-1 text-[11px] font-bold text-[#126EAD]">
                        {item.badge}
                      </span>
                    </div>

                    <h3 className="text-lg font-extrabold text-[#173B59]">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-[#536779]">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= DOCTOR SECTION ================= */}
      <section className="clinical-gradient border-y border-[#DDF2FC] py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <span className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-[#126EAD]">
              <Award className="h-4 w-4" />
              Meet Your Dentist
            </span>

            <h2 className="mt-4 text-3xl font-extrabold text-[#173B59] sm:text-4xl">
              Dr. Rohit Tomar
            </h2>

            <p className="mt-3 inline-block rounded-lg bg-white/80 px-3.5 py-1.5 text-sm font-bold text-[#126EAD] shadow-sm">
              BDS | Implantologist | Master of Public Health (MPH)
            </p>

            <p className="mt-5 leading-8 text-[#536779]">
              Dr. Rohit Tomar leads Sanjeevni Dental Clinic & Implant Centre,
              combining clinical dental surgery and implantology with a strong
              foundation in public health—ensuring ethical, preventive, and
              patient-centered treatment for every visitor.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/doctor"
                className="group inline-flex items-center gap-2 rounded-full primary-gradient px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#126EAD]/20 transition hover:-translate-y-0.5"
              >
                <span>Know Your Doctor</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="rounded-3xl border border-[#DDF2FC] bg-white p-8 shadow-xl shadow-[#173B59]/8 sm:p-10">
              <div className="flex items-center justify-between border-b border-[#F5FAFD] pb-5">
                <h3 className="text-xl font-extrabold text-[#173B59]">
                  Academic & Clinical Credentials
                </h3>
                <span className="rounded-full bg-[#DDF2FC] px-3 py-1 text-xs font-bold text-[#126EAD]">
                  Verified
                </span>
              </div>

              <div className="mt-7 space-y-6">
                <div className="relative border-l-4 border-[#42A5DB] pl-5 transition-all hover:border-[#126EAD]">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#126EAD]">
                    Postgraduate Qualification
                  </span>
                  <p className="mt-1 text-lg font-bold text-[#173B59]">
                    Master of Public Health (MPH)
                  </p>
                  <p className="mt-1 text-sm leading-6 text-[#536779]">
                    Academy of Scientific & Innovative Research (AcSIR)
                  </p>
                </div>

                <div className="relative border-l-4 border-[#42A5DB] pl-5 transition-all hover:border-[#126EAD]">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#126EAD]">
                    Dental Degree
                  </span>
                  <p className="mt-1 text-lg font-bold text-[#173B59]">
                    Bachelor of Dental Surgery (BDS)
                  </p>
                  <p className="mt-1 text-sm leading-6 text-[#536779]">
                    Dr. Bhimrao Ambedkar University, Agra
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= FAQ SECTION ================= */}
      <FAQAccordion />

      {/* ================= CONTACT CTA ================= */}
      <section className="relative overflow-hidden bg-[#173B59] py-20">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#42A5DB]/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 left-10 h-72 w-72 rounded-full bg-[#126EAD]/20 blur-3xl" />

        <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-4 text-center sm:px-6 lg:flex-row lg:px-8 lg:text-left">
          <div>
            <span className="inline-block rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#42A5DB]">
              Schedule Your Visit
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">
              Ready to Take Care of Your Smile?
            </h2>

            <p className="mt-3 max-w-2xl leading-7 text-white/75">
              Reach out to Sanjeevni Dental Clinic & Implant Centre to book a
              consultation or ask about your dental treatment options.
            </p>

            <p className="mt-4 flex items-center justify-center gap-2 text-sm font-medium text-white/90 lg:justify-start">
              <MapPin className="h-4 w-4 text-[#42A5DB]" />
              Vikasnagar, Uttarakhand
            </p>
          </div>

          <div className="flex w-full flex-col gap-3.5 sm:w-auto sm:flex-row">
            <a
              href={getWhatsAppBookingUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-bold text-[#126EAD] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#DDF2FC]"
            >
              <CalendarDays className="h-5 w-5" />
              <span>Book Appointment</span>
            </a>

            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/5 px-8 py-4 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/15"
            >
              <span>Contact Us</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}