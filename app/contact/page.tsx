"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  ArrowRight,
  Navigation,
  CalendarDays,
  CheckCircle2,
  Copy,
  Check,
  Sparkles,
} from "lucide-react";

import {
  CLINIC_INFO,
  getWhatsAppBookingUrl,
  getClinicMapsUrl,
} from "@/data/clinicData";
import { FacebookIcon, InstagramIcon } from "@/components/SocialIcons";
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/MotionPrimitives";

const CLINIC_HOURS = [
  { day: "Sunday", time: "10:00 AM – 8:00 PM" },
  { day: "Monday", time: "10:00 AM – 8:00 PM" },
  { day: "Tuesday", time: "10:00 AM – 8:00 PM" },
  { day: "Wednesday", time: "10:00 AM – 8:00 PM" },
  { day: "Thursday", time: "10:00 AM – 8:00 PM" },
  { day: "Friday", time: "10:00 AM – 8:00 PM" },
  { day: "Saturday", time: "Please confirm" },
];

type CopyKey = "address" | "phone" | "whatsapp" | "email";

export default function ContactPage() {
  const [copiedKey, setCopiedKey] = useState<CopyKey | null>(null);
  const [todayName, setTodayName] = useState<string>("");

  useEffect(() => {
    setTodayName(
      new Date().toLocaleDateString("en-US", { weekday: "long" })
    );
  }, []);

  const whatsappUrl = getWhatsAppBookingUrl();
  const mapUrl = getClinicMapsUrl();
  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    CLINIC_INFO.address
  )}&output=embed`;

  const handleCopy = async (value: string, key: CopyKey, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      toast.success(`${label} copied!`);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      toast.error(`Unable to copy ${label.toLowerCase()} automatically.`);
    }
  };

  return (
    <main className="min-h-screen overflow-hidden bg-white text-[#173B59] selection:bg-[#DDF2FC] selection:text-[#126EAD]">
      {/* ================= HERO ================= */}
      <section className="clinical-gradient clinical-dots relative border-b border-[#DDF2FC]/80 py-20 md:py-24">
        <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#42A5DB]/15 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-[#126EAD]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#42A5DB]/30 bg-white/90 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#126EAD] shadow-sm backdrop-blur-sm">
              <MessageCircle className="h-4 w-4 text-[#42A5DB]" />
              Get in Touch
            </span>

            <h1 className="mx-auto mt-5 max-w-4xl text-4xl font-extrabold leading-tight tracking-tight text-[#173B59] sm:text-5xl lg:text-[3.25rem]">
              Contact{" "}
              <span className="bg-gradient-to-r from-[#126EAD] to-[#42A5DB] bg-clip-text text-transparent">
                Sanjeevni Dental Clinic
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#536779] sm:text-lg">
              Have a dental concern or want to enquire about an appointment
              with{" "}
              <strong className="font-semibold text-[#173B59]">
                {CLINIC_INFO.doctorName}
              </strong>
              ? Reach out using any of the options below.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full primary-gradient px-8 py-4 text-sm font-bold text-white shadow-lg shadow-[#126EAD]/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
              >
                <MessageCircle className="h-5 w-5" />
                <span>WhatsApp Us</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#126EAD]/30 bg-white px-8 py-4 text-sm font-bold text-[#173B59] shadow-sm transition-all duration-200 hover:border-[#42A5DB] hover:bg-[#F5FAFD] hover:text-[#126EAD]"
              >
                <Phone className="h-5 w-5 text-[#126EAD]" />
                <span>Call Clinic</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= CONTACT INFORMATION ================= */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-14 text-center">
              <span className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-[#126EAD]">
                <Sparkles className="h-4 w-4 text-[#42A5DB]" />
                Clinic Information
              </span>

              <h2 className="mt-3 text-3xl font-extrabold text-[#173B59] sm:text-4xl">
                We&apos;re Here to Help
              </h2>
            </div>
          </Reveal>

          <StaggerGroup className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* Address */}
            <StaggerItem>
              <div className="interactive-card group flex h-full flex-col rounded-3xl border border-[#DDF2FC] bg-white p-7 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DDF2FC] text-[#126EAD] transition-colors duration-300 group-hover:bg-[#126EAD] group-hover:text-white">
                    <MapPin className="h-7 w-7" />
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(CLINIC_INFO.address, "address", "Clinic address")
                    }
                    aria-label="Copy clinic address"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#DDF2FC] bg-[#F5FAFD] px-3 py-1.5 text-xs font-bold text-[#126EAD] transition hover:border-[#42A5DB] hover:bg-[#DDF2FC]"
                  >
                    {copiedKey === "address" ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <h3 className="mt-6 text-xl font-extrabold text-[#173B59]">
                  Visit Our Clinic
                </h3>

                <p className="mt-3 flex-1 text-sm leading-7 text-[#536779]">
                  {CLINIC_INFO.address}
                </p>

                <a
                  href={mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#126EAD] transition-colors hover:text-[#173B59]"
                >
                  <span>Get Directions</span>
                  <Navigation className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                </a>
              </div>
            </StaggerItem>

            {/* Phone */}
            <StaggerItem>
              <div className="interactive-card group flex h-full flex-col rounded-3xl border border-[#DDF2FC] bg-white p-7 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DDF2FC] text-[#126EAD] transition-colors duration-300 group-hover:bg-[#126EAD] group-hover:text-white">
                    <Phone className="h-7 w-7" />
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(
                        CLINIC_INFO.phoneDisplay,
                        "phone",
                        "Phone number"
                      )
                    }
                    aria-label="Copy phone number"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#DDF2FC] bg-[#F5FAFD] px-3 py-1.5 text-xs font-bold text-[#126EAD] transition hover:border-[#42A5DB] hover:bg-[#DDF2FC]"
                  >
                    {copiedKey === "phone" ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <h3 className="mt-6 text-xl font-extrabold text-[#173B59]">
                  Call Us
                </h3>

                <p className="mt-3 flex-1 text-sm leading-7 text-[#536779]">
                  Speak directly with our clinic for treatment guidance,
                  timings, and appointment enquiries.
                </p>

                <a
                  href={CLINIC_INFO.phoneHref}
                  className="mt-6 inline-flex items-center gap-2 text-base font-extrabold text-[#126EAD] transition-colors hover:text-[#173B59]"
                >
                  <span>{CLINIC_INFO.phoneDisplay}</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </StaggerItem>

            {/* WhatsApp */}
            <StaggerItem>
              <div className="interactive-card group flex h-full flex-col rounded-3xl border border-[#DDF2FC] bg-white p-7 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DDF2FC] text-[#126EAD] transition-colors duration-300 group-hover:bg-[#126EAD] group-hover:text-white">
                    <MessageCircle className="h-7 w-7" />
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(
                        CLINIC_INFO.whatsappDisplay,
                        "whatsapp",
                        "WhatsApp number"
                      )
                    }
                    aria-label="Copy WhatsApp number"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#DDF2FC] bg-[#F5FAFD] px-3 py-1.5 text-xs font-bold text-[#126EAD] transition hover:border-[#42A5DB] hover:bg-[#DDF2FC]"
                  >
                    {copiedKey === "whatsapp" ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <h3 className="mt-6 text-xl font-extrabold text-[#173B59]">
                  WhatsApp Enquiries
                </h3>

                <p className="mt-3 flex-1 text-sm leading-7 text-[#536779]">
                  Send a message on WhatsApp to enquire about appointments and
                  available dental treatments.
                </p>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-base font-extrabold text-[#126EAD] transition-colors hover:text-[#173B59]"
                >
                  <span>{CLINIC_INFO.whatsappDisplay}</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </StaggerItem>

            {/* Email */}
            <StaggerItem>
              <div className="interactive-card group flex h-full flex-col rounded-3xl border border-[#DDF2FC] bg-white p-7 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DDF2FC] text-[#126EAD] transition-colors duration-300 group-hover:bg-[#126EAD] group-hover:text-white">
                    <Mail className="h-7 w-7" />
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(CLINIC_INFO.email, "email", "Email address")
                    }
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#DDF2FC] bg-[#F5FAFD] px-3 py-1.5 text-xs font-bold text-[#126EAD] transition hover:border-[#42A5DB] hover:bg-[#DDF2FC]"
                  >
                    {copiedKey === "email" ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <h3 className="mt-6 text-xl font-extrabold text-[#173B59]">
                  Email Us
                </h3>

                <p className="mt-3 flex-1 text-sm leading-7 text-[#536779]">
                  For written enquiries or follow-up notes, you can reach us by
                  email anytime.
                </p>

                <a
                  href={`mailto:${CLINIC_INFO.email}`}
                  className="mt-6 inline-flex items-center gap-2 break-all text-sm font-extrabold text-[#126EAD] transition-colors hover:text-[#173B59]"
                >
                  <span>{CLINIC_INFO.email}</span>
                </a>
              </div>
            </StaggerItem>

            {/* Doctor & Booking */}
            <StaggerItem>
              <div className="interactive-card group flex h-full flex-col rounded-3xl border border-[#DDF2FC] bg-white p-7 shadow-sm">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DDF2FC] text-[#126EAD] transition-colors duration-300 group-hover:bg-[#126EAD] group-hover:text-white">
                  <CalendarDays className="h-7 w-7" />
                </div>

                <h3 className="mt-6 text-xl font-extrabold text-[#173B59]">
                  Consult Our Doctor
                </h3>

                <p className="mt-3 flex-1 text-sm leading-7 text-[#536779]">
                  Learn more about{" "}
                  <strong className="font-semibold text-[#173B59]">
                    {CLINIC_INFO.doctorName}
                  </strong>{" "}
                  ({CLINIC_INFO.doctorQualification}) or use our structured
                  appointment form.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <Link
                    href="/doctor"
                    className="group/link inline-flex items-center gap-1.5 text-sm font-bold text-[#126EAD] transition-colors hover:text-[#173B59]"
                  >
                    <span>Doctor Profile</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-1" />
                  </Link>

                  <span className="text-[#DDF2FC]">|</span>

                  <Link
                    href="/appointment"
                    className="text-sm font-bold text-[#173B59] transition-colors hover:text-[#126EAD]"
                  >
                    <span>Appointment Form</span>
                  </Link>
                </div>
              </div>
            </StaggerItem>

            {/* Clinic Opening Hours */}
            <StaggerItem>
              <div className="interactive-card group flex h-full flex-col rounded-3xl border border-[#DDF2FC] bg-white p-7 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DDF2FC] text-[#126EAD] transition-colors duration-300 group-hover:bg-[#126EAD] group-hover:text-white">
                    <Clock className="h-7 w-7" />
                  </div>

                  {todayName && (
                    <span className="rounded-full bg-[#F5FAFD] px-3 py-1 text-xs font-bold text-[#126EAD]">
                      Today: {todayName}
                    </span>
                  )}
                </div>

                <h3 className="mt-6 text-xl font-extrabold text-[#173B59]">
                  Clinic Opening Hours
                </h3>

                <p className="mt-1.5 text-sm text-[#536779]">
                  Weekly consultation schedule
                </p>

                <div className="mt-4 divide-y divide-[#F5FAFD]">
                  {CLINIC_HOURS.map((item) => {
                    const isToday = Boolean(todayName) && item.day === todayName;
                    return (
                      <div
                        key={item.day}
                        className={`flex items-center justify-between gap-3 rounded-lg px-2 py-2.5 text-sm transition-colors ${
                          isToday ? "bg-[#F5FAFD]" : ""
                        }`}
                      >
                        <span className="flex items-center gap-2 font-bold text-[#173B59]">
                          {isToday && (
                            <span className="h-2 w-2 rounded-full bg-[#42A5DB]" />
                          )}
                          <span>{item.day}</span>
                        </span>

                        <span
                          className={
                            item.day === "Saturday"
                              ? "text-right text-xs font-bold text-amber-700"
                              : "text-right font-bold text-[#126EAD]"
                          }
                        >
                          {item.time}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-4 flex items-start gap-2 rounded-xl border border-[#DDF2FC] bg-[#F5FAFD] p-3 text-xs leading-5 text-[#536779]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#126EAD]" />
                  <span>
                    Please call ahead to confirm Saturday timings and slot
                    availability.
                  </span>
                </div>
              </div>
            </StaggerItem>
          </StaggerGroup>
        </div>
      </section>

      {/* ================= MAP ================= */}
      <section className="border-y border-[#DDF2FC]/70 bg-[#F5FAFD] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-10 text-center">
              <span className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-[#126EAD]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#42A5DB]" />
                Find Us
              </span>

              <h2 className="mt-3 text-3xl font-extrabold text-[#173B59] sm:text-4xl">
                Visit Our Location
              </h2>

              <p className="mt-3 text-sm text-[#536779] sm:text-base">
                {CLINIC_INFO.address}
              </p>
            </div>

            <div className="overflow-hidden rounded-3xl border-4 border-white bg-white shadow-xl shadow-[#173B59]/10">
              <iframe
                title="Sanjeevni Dental Clinic location map"
                src={mapEmbedUrl}
                width="100%"
                height="430"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block w-full"
              />
            </div>

            <div className="mt-7 text-center">
              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full primary-gradient px-8 py-4 text-sm font-bold text-white shadow-lg shadow-[#126EAD]/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
              >
                <Navigation className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                <span>Open in Google Maps</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= SOCIAL MEDIA ================= */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#126EAD]">
              Stay Connected
            </span>

            <h2 className="mt-2 text-3xl font-extrabold text-[#173B59]">
              Connect With Us
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[#536779] sm:text-base">
              Follow Sanjeevni Dental Clinic & Implant Centre and Dr. Rohit
              Tomar for clinic updates and dental health information.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              {CLINIC_INFO.facebookUrl && (
                <a
                  href={CLINIC_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full border border-[#DDF2FC] bg-white px-7 py-3.5 text-sm font-bold text-[#173B59] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#42A5DB] hover:bg-[#F5FAFD] hover:text-[#126EAD]"
                >
                  <FacebookIcon className="h-4 w-4 text-[#126EAD]" />
                  <span>Facebook</span>
                </a>
              )}

              {CLINIC_INFO.instagramUrl && (
                <a
                  href={CLINIC_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full border border-[#DDF2FC] bg-white px-7 py-3.5 text-sm font-bold text-[#173B59] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#42A5DB] hover:bg-[#F5FAFD] hover:text-[#126EAD]"
                >
                  <InstagramIcon className="h-4 w-4 text-[#126EAD]" />
                  <span>Instagram</span>
                </a>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="navy-gradient relative overflow-hidden py-20">
        <div className="pointer-events-none absolute -left-20 top-0 h-72 w-72 rounded-full bg-[#42A5DB]/15 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-[#126EAD]/25 blur-3xl" />

        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              Need Help With Your Dental Care?
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-white/75">
              Contact our clinic to discuss your dental concerns, available
              treatments, and appointment timings.
            </p>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-bold text-[#126EAD] shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#DDF2FC]"
            >
              <MessageCircle className="h-5 w-5" />
              <span>Message Us on WhatsApp</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>
      </section>
    </main>
  );
}