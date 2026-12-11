
"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  CalendarDays,
  User,
  Phone,
  Stethoscope,
  MessageCircle,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

import { CLINIC_INFO, SERVICES } from "@/data/clinicData";
import { Reveal } from "@/components/MotionPrimitives";

export default function AppointmentPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [treatment, setTreatment] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [minimumDate, setMinimumDate] = useState("");

  useEffect(() => {
    const today = new Date();

    const localToday = [
      today.getFullYear(),
      String(today.getMonth() + 1).padStart(2, "0"),
      String(today.getDate()).padStart(2, "0"),
    ].join("-");

    setMinimumDate(localToday);
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName || !trimmedPhone || !treatment) {
      setError("Please fill in your name, phone number and treatment.");
      return;
    }

    if (!/^[0-9+\-\s()]{7,18}$/.test(trimmedPhone)) {
      setError("Please enter a valid phone number.");
      return;
    }

    const appointmentMessage = [
      "Hello Sanjeevni Dental Clinic & Implant Centre,",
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

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <main className="min-h-screen overflow-hidden bg-white">
      {/* Hero */}
      <section className="clinical-gradient">
        <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#126EAD]/20 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#126EAD]">
              <CalendarDays className="h-4 w-4" />
              Appointment Enquiry
            </span>

            <h1 className="mt-6 text-4xl font-extrabold text-[#173B59] sm:text-5xl">
              Request an Appointment
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#536779] sm:text-lg">
              Share your details and treatment enquiry. Your information
              will be prepared in a WhatsApp message for the clinic.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Form and Information */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.3fr_0.7fr] lg:px-8">
          {/* Appointment Form */}
          <Reveal>
            <div className="rounded-3xl border border-[#DDF2FC] bg-white p-6 shadow-xl shadow-[#173B59]/5 sm:p-9">
              <div className="mb-8">
                <h2 className="text-2xl font-extrabold text-[#173B59]">
                  Your Appointment Details
                </h2>

                <p className="mt-2 text-sm leading-7 text-[#536779]">
                  Fill in the information below to prepare your appointment
                  enquiry.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label
                    htmlFor="appointment-name"
                    className="mb-2 block text-sm font-bold text-[#173B59]"
                  >
                    Full Name *
                  </label>

                  <div className="relative">
                    <User className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#126EAD]" />

                    <input
                      id="appointment-name"
                      type="text"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder="Enter your full name"
                      required
                      maxLength={80}
                      autoComplete="name"
                      className="w-full rounded-xl border border-[#DDF2FC] bg-[#F8FCFE] py-4 pl-12 pr-4 text-sm text-[#173B59] outline-none transition placeholder:text-[#9AAAB6] focus:border-[#126EAD] focus:ring-2 focus:ring-[#126EAD]/10"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label
                    htmlFor="appointment-phone"
                    className="mb-2 block text-sm font-bold text-[#173B59]"
                  >
                    Phone Number *
                  </label>

                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#126EAD]" />

                    <input
                      id="appointment-phone"
                      type="tel"
                      value={phone}
                      onChange={(event) => setPhone(event.target.value)}
                      placeholder="Enter your phone number"
                      required
                      maxLength={18}
                      autoComplete="tel"
                      className="w-full rounded-xl border border-[#DDF2FC] bg-[#F8FCFE] py-4 pl-12 pr-4 text-sm text-[#173B59] outline-none transition placeholder:text-[#9AAAB6] focus:border-[#126EAD] focus:ring-2 focus:ring-[#126EAD]/10"
                    />
                  </div>
                </div>

                {/* Treatment */}
                <div>
                  <label
                    htmlFor="appointment-treatment"
                    className="mb-2 block text-sm font-bold text-[#173B59]"
                  >
                    Treatment Required *
                  </label>

                  <div className="relative">
                    <Stethoscope className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#126EAD]" />

                    <select
                      id="appointment-treatment"
                      value={treatment}
                      onChange={(event) => setTreatment(event.target.value)}
                      required
                      className="w-full appearance-none rounded-xl border border-[#DDF2FC] bg-[#F8FCFE] py-4 pl-12 pr-4 text-sm text-[#173B59] outline-none transition focus:border-[#126EAD] focus:ring-2 focus:ring-[#126EAD]/10"
                    >
                      <option value="">Select a treatment</option>

                      {SERVICES.map((service) => (
                        <option key={service.id} value={service.title}>
                          {service.title}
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

                {/* Preferred Date */}
                <div>
                  <label
                    htmlFor="appointment-date"
                    className="mb-2 block text-sm font-bold text-[#173B59]"
                  >
                    Preferred Date
                  </label>

                  <div className="relative">
                    <CalendarDays className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#126EAD]" />

                    <input
                      id="appointment-date"
                      type="date"
                      value={preferredDate}
                      onChange={(event) =>
                        setPreferredDate(event.target.value)
                      }
                      min={minimumDate}
                      className="w-full rounded-xl border border-[#DDF2FC] bg-[#F8FCFE] py-4 pl-12 pr-4 text-sm text-[#173B59] outline-none transition focus:border-[#126EAD] focus:ring-2 focus:ring-[#126EAD]/10"
                    />
                  </div>

                  <p className="mt-2 text-xs text-[#8193A1]">
                    This is your preferred date, not a confirmed booking.
                  </p>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="appointment-message"
                    className="mb-2 block text-sm font-bold text-[#173B59]"
                  >
                    Additional Message
                  </label>

                  <textarea
                    id="appointment-message"
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    placeholder="Tell us briefly about your dental concern..."
                    rows={4}
                    maxLength={500}
                    className="w-full resize-y rounded-xl border border-[#DDF2FC] bg-[#F8FCFE] p-4 text-sm text-[#173B59] outline-none transition placeholder:text-[#9AAAB6] focus:border-[#126EAD] focus:ring-2 focus:ring-[#126EAD]/10"
                  />
                </div>

                {/* Error */}
                {error && (
                  <p
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700"
                  >
                    {error}
                  </p>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-3 rounded-full primary-gradient px-7 py-4 font-bold text-white shadow-lg shadow-[#126EAD]/20 transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <MessageCircle className="h-5 w-5" />
                  Continue to WhatsApp
                  <ArrowRight className="h-4 w-4" />
                </button>

                <p className="text-center text-xs leading-6 text-[#8193A1]">
                  Your WhatsApp application will open with the details you
                  entered. The clinic must confirm the appointment separately.
                </p>
              </form>
            </div>
          </Reveal>

          {/* Side Information */}
          <Reveal>
            <div className="space-y-6">
              <div className="rounded-3xl bg-[#173B59] p-8 text-white">
                <CalendarDays className="h-10 w-10 text-[#42A5DB]" />

                <h2 className="mt-6 text-2xl font-extrabold">
                  Appointment Enquiries
                </h2>

                <p className="mt-4 text-sm leading-7 text-white/75">
                  Contact our clinic to discuss your dental concern,
                  available treatments and appointment timings.
                </p>

                <a
                  href={`tel:${CLINIC_INFO.phoneHref.replace("tel:", "")}`}
                  className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-[#126EAD] transition hover:bg-[#DDF2FC]"
                >
                  <Phone className="h-4 w-4" />
                  Call Clinic
                </a>
              </div>

              <div className="rounded-3xl border border-[#DDF2FC] bg-[#F5FAFD] p-7">
                <ShieldCheck className="h-9 w-9 text-[#126EAD]" />

                <h3 className="mt-4 text-xl font-bold text-[#173B59]">
                  Patient-Focused Care
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#536779]">
                  Our clinic focuses on understanding your dental concerns
                  and discussing suitable treatment options.
                </p>
              </div>

              <div className="rounded-3xl border border-[#DDF2FC] bg-white p-7">
                <CheckCircle2 className="h-9 w-9 text-[#126EAD]" />

                <h3 className="mt-4 text-xl font-bold text-[#173B59]">
                  What Happens Next?
                </h3>

                <ol className="mt-5 space-y-4 text-sm text-[#536779]">
                  <li className="flex gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#DDF2FC] font-bold text-[#126EAD]">
                      1
                    </span>
                    Fill in your appointment details.
                  </li>

                  <li className="flex gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#DDF2FC] font-bold text-[#126EAD]">
                      2
                    </span>
                    Continue to WhatsApp.
                  </li>

                  <li className="flex gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#DDF2FC] font-bold text-[#126EAD]">
                      3
                    </span>
                    Send the message and wait for clinic confirmation.
                  </li>
                </ol>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
