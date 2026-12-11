"use client";

import { useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import {
  ArrowRight,
  HeartHandshake,
  ShieldCheck,
  Stethoscope,
  Award,
  MapPin,
  GraduationCap,
  CalendarDays,
  CheckCircle2,
  Copy,
  Check,
  Sparkles,
} from "lucide-react";

import {
  CLINIC_INFO,
  SERVICES,
  getWhatsAppBookingUrl,
  getClinicMapsUrl,
} from "@/data/clinicData";
import { SafeImage } from "@/components/SafeImage";
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
  AnimatedCounter,
} from "@/components/MotionPrimitives";

const CLINIC_IMAGE =
  "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1000&q=80";
const DOCTOR_IMAGE = "/images/dr-rohit-tomar.webp";

const CARE_VALUES = [
  {
    icon: HeartHandshake,
    title: "Patient-Focused Care",
    badge: "Compassionate",
    description:
      "We aim to understand each patient's dental concerns and provide clear, thoughtful treatment guidance.",
  },
  {
    icon: Stethoscope,
    title: "Dental Expertise",
    badge: "Implantology",
    description:
      "Dental implantology and a comprehensive range of restorative and preventive dental treatments.",
  },
  {
    icon: ShieldCheck,
    title: "Care & Hygiene",
    badge: "Sterile Standards",
    description:
      "We value cleanliness, patient comfort, and a careful, hygienic approach to every dental procedure.",
  },
  {
    icon: Award,
    title: "Informed Decisions",
    badge: "Transparent",
    description:
      "Our goal is to support better oral health and empower patients to make informed care decisions.",
  },
];

export default function AboutPage() {
  const [copiedAddress, setCopiedAddress] = useState(false);

  const whatsappUrl = getWhatsAppBookingUrl();
  const mapsUrl = getClinicMapsUrl();

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(CLINIC_INFO.address);
      setCopiedAddress(true);
      toast.success("Clinic address copied!");
      setTimeout(() => setCopiedAddress(false), 2000);
    } catch {
      toast.error("Unable to copy address automatically.");
    }
  };

  return (
    <div className="overflow-hidden bg-white text-[#173B59] selection:bg-[#DDF2FC] selection:text-[#126EAD]">
      {/* ================= PAGE HERO ================= */}
      <section className="clinical-gradient clinical-dots relative border-b border-[#DDF2FC]/80 py-20 md:py-24">
        <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#42A5DB]/15 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-[#126EAD]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#42A5DB]/30 bg-white/90 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#126EAD] shadow-sm backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-[#42A5DB]" />
              About Our Clinic
            </span>

            <h1 className="mx-auto mt-5 max-w-4xl text-4xl font-extrabold leading-[1.15] tracking-tight text-[#173B59] sm:text-5xl lg:text-[3.25rem]">
              Welcome to{" "}
              <span className="bg-gradient-to-r from-[#126EAD] to-[#42A5DB] bg-clip-text text-transparent">
                Sanjeevni Dental Clinic & Implant Centre
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#536779] sm:text-lg">
              Patient-focused dental care, transparent treatment guidance, and a
              commitment to healthy, confident smiles in Vikasnagar,
              Uttarakhand.
            </p>

            {/* Quick Clinic Highlights Bar */}
            <div className="mx-auto mt-10 grid max-w-2xl grid-cols-1 gap-4 rounded-2xl border border-[#DDF2FC] bg-white/90 p-5 shadow-lg shadow-[#173B59]/5 backdrop-blur-md sm:grid-cols-2">
              <div className="rounded-xl bg-[#F5FAFD] p-3">
                <p className="text-2xl font-extrabold text-[#126EAD]">
                  <AnimatedCounter target={SERVICES.length} />
                </p>
                <p className="mt-0.5 text-xs font-bold uppercase tracking-wider text-[#536779]">
                  Dental & Implant Services
                </p>
              </div>

              <div className="rounded-xl bg-[#F5FAFD] p-3">
                <p className="text-2xl font-extrabold text-[#126EAD]">
                  BDS | Implantologist | MPH
                </p>
                <p className="mt-0.5 text-xs font-bold uppercase tracking-wider text-[#536779]">
                  Clinical & Public Health Care
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= CLINIC INTRODUCTION ================= */}
      <section className="py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <div className="group relative mx-auto w-full max-w-xl">
              <div className="absolute -left-5 -top-5 h-32 w-32 rounded-full bg-[#42A5DB]/20 blur-2xl" />
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] border-8 border-white bg-[#E7F5FC] shadow-2xl shadow-[#173B59]/10">
                <SafeImage
                  src={CLINIC_IMAGE}
                  alt="Modern clinical care at Sanjeevni Dental Clinic & Implant Centre"
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  badge="Vikasnagar, Uttarakhand"
                  priority
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <span className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-[#126EAD]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#42A5DB]" />
              Who We Are
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#173B59] sm:text-4xl">
              Your Dental Health Matters to Us
            </h2>

            <p className="mt-6 leading-8 text-[#536779]">
              Sanjeevni Dental Clinic & Implant Centre provides ethical dental
              treatment and oral healthcare services in Vikasnagar,
              Uttarakhand.
            </p>

            <p className="mt-4 leading-8 text-[#536779]">
              The clinic is led by{" "}
              <strong className="font-semibold text-[#173B59]">
                Dr. Rohit Tomar
              </strong>{" "}
              (BDS, Implantologist, Master of Public Health). Our approach
              focuses on listening to patient concerns, explaining treatment
              options clearly, and supporting informed oral-health decisions.
            </p>

            <p className="mt-4 leading-8 text-[#536779]">
              Whether you are enquiring about dental implants, root canal
              treatment, ceramic crowns, or routine preventive care, our team
              welcomes your questions.
            </p>

            <div className="mt-6 flex flex-wrap gap-4 text-sm font-semibold text-[#173B59]">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#F5FAFD] px-3.5 py-1.5 text-[#126EAD]">
                <CheckCircle2 className="h-4 w-4" />
                Patient-First Guidance
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#F5FAFD] px-3.5 py-1.5 text-[#126EAD]">
                <CheckCircle2 className="h-4 w-4" />
                Modern Implantology
              </span>
            </div>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link
                href="/services"
                className="group inline-flex items-center gap-2 rounded-full primary-gradient px-7 py-3.5 text-sm font-bold text-white shadow-md shadow-[#126EAD]/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
              >
                Explore Treatments
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>

              <Link
                href="/doctor"
                className="inline-flex items-center gap-2 rounded-full border border-[#126EAD]/30 bg-white px-7 py-3.5 text-sm font-bold text-[#126EAD] transition-colors duration-200 hover:border-[#42A5DB] hover:bg-[#F5FAFD]"
              >
                Meet the Doctor
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= OUR VALUES ================= */}
      <section className="border-y border-[#DDF2FC]/70 bg-[#F5FAFD] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#126EAD]">
                Our Approach
              </span>

              <h2 className="mt-3 text-3xl font-extrabold text-[#173B59] sm:text-4xl">
                What Matters in Our Care
              </h2>

              <p className="mt-4 leading-7 text-[#536779]">
                Our clinical philosophy is guided by patient comfort,
                responsible treatment planning, and long-term oral health.
              </p>
            </div>
          </Reveal>

          <StaggerGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CARE_VALUES.map((value) => {
              const Icon = value.icon;

              return (
                <StaggerItem key={value.title}>
                  <div className="interactive-card group flex h-full flex-col rounded-2xl border border-[#DDF2FC] bg-white p-7 shadow-sm">
                    <div className="flex items-center justify-between">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DDF2FC] text-[#126EAD] transition-colors duration-300 group-hover:bg-[#126EAD] group-hover:text-white">
                        <Icon className="h-7 w-7" />
                      </div>

                      <span className="rounded-full bg-[#F5FAFD] px-3 py-1 text-[11px] font-bold text-[#126EAD]">
                        {value.badge}
                      </span>
                    </div>

                    <h3 className="mt-6 text-lg font-extrabold text-[#173B59] transition-colors group-hover:text-[#126EAD]">
                      {value.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-[#536779]">
                      {value.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* ================= DOCTOR INTRODUCTION ================= */}
      <section className="py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <div className="group relative mx-auto w-full max-w-md">
              <div className="absolute -bottom-5 -right-5 h-36 w-36 rounded-full bg-[#126EAD]/15 blur-2xl" />
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] border-8 border-white bg-[#E7F5FC] shadow-2xl shadow-[#173B59]/10">
                <SafeImage
                  src={DOCTOR_IMAGE}
                  alt="Dr. Rohit Tomar - BDS, Implantologist, MPH"
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  badge="Implantologist"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <span className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-[#126EAD]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#42A5DB]" />
              Meet Your Doctor
            </span>

            <h2 className="mt-4 text-3xl font-extrabold text-[#173B59] sm:text-4xl">
              Dr. Rohit Tomar
            </h2>

            <p className="mt-3 inline-block rounded-lg bg-[#F5FAFD] px-3.5 py-1.5 text-sm font-bold text-[#126EAD]">
              BDS | Implantologist | MPH
            </p>

            <p className="mt-6 leading-8 text-[#536779]">
              Dr. Rohit Tomar is associated with Sanjeevni Dental Clinic &
              Implant Centre. His academic and clinical background bridges
              dental surgery and implantology with public health training.
            </p>

            <div className="mt-7 space-y-4">
              <div className="flex items-start gap-4 rounded-2xl border border-[#DDF2FC] bg-[#F5FAFD]/60 p-4 transition-colors hover:border-[#42A5DB]/50 hover:bg-[#F5FAFD]">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#DDF2FC] text-[#126EAD]">
                  <GraduationCap className="h-5 w-5" />
                </div>

                <div>
                  <h3 className="font-bold text-[#173B59]">
                    Bachelor of Dental Surgery (BDS)
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-[#536779]">
                    Dr. Bhimrao Ambedkar University, Agra
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-[#DDF2FC] bg-[#F5FAFD]/60 p-4 transition-colors hover:border-[#42A5DB]/50 hover:bg-[#F5FAFD]">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#DDF2FC] text-[#126EAD]">
                  <GraduationCap className="h-5 w-5" />
                </div>

                <div>
                  <h3 className="font-bold text-[#173B59]">
                    Master of Public Health (MPH)
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-[#536779]">
                    Academy of Scientific & Innovative Research (AcSIR)
                  </p>
                </div>
              </div>
            </div>

            <Link
              href="/doctor"
              className="group mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#126EAD] transition-colors hover:text-[#173B59]"
            >
              <span>View Full Doctor Profile</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ================= LOCATION ================= */}
      <section className="border-y border-[#DDF2FC]/70 bg-[#F5FAFD] py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <span className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-[#126EAD]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#42A5DB]" />
              Find Our Clinic
            </span>

            <h2 className="mt-4 text-3xl font-extrabold text-[#173B59] sm:text-4xl">
              Visit Sanjeevni Dental Clinic
            </h2>

            <p className="mt-5 leading-8 text-[#536779]">
              We welcome enquiries about appointments, dental treatments, and
              directions to our clinic in Vikasnagar.
            </p>

            <div className="mt-7 flex items-start justify-between gap-4 rounded-2xl border border-[#DDF2FC] bg-white p-5 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#DDF2FC] text-[#126EAD]">
                  <MapPin className="h-5 w-5" />
                </div>

                <div>
                  <h3 className="font-bold text-[#173B59]">Clinic Address</h3>

                  <p className="mt-1.5 text-sm leading-7 text-[#536779]">
                    {CLINIC_INFO.address}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyAddress}
                aria-label="Copy clinic address"
                title="Copy address"
                className="shrink-0 rounded-xl border border-[#DDF2FC] bg-[#F5FAFD] p-2.5 text-[#126EAD] transition hover:border-[#42A5DB] hover:bg-[#DDF2FC]"
              >
                {copiedAddress ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            <div className="mt-6 flex flex-wrap gap-3.5">
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full primary-gradient px-7 py-3.5 text-sm font-bold text-white shadow-md shadow-[#126EAD]/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
              >
                <span>Get Directions</span>
                <MapPin className="h-4 w-4" />
              </a>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#126EAD]/30 bg-white px-6 py-3.5 text-sm font-bold text-[#126EAD] transition hover:bg-[#DDF2FC]/50"
              >
                Contact Details
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="overflow-hidden rounded-3xl border border-[#DDF2FC] bg-white p-3 shadow-xl shadow-[#173B59]/8">
              <iframe
                title="Sanjeevni Dental Clinic location"
                src={`https://www.google.com/maps?q=${encodeURIComponent(
                  CLINIC_INFO.address
                )}&output=embed`}
                width="100%"
                height="390"
                className="rounded-2xl"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= APPOINTMENT CTA ================= */}
      <section className="navy-gradient relative overflow-hidden py-20">
        <div className="pointer-events-none absolute -left-20 top-0 h-72 w-72 rounded-full bg-[#42A5DB]/15 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-[#126EAD]/25 blur-3xl" />

        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-[#42A5DB] backdrop-blur-sm">
              <CalendarDays className="h-7 w-7" />
            </div>

            <h2 className="mt-5 text-3xl font-extrabold text-white sm:text-4xl">
              Have Questions About Your Dental Health?
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-white/75">
              Contact Sanjeevni Dental Clinic & Implant Centre to enquire about
              available treatments, dental implants, and appointments.
            </p>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-bold text-[#126EAD] shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#DDF2FC]"
            >
              <span>Enquire on WhatsApp</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>
      </section>
    </div>
  );
}