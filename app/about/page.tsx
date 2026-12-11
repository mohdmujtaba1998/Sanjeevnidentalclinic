
import Link from "next/link";
import {
  ArrowRight,
  HeartHandshake,
  ShieldCheck,
  Stethoscope,
  Award,
  MapPin,
  GraduationCap,
  CalendarDays,
} from "lucide-react";
import { CLINIC_INFO } from "@/data/clinicData";
import { SafeImage } from "@/components/SafeImage";
import { Reveal } from "@/components/MotionPrimitives";

const CARE_VALUES = [
  {
    icon: HeartHandshake,
    title: "Patient-Focused Care",
    description:
      "We aim to understand each patient's dental concerns and provide appropriate treatment guidance.",
  },
  {
    icon: Stethoscope,
    title: "Dental Expertise",
    description:
      "Dental implantology and a range of dental treatments are part of the clinic's services.",
  },
  {
    icon: ShieldCheck,
    title: "Care & Hygiene",
    description:
      "We value cleanliness, patient comfort and a careful approach to dental treatment.",
  },
  {
    icon: Award,
    title: "Commitment to Excellence",
    description:
      "Our goal is to support better oral health and help patients make informed treatment decisions.",
  },
];

export default function AboutPage() {
  const whatsappUrl = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
    "Hello, I would like to enquire about Sanjeevni Dental Clinic & Implant Centre."
  )}`;

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    CLINIC_INFO.address
  )}`;

  return (
    <div className="bg-white">
      {/* Page Hero */}
      <section className="clinical-gradient py-20">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#126EAD]">
              About Our Clinic
            </span>

            <h1 className="mx-auto mt-4 max-w-4xl text-4xl font-extrabold leading-tight text-[#173B59] sm:text-5xl">
              Welcome to Sanjeevni Dental Clinic & Implant Centre
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#536779] sm:text-lg">
              Patient-focused dental care, treatment guidance and a
              commitment to healthy smiles in Vikasnagar, Uttarakhand.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Clinic Introduction */}
      <section className="py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <div className="overflow-hidden rounded-3xl shadow-xl">
              <SafeImage
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=85"
                alt="Modern dental clinic interior"
                className="h-[320px] w-full sm:h-[460px]"
              />
            </div>
          </Reveal>

          <Reveal>
            <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#126EAD]">
              Who We Are
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#173B59] sm:text-4xl">
              Your Dental Health Matters to Us
            </h2>

            <p className="mt-6 leading-8 text-[#536779]">
              Sanjeevni Dental Clinic & Implant Centre provides dental
              treatment and oral healthcare services in Vikasnagar,
              Uttarakhand.
            </p>

            <p className="mt-4 leading-8 text-[#536779]">
              The clinic is associated with Dr. Rohit Tomar, BDS,
              Implantologist and Master of Public Health (MPH). Our approach
              focuses on understanding patient needs, explaining treatment
              options and supporting informed decisions about oral health.
            </p>

            <p className="mt-4 leading-8 text-[#536779]">
              Whether you are enquiring about dental implants, root canal
              treatment, crowns or other dental services, our team welcomes
              your questions.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-full primary-gradient px-6 py-3 font-bold text-white transition hover:-translate-y-1"
              >
                Explore Treatments
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/doctor"
                className="inline-flex items-center gap-2 rounded-full border border-[#126EAD]/30 px-6 py-3 font-bold text-[#126EAD] transition hover:bg-[#F5FAFD]"
              >
                Meet the Doctor
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Our Values */}
      <section className="bg-[#F5FAFD] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#126EAD]">
                Our Approach
              </span>

              <h2 className="mt-3 text-3xl font-extrabold text-[#173B59] sm:text-4xl">
                What Matters in Our Care
              </h2>

              <p className="mt-4 leading-7 text-[#536779]">
                Our approach is guided by patient needs, responsible
                treatment guidance and attention to oral health.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CARE_VALUES.map((value) => {
              const Icon = value.icon;

              return (
                <Reveal key={value.title}>
                  <div className="h-full rounded-2xl border border-[#DDF2FC] bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DDF2FC] text-[#126EAD]">
                      <Icon className="h-7 w-7" />
                    </div>

                    <h3 className="mt-5 text-lg font-bold text-[#173B59]">
                      {value.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-[#536779]">
                      {value.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Doctor Introduction */}
      <section className="py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <div className="overflow-hidden rounded-3xl">
              <SafeImage
                src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=1100&q=85"
                alt="Dental healthcare professional"
                className="h-[320px] w-full sm:h-[440px]"
              />
            </div>
          </Reveal>

          <Reveal>
            <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#126EAD]">
              Meet Your Doctor
            </span>

            <h2 className="mt-4 text-3xl font-extrabold text-[#173B59] sm:text-4xl">
              Dr. Rohit Tomar
            </h2>

            <p className="mt-3 font-semibold text-[#126EAD]">
              BDS | Implantologist | MPH
            </p>

            <p className="mt-6 leading-8 text-[#536779]">
              Dr. Rohit Tomar is associated with Sanjeevni Dental Clinic
              & Implant Centre. His educational background includes
              Bachelor of Dental Surgery and a Master of Public Health.
            </p>

            <div className="mt-7 space-y-5">
              <div className="flex items-start gap-4">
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

              <div className="flex items-start gap-4">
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
              className="mt-8 inline-flex items-center gap-2 font-bold text-[#126EAD] transition hover:gap-3"
            >
              View Doctor Profile
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Location */}
      <section className="bg-[#F5FAFD] py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#126EAD]">
              Find Our Clinic
            </span>

            <h2 className="mt-4 text-3xl font-extrabold text-[#173B59] sm:text-4xl">
              Visit Sanjeevni Dental Clinic
            </h2>

            <p className="mt-5 leading-8 text-[#536779]">
              We welcome enquiries about appointments, dental treatments
              and directions to our clinic.
            </p>

            <div className="mt-7 flex items-start gap-4 rounded-2xl border border-[#DDF2FC] bg-white p-5">
              <MapPin className="mt-1 h-6 w-6 shrink-0 text-[#126EAD]" />

              <div>
                <h3 className="font-bold text-[#173B59]">
                  Clinic Address
                </h3>

                <p className="mt-2 text-sm leading-7 text-[#536779]">
                  {CLINIC_INFO.address}
                </p>
              </div>
            </div>

            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full primary-gradient px-6 py-3 font-bold text-white transition hover:-translate-y-1"
            >
              Get Directions
              <MapPin className="h-4 w-4" />
            </a>
          </Reveal>

          <Reveal>
            <div className="overflow-hidden rounded-3xl border border-[#DDF2FC] bg-white p-3 shadow-lg">
              <iframe
                title="Sanjeevni Dental Clinic location"
                src={`https://www.google.com/maps?q=${encodeURIComponent(
                  CLINIC_INFO.address
                )}&output=embed`}
                width="100%"
                height="380"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Appointment CTA */}
      <section className="bg-[#173B59] py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <CalendarDays className="mx-auto h-10 w-10 text-[#42A5DB]" />

            <h2 className="mt-5 text-3xl font-extrabold text-white sm:text-4xl">
              Have Questions About Your Dental Health?
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-white/70">
              Contact Sanjeevni Dental Clinic & Implant Centre to enquire
              about available treatments and appointments.
            </p>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 font-bold text-[#126EAD] transition hover:bg-[#DDF2FC]"
            >
              Enquire on WhatsApp
              <ArrowRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
