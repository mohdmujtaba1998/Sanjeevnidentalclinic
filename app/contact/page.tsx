
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Globe as Facebook,
  Camera as Instagram,
  ArrowRight,
  Navigation,
  CalendarDays,
  CheckCircle2,
} from "lucide-react";

import { CLINIC_INFO } from "@/data/clinicData";
import { Reveal } from "@/components/MotionPrimitives";

const clinicHours = [
  { day: "Sunday", time: "10:00 AM – 8:00 PM" },
  { day: "Monday", time: "10:00 AM – 8:00 PM" },
  { day: "Tuesday", time: "10:00 AM – 8:00 PM" },
  { day: "Wednesday", time: "10:00 AM – 8:00 PM" },
  { day: "Thursday", time: "10:00 AM – 8:00 PM" },
  { day: "Friday", time: "10:00 AM – 8:00 PM" },
  { day: "Saturday", time: "Please confirm" },
];

export default function ContactPage() {
  const whatsappUrl = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
    "Hello, I would like to enquire about an appointment at Sanjeevni Dental Clinic & Implant Centre."
  )}`;

  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    CLINIC_INFO.address
  )}`;

  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    CLINIC_INFO.address
  )}&output=embed`;

  return (
    <main className="min-h-screen overflow-hidden bg-white">
      {/* Hero */}
      <section className="clinical-gradient">
        <div className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 lg:px-8">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#126EAD]/20 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#126EAD]">
              <MessageCircle className="h-4 w-4" />
              Get in Touch
            </span>

            <h1 className="mt-6 text-4xl font-extrabold text-[#173B59] sm:text-5xl">
              Contact Sanjeevni Dental Clinic
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#536779] sm:text-lg">
              Have a dental concern or want to enquire about an appointment?
              Contact our clinic using the details below.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full primary-gradient px-7 py-4 font-bold text-white shadow-lg transition hover:-translate-y-1"
              >
                <MessageCircle className="h-5 w-5" />
                WhatsApp Us
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#126EAD]/30 bg-white px-7 py-4 font-bold text-[#173B59] transition hover:border-[#126EAD]"
              >
                <Phone className="h-5 w-5" />
                Call Clinic
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-12 text-center">
              <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#126EAD]">
                Clinic Information
              </span>

              <h2 className="mt-3 text-3xl font-extrabold text-[#173B59] sm:text-4xl">
                We're Here to Help
              </h2>
            </div>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* Address */}
            <Reveal>
              <div className="h-full rounded-3xl border border-[#DDF2FC] bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DDF2FC] text-[#126EAD]">
                  <MapPin className="h-7 w-7" />
                </div>

                <h3 className="mt-6 text-xl font-bold text-[#173B59]">
                  Visit Our Clinic
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#536779]">
                  {CLINIC_INFO.address}
                </p>

                <a
                  href={mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 font-bold text-[#126EAD] hover:gap-3"
                >
                  Get Directions
                  <Navigation className="h-4 w-4" />
                </a>
              </div>
            </Reveal>

            {/* Phone */}
            <Reveal>
              <div className="h-full rounded-3xl border border-[#DDF2FC] bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DDF2FC] text-[#126EAD]">
                  <Phone className="h-7 w-7" />
                </div>

                <h3 className="mt-6 text-xl font-bold text-[#173B59]">
                  Call Us
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#536779]">
                  Contact the clinic for treatment and appointment enquiries.
                </p>

                <a
                  href={CLINIC_INFO.phoneHref}
                  className="mt-5 inline-flex font-bold text-[#126EAD]"
                >
                  {CLINIC_INFO.phoneDisplay}
                </a>
              </div>
            </Reveal>

            {/* WhatsApp */}
            <Reveal>
              <div className="h-full rounded-3xl border border-[#DDF2FC] bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DDF2FC] text-[#126EAD]">
                  <MessageCircle className="h-7 w-7" />
                </div>

                <h3 className="mt-6 text-xl font-bold text-[#173B59]">
                  WhatsApp Enquiries
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#536779]">
                  Send a message to enquire about appointments and dental
                  treatments.
                </p>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex font-bold text-[#126EAD]"
                >
                  {CLINIC_INFO.whatsappDisplay}
                </a>
              </div>
            </Reveal>

            {/* Email */}
            <Reveal>
              <div className="h-full rounded-3xl border border-[#DDF2FC] bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DDF2FC] text-[#126EAD]">
                  <Mail className="h-7 w-7" />
                </div>

                <h3 className="mt-6 text-xl font-bold text-[#173B59]">
                  Email Us
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#536779]">
                  For general enquiries, you can also reach us by email.
                </p>

                <a
                  href={`mailto:${CLINIC_INFO.email}`}
                  className="mt-5 inline-flex break-all font-bold text-[#126EAD]"
                >
                  {CLINIC_INFO.email}
                </a>
              </div>
            </Reveal>

            {/* Doctor */}
            <Reveal>
              <div className="h-full rounded-3xl border border-[#DDF2FC] bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DDF2FC] text-[#126EAD]">
                  <CalendarDays className="h-7 w-7" />
                </div>

                <h3 className="mt-6 text-xl font-bold text-[#173B59]">
                  Consult Our Doctor
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#536779]">
                  Get to know Dr. Rohit Tomar and his professional background.
                </p>

                <Link
                  href="/doctor"
                  className="mt-5 inline-flex items-center gap-2 font-bold text-[#126EAD]"
                >
                  View Doctor Profile
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>

            {/* Clinic Opening Hours */}
            <Reveal>
              <div className="h-full rounded-3xl border border-[#DDF2FC] bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DDF2FC] text-[#126EAD]">
                  <Clock className="h-7 w-7" />
                </div>

                <h3 className="mt-6 text-xl font-bold text-[#173B59]">
                  Clinic Opening Hours
                </h3>

                <p className="mt-2 text-sm text-[#536779]">
                  Weekly consultation timings
                </p>

                <div className="mt-5 divide-y divide-[#E8F1F6]">
                  {clinicHours.map((item) => (
                    <div
                      key={item.day}
                      className="flex items-center justify-between gap-3 py-3 text-sm"
                    >
                      <span className="font-semibold text-[#173B59]">
                        {item.day}
                      </span>

                      <span
                        className={
                          item.day === "Saturday"
                            ? "text-right text-xs font-medium text-[#9A6B20]"
                            : "text-right font-semibold text-[#126EAD]"
                        }
                      >
                        {item.time}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex items-start gap-2 rounded-xl bg-[#F5FAFD] p-3 text-xs leading-5 text-[#536779]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#126EAD]" />
                  Please call the clinic to confirm Saturday timings and
                  appointment availability.
                </div>

                <a
                  href={CLINIC_INFO.phoneHref}
                  className="mt-5 inline-flex items-center gap-2 font-bold text-[#126EAD]"
                >
                  <Phone className="h-4 w-4" />
                  Call to Confirm
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="bg-[#F5FAFD] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-10 text-center">
              <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#126EAD]">
                Find Us
              </span>

              <h2 className="mt-3 text-3xl font-extrabold text-[#173B59] sm:text-4xl">
                Visit Our Location
              </h2>

              <p className="mt-4 text-[#536779]">
                Sanjeevni Dental Clinic & Implant Centre, Vikasnagar,
                Uttarakhand.
              </p>
            </div>

            <div className="overflow-hidden rounded-3xl border-4 border-white bg-white shadow-xl">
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

            <div className="mt-6 text-center">
              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full primary-gradient px-7 py-4 font-bold text-white transition hover:-translate-y-1"
              >
                <Navigation className="h-5 w-5" />
                Open in Google Maps
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Social Media */}
      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="text-3xl font-extrabold text-[#173B59]">
              Connect With Us
            </h2>

            <p className="mt-4 leading-7 text-[#536779]">
              Follow Sanjeevni Dental Clinic and Dr. Rohit Tomar on social
              media for updates and information.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a
                href={CLINIC_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#DDF2FC] px-6 py-3 font-bold text-[#173B59] transition hover:bg-[#F5FAFD]"
              >
                <Facebook className="h-5 w-5 text-[#126EAD]" />
                Facebook
              </a>

              <a
                href={CLINIC_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#DDF2FC] px-6 py-3 font-bold text-[#173B59] transition hover:bg-[#F5FAFD]"
              >
                <Instagram className="h-5 w-5 text-[#126EAD]" />
                Instagram
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-[#173B59] py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              Need Help With Your Dental Care?
            </h2>

            <p className="mt-4 leading-7 text-white/70">
              Contact our clinic to discuss your concerns and appointment
              enquiries.
            </p>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 font-bold text-[#126EAD] transition hover:bg-[#DDF2FC]"
            >
              <MessageCircle className="h-5 w-5" />
              Message Us on WhatsApp
              <ArrowRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
