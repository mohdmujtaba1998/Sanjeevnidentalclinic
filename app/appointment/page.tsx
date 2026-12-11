"use client";

import { useEffect, useState, type FormEvent } from "react";
import toast from "react-hot-toast";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  CalendarDays,
  User,
  Phone,
  Stethoscope,
  MessageCircle,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  MapPin,
} from "lucide-react";

import {
  CLINIC_INFO,
  SERVICES,
  getClinicMapsUrl,
} from "@/data/clinicData";
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/MotionPrimitives";

interface DatePreset {
  label: string;
  value: string;
}

function formatLocalDate(date: Date): string {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}

export default function AppointmentPage() {
  const shouldReduceMotion = useReducedMotion();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [treatment, setTreatment] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [minimumDate, setMinimumDate] = useState("");
  const [quickDatePresets, setQuickDatePresets] = useState<DatePreset[]>([]);

  useEffect(() => {
    const today = new Date();
    const minStr = formatLocalDate(today);
    setMinimumDate(minStr);

    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    const inThreeDays = new Date(today);
    inThreeDays.setDate(today.getDate() + 3);

    setQuickDatePresets([
      { label: "Today", value: minStr },
      { label: "Tomorrow", value: formatLocalDate(tomorrow) },
      { label: "In 3 Days", value: formatLocalDate(inThreeDays) },
    ]);

    try {
      const params = new URLSearchParams(window.location.search);
      const queryTreatment = params.get("treatment");
      if (queryTreatment) {
        setTreatment(queryTreatment);
      }
    } catch {
      // Ignore query parsing errors in restricted environments
    }
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName || !trimmedPhone || !treatment) {
      const msg = "Please fill in your name, phone number, and treatment.";
      setError(msg);
      toast.error(msg);
      return;
    }

    if (!/^[0-9+\-\s()]{7,18}$/.test(trimmedPhone)) {
      const msg = "Please enter a valid phone number.";
      setError(msg);
      toast.error(msg);
      return;
    }

    const appointmentMessage = [
      `Hello ${CLINIC_INFO.name},`,
      "",
      "I would like to enquire about an appointment.",
      "",
      `Name: ${trimmedName}`,
      `Phone: ${trimmedPhone}`,
      `Treatment: ${treatment}`,
      preferredDate ? `Preferred Date: ${preferredDate}` : "",
      message.trim() ? `Message: ${message.trim()}` : "",
      "",
      "Please let me know the available appointment options.",
    ]
      .filter(Boolean)
      .join("\n");

    const whatsappUrl = `https://wa.me/${
      CLINIC_INFO.whatsappNumber
    }?text=${encodeURIComponent(appointmentMessage)}`;

    toast.success("Opening WhatsApp with your appointment details...");
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  const mapsUrl = getClinicMapsUrl();

  return (
    <main className="min-h-screen overflow-hidden bg-white text-[#173B59] selection:bg-[#DDF2FC] selection:text-[#126EAD]">
      {/* ================= HERO ================= */}
      <section className="clinical-gradient clinical-dots relative border-b border-[#DDF2FC]/80 py-16 md:py-20">
        <div className="pointer-events-none absolute -left-24 top-8 h-72 w-72 rounded-full bg-[#42A5DB]/15 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-[#126EAD]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#42A5DB]/30 bg-white/90 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#126EAD] shadow-sm backdrop-blur-sm">
              <CalendarDays className="h-4 w-4 text-[#42A5DB]" />
              Appointment Enquiry
            </span>

            <h1 className="mx-auto mt-5 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-[#173B59] sm:text-5xl">
              Request an{" "}
              <span className="bg-gradient-to-r from-[#126EAD] to-[#42A5DB] bg-clip-text text-transparent">
                Appointment
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#536779] sm:text-lg">
              Share your contact details and dental treatment enquiry. Your
              message will be prepared in WhatsApp for{" "}
              <strong className="font-semibold text-[#173B59]">
                {CLINIC_INFO.doctorName}
              </strong>
              &apos;s clinic team.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ================= FORM AND INFORMATION ================= */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.25fr_0.75fr] lg:px-8">
          {/* Appointment Form */}
          <Reveal>
            <div className="rounded-3xl border border-[#DDF2FC] bg-white p-6 shadow-xl shadow-[#173B59]/6 sm:p-10">
              <div className="mb-8 flex flex-wrap items-start justify-between gap-4 border-b border-[#F5FAFD] pb-6">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#126EAD]">
                    <Sparkles className="h-3.5 w-3.5 text-[#42A5DB]" />
                    Quick WhatsApp Enquiry
                  </span>
                  <h2 className="mt-1.5 text-2xl font-extrabold text-[#173B59]">
                    Your Appointment Details
                  </h2>
                  <p className="mt-1.5 text-sm leading-7 text-[#536779]">
                    Complete the fields below to prepare a structured
                    appointment request.
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                {/* Name */}
                <div>
                  <label
                    htmlFor="appointment-name"
                    className="mb-2 block text-sm font-bold text-[#173B59]"
                  >
                    Full Name <span className="text-[#126EAD]">*</span>
                  </label>

                  <div className="group relative">
                    <User className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#126EAD] transition-transform duration-200 group-focus-within:scale-110" />

                    <input
                      id="appointment-name"
                      type="text"
                      value={name}
                      onChange={(event) => {
                        setName(event.target.value);
                        if (error) setError("");
                      }}
                      placeholder="Enter your full name"
                      required
                      maxLength={80}
                      autoComplete="name"
                      className="w-full rounded-xl border border-[#DDF2FC] bg-[#F5FAFD]/70 py-4 pl-12 pr-4 text-sm font-medium text-[#173B59] outline-none transition-all duration-200 placeholder:text-[#8193A1] focus:border-[#42A5DB] focus:bg-white focus:ring-4 focus:ring-[#42A5DB]/15"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label
                    htmlFor="appointment-phone"
                    className="mb-2 block text-sm font-bold text-[#173B59]"
                  >
                    Phone Number <span className="text-[#126EAD]">*</span>
                  </label>

                  <div className="group relative">
                    <Phone className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#126EAD] transition-transform duration-200 group-focus-within:scale-110" />

                    <input
                      id="appointment-phone"
                      type="tel"
                      value={phone}
                      onChange={(event) => {
                        setPhone(event.target.value);
                        if (error) setError("");
                      }}
                      placeholder="e.g., +91 98XXX XXXXX"
                      required
                      maxLength={18}
                      autoComplete="tel"
                      className="w-full rounded-xl border border-[#DDF2FC] bg-[#F5FAFD]/70 py-4 pl-12 pr-4 text-sm font-medium text-[#173B59] outline-none transition-all duration-200 placeholder:text-[#8193A1] focus:border-[#42A5DB] focus:bg-white focus:ring-4 focus:ring-[#42A5DB]/15"
                    />
                  </div>
                </div>

                {/* Treatment */}
                <div>
                  <label
                    htmlFor="appointment-treatment"
                    className="mb-2 block text-sm font-bold text-[#173B59]"
                  >
                    Treatment Required <span className="text-[#126EAD]">*</span>
                  </label>

                  <div className="group relative">
                    <Stethoscope className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#126EAD] transition-transform duration-200 group-focus-within:scale-110" />

                    <select
                      id="appointment-treatment"
                      value={treatment}
                      onChange={(event) => {
                        setTreatment(event.target.value);
                        if (error) setError("");
                      }}
                      required
                      className="w-full appearance-none rounded-xl border border-[#DDF2FC] bg-[#F5FAFD]/70 py-4 pl-12 pr-10 text-sm font-medium text-[#173B59] outline-none transition-all duration-200 focus:border-[#42A5DB] focus:bg-white focus:ring-4 focus:ring-[#42A5DB]/15"
                    >
                      <option value="">Select a dental treatment</option>

                      {SERVICES.map((service) => (
                        <option key={service.id} value={service.title}>
                          {service.title} ({service.category})
                        </option>
                      ))}

                      <option value="General Dental Consultation">
                        General Dental Consultation
                      </option>

                      <option value="Other Dental Concern">
                        Other Dental Concern
                      </option>
                    </select>
                  </div>
                </div>

                {/* Preferred Date + Quick Date Chips */}
                <div>
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <label
                      htmlFor="appointment-date"
                      className="text-sm font-bold text-[#173B59]"
                    >
                      Preferred Date
                    </label>

                    {quickDatePresets.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5">
                        {quickDatePresets.map((preset) => {
                          const isSelected = preferredDate === preset.value;
                          return (
                            <button
                              key={preset.label}
                              type="button"
                              onClick={() => setPreferredDate(preset.value)}
                              className={`rounded-full px-3 py-1 text-xs font-bold transition-all duration-200 ${
                                isSelected
                                  ? "primary-gradient text-white shadow-sm"
                                  : "border border-[#DDF2FC] bg-[#F5FAFD] text-[#126EAD] hover:border-[#42A5DB] hover:bg-[#DDF2FC]/60"
                              }`}
                            >
                              {preset.label}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  <div className="group relative">
                    <CalendarDays className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#126EAD] transition-transform duration-200 group-focus-within:scale-110" />

                    <input
                      id="appointment-date"
                      type="date"
                      value={preferredDate}
                      onChange={(event) => setPreferredDate(event.target.value)}
                      min={minimumDate}
                      className="w-full rounded-xl border border-[#DDF2FC] bg-[#F5FAFD]/70 py-4 pl-12 pr-4 text-sm font-medium text-[#173B59] outline-none transition-all duration-200 focus:border-[#42A5DB] focus:bg-white focus:ring-4 focus:ring-[#42A5DB]/15"
                    />
                  </div>

                  <p className="mt-2 text-xs text-[#536779]">
                    Indicates your preferred date; final slot timing is
                    confirmed by the clinic.
                  </p>
                </div>

                {/* Message */}
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <label
                      htmlFor="appointment-message"
                      className="text-sm font-bold text-[#173B59]"
                    >
                      Additional Message
                    </label>
                    <span className="text-xs font-medium text-[#536779] tabular-nums">
                      {message.length}/500
                    </span>
                  </div>

                  <textarea
                    id="appointment-message"
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    placeholder="Share any symptoms, tooth sensitivity, or questions for Dr. Rohit Tomar..."
                    rows={4}
                    maxLength={500}
                    className="w-full resize-y rounded-xl border border-[#DDF2FC] bg-[#F5FAFD]/70 p-4 text-sm font-medium text-[#173B59] outline-none transition-all duration-200 placeholder:text-[#8193A1] focus:border-[#42A5DB] focus:bg-white focus:ring-4 focus:ring-[#42A5DB]/15"
                  />
                </div>

                {/* Animated Error Alert */}
                <AnimatePresence initial={false}>
                  {error && (
                    <motion.p
                      key="form-error"
                      role="alert"
                      initial={
                        shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-700"
                    >
                      {error}
                    </motion.p>
                  )}
                </AnimatePresence>

                {/* Submit */}
                <button
                  type="submit"
                  className="group flex w-full items-center justify-center gap-3 rounded-full primary-gradient px-7 py-4 text-sm font-bold text-white shadow-lg shadow-[#126EAD]/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#126EAD]/25 active:translate-y-0"
                >
                  <MessageCircle className="h-5 w-5" />
                  <span>Continue to WhatsApp</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>

                <p className="text-center text-xs leading-6 text-[#536779]">
                  WhatsApp opens with your pre-filled details. Your appointment
                  is confirmed once our clinic team replies.
                </p>
              </form>
            </div>
          </Reveal>

          {/* Side Information */}
          <Reveal delay={0.08}>
            <StaggerGroup className="space-y-6">
              <StaggerItem>
                <div className="navy-gradient relative overflow-hidden rounded-3xl p-8 text-white shadow-xl shadow-[#173B59]/12">
                  <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#42A5DB]/15 blur-2xl" />

                  <div className="relative">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-[#42A5DB] backdrop-blur-sm">
                      <CalendarDays className="h-6 w-6" />
                    </div>

                    <h2 className="mt-5 text-2xl font-extrabold text-white">
                      Appointment Enquiries
                    </h2>

                    <p className="mt-3 text-sm leading-7 text-white/75">
                      Prefer speaking directly? Call the clinic to discuss your
                      dental concern, available treatments, and visiting hours.
                    </p>

                    <div className="mt-6 flex flex-wrap gap-3">
                      <a
                        href={CLINIC_INFO.phoneHref}
                        className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#126EAD] shadow-sm transition hover:-translate-y-0.5 hover:bg-[#DDF2FC]"
                      >
                        <Phone className="h-4 w-4" />
                        <span>Call {CLINIC_INFO.phoneDisplay}</span>
                      </a>

                      <a
                        href={mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/15"
                      >
                        <MapPin className="h-4 w-4 text-[#42A5DB]" />
                        <span>Directions</span>
                      </a>
                    </div>
                  </div>
                </div>
              </StaggerItem>

              <StaggerItem>
                <div className="rounded-3xl border border-[#DDF2FC] bg-[#F5FAFD] p-7 shadow-sm">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#DDF2FC] text-[#126EAD]">
                    <ShieldCheck className="h-6 w-6" />
                  </div>

                  <h3 className="mt-4 text-xl font-extrabold text-[#173B59]">
                    Patient-Focused Care
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#536779]">
                    Every visit begins with listening to your concerns,
                    performing a careful clinical evaluation, and walking you
                    through suitable treatment options clearly.
                  </p>
                </div>
              </StaggerItem>

              <StaggerItem>
                <div className="rounded-3xl border border-[#DDF2FC] bg-white p-7 shadow-sm">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#DDF2FC] text-[#126EAD]">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>

                  <h3 className="mt-4 text-xl font-extrabold text-[#173B59]">
                    What Happens Next?
                  </h3>

                  <ol className="mt-5 space-y-4 text-sm leading-6 text-[#536779]">
                    <li className="flex items-start gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#DDF2FC] text-xs font-extrabold text-[#126EAD]">
                        1
                      </span>
                      <span>Fill in your contact details and treatment need.</span>
                    </li>

                    <li className="flex items-start gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#DDF2FC] text-xs font-extrabold text-[#126EAD]">
                        2
                      </span>
                      <span>
                        Click <strong>Continue to WhatsApp</strong> to review and
                        send your message.
                      </span>
                    </li>

                    <li className="flex items-start gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#DDF2FC] text-xs font-extrabold text-[#126EAD]">
                        3
                      </span>
                      <span>
                        Our clinic team responds with available appointment
                        timings.
                      </span>
                    </li>
                  </ol>
                </div>
              </StaggerItem>
            </StaggerGroup>
          </Reveal>
        </div>
      </section>
    </main>
  );
}