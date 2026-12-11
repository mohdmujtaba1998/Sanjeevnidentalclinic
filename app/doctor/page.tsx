"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  GraduationCap,
  Award,
  BookOpen,
  Stethoscope,
  CalendarDays,
  Phone,
  MapPin,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

import { CLINIC_INFO, getWhatsAppBookingUrl } from "@/data/clinicData";
import { SafeImage } from "@/components/SafeImage";
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/MotionPrimitives";

const EDUCATION = [
  {
    degree: "Bachelor of Dental Surgery (BDS)",
    institution: "Dr. Bhimrao Ambedkar University, Agra",
    year: "2011",
    summary:
      "Core clinical foundation in dental anatomy, restorative procedures, oral diagnosis, and patient care.",
  },
  {
    degree: "Master of Public Health (MPH)",
    institution: "Academy of Scientific & Innovative Research (AcSIR)",
    year: "2024",
    summary:
      "Postgraduate training in community health, epidemiology, preventive care systems, and health research.",
  },
];

const PROFESSIONAL_HIGHLIGHTS = [
  {
    id: "implantology",
    icon: Stethoscope,
    title: "Implantology",
    badge: "Clinical Focus",
    description:
      "Professional focus on dental implantology and restorative tooth replacement options tailored to individual clinical needs.",
    points: [
      "Evaluation for tooth replacement and bite restoration",
      "Structured treatment planning after clinical assessment",
      "Focus on long-term oral function and comfort",
    ],
  },
  {
    id: "research",
    icon: BookOpen,
    title: "Research & Learning",
    badge: "MPH & Evidence",
    description:
      "Academic background bridging clinical dentistry and public health, supporting evidence-aware and preventive care.",
    points: [
      "Combines dental clinical knowledge with public health insights",
      "Emphasis on preventive oral health and hygiene awareness",
      "Continuous learning aligned with modern dental standards",
    ],
  },
  {
    id: "patient-care",
    icon: Award,
    title: "Patient Care",
    badge: "Patient-First",
    description:
      "Committed to listening carefully to patient concerns, explaining options clearly, and supporting informed decisions.",
    points: [
      "Clear communication before starting any procedure",
      "Respectful, attentive, and unhurried consultations",
      "Guidance focused on sustainable oral health",
    ],
  },
];

export default function DoctorPage() {
  const [activeHighlightId, setActiveHighlightId] =
    useState<string>("implantology");

  const whatsappUrl = getWhatsAppBookingUrl(
    "Consultation with Dr. Rohit Tomar"
  );

  const selectedHighlight =
    PROFESSIONAL_HIGHLIGHTS.find((item) => item.id === activeHighlightId) ??
    PROFESSIONAL_HIGHLIGHTS[0];

  return (
    <main className="min-h-screen overflow-hidden bg-white text-[#173B59] selection:bg-[#DDF2FC] selection:text-[#126EAD]">
      {/* ================= HERO AND DOCTOR PROFILE ================= */}
      <section className="clinical-gradient clinical-dots relative border-b border-[#DDF2FC]/80 py-16 sm:py-24">
        <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#42A5DB]/15 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-[#126EAD]/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#42A5DB]/30 bg-white/90 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#126EAD] shadow-sm backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-[#42A5DB]" />
              Meet Your Doctor
            </span>

            <h1 className="mt-6 text-4xl font-extrabold leading-[1.12] tracking-tight text-[#173B59] sm:text-5xl lg:text-6xl">
              Dr. Rohit Tomar
            </h1>

            <p className="mt-4 inline-block rounded-xl bg-white/85 px-4 py-2 text-base font-bold text-[#126EAD] shadow-sm sm:text-lg">
              BDS | Implantologist | MPH
            </p>

            <p className="mt-6 max-w-xl text-base leading-8 text-[#536779]">
              Associated with{" "}
              <strong className="font-semibold text-[#173B59]">
                Sanjeevni Dental Clinic & Implant Centre
              </strong>
              , Dr. Rohit Tomar brings an educational background in dental
              surgery and public health, with a professional focus on
              implantology.
            </p>

            <p className="mt-4 max-w-xl text-base leading-8 text-[#536779]">
              His approach emphasizes patient-focused care, clear treatment
              guidance, and supporting informed decisions about long-term oral
              health.
            </p>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full primary-gradient px-7 py-4 text-sm font-bold text-white shadow-lg shadow-[#126EAD]/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
              >
                <CalendarDays className="h-5 w-5" />
                <span>Book Consultation</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-[#126EAD]/30 bg-white px-7 py-4 text-sm font-bold text-[#173B59] shadow-sm transition-all duration-200 hover:border-[#42A5DB] hover:bg-[#F5FAFD] hover:text-[#126EAD]"
              >
                <Phone className="h-5 w-5 text-[#126EAD]" />
                <span>Call Clinic</span>
              </a>
            </div>

            <div className="mt-9 grid grid-cols-3 gap-4 border-t border-[#126EAD]/15 pt-6">
              <div className="rounded-2xl border border-white/80 bg-white/75 p-3.5 shadow-sm backdrop-blur-sm">
                <p className="text-xl font-extrabold text-[#173B59] sm:text-2xl">
                  BDS
                </p>
                <p className="mt-0.5 text-xs font-medium text-[#536779] sm:text-sm">
                  Dental Surgery
                </p>
              </div>

              <div className="rounded-2xl border border-white/80 bg-white/75 p-3.5 shadow-sm backdrop-blur-sm">
                <p className="text-xl font-extrabold text-[#173B59] sm:text-2xl">
                  MPH
                </p>
                <p className="mt-0.5 text-xs font-medium text-[#536779] sm:text-sm">
                  Public Health
                </p>
              </div>

              <div className="rounded-2xl border border-white/80 bg-white/75 p-3.5 shadow-sm backdrop-blur-sm">
                <p className="text-xl font-extrabold text-[#173B59] sm:text-2xl">
                  Implants
                </p>
                <p className="mt-0.5 text-xs font-medium text-[#536779] sm:text-sm">
                  Clinical Focus
                </p>
              </div>
            </div>
          </Reveal>

          {/* Doctor Photograph */}
          <Reveal delay={0.08}>
            <div className="group relative mx-auto w-full max-w-md pb-6">
              <div className="absolute -inset-5 rounded-[2.5rem] bg-[#42A5DB]/15 blur-2xl" />

              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] border-[8px] border-white bg-[#DDF2FC] shadow-2xl shadow-[#173B59]/12">
                <SafeImage
                  src="/images/dr-rohit-tomar.webp"
                  alt="Dr. Rohit Tomar, BDS, Implantologist and MPH"
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                  priority
                />
              </div>

              <div className="glass-surface absolute bottom-0 left-5 right-5 rounded-2xl p-5 shadow-xl shadow-[#173B59]/10 transition-transform duration-300 hover:-translate-y-1 sm:left-8 sm:right-8">
                <p className="text-lg font-extrabold text-[#173B59]">
                  Dr. Rohit Tomar
                </p>

                <p className="mt-0.5 text-sm font-bold text-[#126EAD]">
                  BDS | Implantologist | MPH
                </p>

                <p className="mt-1.5 text-xs font-medium text-[#536779]">
                  Sanjeevni Dental Clinic & Implant Centre
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= PROFESSIONAL INTRODUCTION ================= */}
      <section className="py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center">
              <span className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-[#126EAD]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#42A5DB]" />
                Professional Profile
              </span>

              <h2 className="mt-4 text-3xl font-extrabold text-[#173B59] sm:text-4xl">
                Dentistry & Public Health
              </h2>
            </div>

            <div className="mt-8 rounded-3xl border border-[#DDF2FC] bg-[#F5FAFD]/60 p-7 shadow-sm sm:p-10">
              <div className="space-y-5 text-base leading-8 text-[#536779]">
                <p>
                  <strong className="font-semibold text-[#173B59]">
                    Dr. Rohit Tomar
                  </strong>{" "}
                  holds a Bachelor of Dental Surgery (BDS) from Dr. Bhimrao
                  Ambedkar University, Agra, and a Master of Public Health (MPH)
                  from the Academy of Scientific & Innovative Research (AcSIR).
                </p>

                <p>
                  His professional interests include dental implantology,
                  restorative and general dental treatment, and patient-centered
                  care. At Sanjeevni Dental Clinic & Implant Centre, patients
                  can enquire about available treatments, discuss clinical
                  options, and plan care with confidence.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= EDUCATION ================= */}
      <section className="border-y border-[#DDF2FC]/70 bg-[#F5FAFD] py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-12 text-center">
              <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#126EAD]">
                Academic Background
              </span>

              <h2 className="mt-3 text-3xl font-extrabold text-[#173B59] sm:text-4xl">
                Education & Qualifications
              </h2>
            </div>
          </Reveal>

          <StaggerGroup className="space-y-6">
            {EDUCATION.map((item) => (
              <StaggerItem key={item.degree}>
                <div className="interactive-card group flex flex-col gap-5 rounded-2xl border border-[#DDF2FC] bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:p-7">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#DDF2FC] text-[#126EAD] transition-colors duration-300 group-hover:bg-[#126EAD] group-hover:text-white">
                    <GraduationCap className="h-7 w-7" />
                  </div>

                  <div className="flex-1">
                    <h3 className="text-lg font-extrabold text-[#173B59] transition-colors group-hover:text-[#126EAD]">
                      {item.degree}
                    </h3>

                    <p className="mt-1 text-sm font-semibold text-[#126EAD]">
                      {item.institution}
                    </p>

                    <p className="mt-2 text-sm leading-6 text-[#536779]">
                      {item.summary}
                    </p>
                  </div>

                  <span className="w-fit shrink-0 rounded-full border border-[#DDF2FC] bg-[#F5FAFD] px-4 py-2 text-sm font-extrabold text-[#126EAD] tabular-nums">
                    {item.year}
                  </span>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* ================= PROFESSIONAL HIGHLIGHTS ================= */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#126EAD]">
                Areas of Focus
              </span>

              <h2 className="mt-3 text-3xl font-extrabold text-[#173B59] sm:text-4xl">
                Professional Interests
              </h2>
            </div>

            {/* Interactive Focus Selector Pills */}
            <div className="mb-10 flex flex-wrap justify-center gap-2.5">
              {PROFESSIONAL_HIGHLIGHTS.map((item) => {
                const isSelected = item.id === activeHighlightId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveHighlightId(item.id)}
                    className={`rounded-full px-5 py-2.5 text-sm font-bold transition-all duration-200 ${
                      isSelected
                        ? "primary-gradient text-white shadow-md shadow-[#126EAD]/20"
                        : "border border-[#DDF2FC] bg-[#F5FAFD] text-[#536779] hover:border-[#42A5DB] hover:text-[#126EAD]"
                    }`}
                  >
                    {item.title}
                  </button>
                );
              })}
            </div>
          </Reveal>

          <StaggerGroup className="grid gap-6 md:grid-cols-3">
            {PROFESSIONAL_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              const isSelected = item.id === activeHighlightId;

              return (
                <StaggerItem key={item.title}>
                  <div
                    onClick={() => setActiveHighlightId(item.id)}
                    className={`interactive-card group flex h-full cursor-pointer flex-col rounded-2xl border p-7 transition-all ${
                      isSelected
                        ? "border-[#42A5DB] bg-[#F5FAFD]/70 shadow-lg shadow-[#126EAD]/10"
                        : "border-[#DDF2FC] bg-white"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DDF2FC] text-[#126EAD] transition-colors duration-300 group-hover:bg-[#126EAD] group-hover:text-white">
                        <Icon className="h-7 w-7" />
                      </div>

                      <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-[#126EAD] shadow-xs">
                        {item.badge}
                      </span>
                    </div>

                    <h3 className="mt-5 text-xl font-extrabold text-[#173B59] transition-colors group-hover:text-[#126EAD]">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-[#536779]">
                      {item.description}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-[#DDF2FC]/80 pt-4 text-xs font-medium text-[#536779] sm:text-sm">
                      {item.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#126EAD]" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>

          {/* Active Focus Summary Bar */}
          <Reveal delay={0.1}>
            <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#DDF2FC] bg-[#F5FAFD] px-6 py-5 text-center sm:flex-row sm:text-left">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#126EAD]">
                  Selected Focus: {selectedHighlight.title}
                </span>
                <p className="mt-1 text-sm font-medium text-[#173B59]">
                  {selectedHighlight.description}
                </p>
              </div>

              <a
                href={getWhatsAppBookingUrl(
                  `${selectedHighlight.title} Consultation with Dr. Rohit Tomar`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded-full primary-gradient px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:-translate-y-0.5 sm:text-sm"
              >
                <span>Ask About {selectedHighlight.title}</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= CLINIC ASSOCIATION ================= */}
      <section className="clinical-gradient border-t border-[#DDF2FC] py-20">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#126EAD] shadow-sm">
              <MapPin className="h-6 w-6" />
            </div>

            <h2 className="mt-5 text-3xl font-extrabold text-[#173B59]">
              Sanjeevni Dental Clinic & Implant Centre
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#536779] sm:text-base">
              Visit the clinic in Vikasnagar, Uttarakhand, to enquire about
              dental implants, treatments, and consultation timings.
            </p>

            <div className="mt-7 flex flex-wrap justify-center gap-3.5">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-full primary-gradient px-7 py-4 text-sm font-bold text-white shadow-lg shadow-[#126EAD]/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
              >
                <span>Contact the Clinic</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>

              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-full border border-[#126EAD]/30 bg-white px-7 py-4 text-sm font-bold text-[#173B59] shadow-sm transition hover:border-[#42A5DB] hover:bg-[#F5FAFD]"
              >
                <span>View Treatments</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}