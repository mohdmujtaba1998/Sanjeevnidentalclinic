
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
} from "lucide-react";

import { CLINIC_INFO } from "@/data/clinicData";
import { SafeImage } from "@/components/SafeImage";
import { Reveal } from "@/components/MotionPrimitives";

const EDUCATION = [
  {
    degree: "Bachelor of Dental Surgery (BDS)",
    institution: "Dr. Bhimrao Ambedkar University, Agra",
    year: "2011",
  },
  {
    degree: "Master of Public Health (MPH)",
    institution:
      "Academy of Scientific & Innovative Research (AcSIR)",
    year: "2024",
  },
];

const PROFESSIONAL_HIGHLIGHTS = [
  {
    icon: Stethoscope,
    title: "Implantology",
    description:
      "Professional focus on dental implantology and related treatment options.",
  },
  {
    icon: BookOpen,
    title: "Research & Learning",
    description:
      "Academic background in dentistry and public health.",
  },
  {
    icon: Award,
    title: "Patient Care",
    description:
      "Committed to patient-focused dental care and treatment guidance.",
  },
];

export default function DoctorPage() {
  const whatsappUrl = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
    "Hello, I would like to book a consultation with Dr. Rohit Tomar."
  )}`;

  return (
    <main className="overflow-hidden bg-white">
      {/* Hero and Doctor Profile */}
      <section className="clinical-gradient py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <span className="inline-flex rounded-full border border-[#126EAD]/20 bg-white px-4 py-2 text-sm font-bold uppercase tracking-[0.18em] text-[#126EAD]">
              Meet Your Doctor
            </span>

            <h1 className="mt-6 text-4xl font-extrabold leading-tight text-[#173B59] sm:text-5xl lg:text-6xl">
              Dr. Rohit Tomar
            </h1>

            <p className="mt-4 text-lg font-bold text-[#126EAD]">
              BDS | Implantologist | MPH
            </p>

            <p className="mt-6 max-w-xl leading-8 text-[#536779]">
              Associated with Sanjeevni Dental Clinic & Implant Centre,
              Dr. Rohit Tomar brings an educational background in dental
              surgery and public health, with a professional focus on
              implantology.
            </p>

            <p className="mt-4 max-w-xl leading-8 text-[#536779]">
              His approach emphasizes patient-focused care, treatment
              guidance and supporting informed decisions about oral health.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full primary-gradient px-7 py-4 font-bold text-white shadow-lg shadow-[#126EAD]/20 transition hover:-translate-y-1"
              >
                <CalendarDays className="h-5 w-5" />
                Book Consultation
              </a>

              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-[#126EAD]/30 bg-white px-7 py-4 font-bold text-[#173B59] transition hover:text-[#126EAD]"
              >
                <Phone className="h-5 w-5" />
                Call Clinic
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-6 border-t border-[#126EAD]/15 pt-6">
              <div>
                <p className="text-2xl font-extrabold text-[#173B59]">
                  BDS
                </p>
                <p className="mt-1 text-sm text-[#536779]">
                  Dental Surgery
                </p>
              </div>

              <div>
                <p className="text-2xl font-extrabold text-[#173B59]">
                  MPH
                </p>
                <p className="mt-1 text-sm text-[#536779]">
                  Public Health
                </p>
              </div>

              <div>
                <p className="text-2xl font-extrabold text-[#173B59]">
                  Implantology
                </p>
                <p className="mt-1 text-sm text-[#536779]">
                  Professional Focus
                </p>
              </div>
            </div>
          </Reveal>

          {/* Actual Doctor Photograph */}
          <Reveal>
            <div className="relative mx-auto w-full max-w-lg">
              <div className="absolute -inset-5 rounded-[2.5rem] bg-[#42A5DB]/15 blur-2xl" />

              <div className="relative overflow-hidden rounded-[2rem] border-[8px] border-white bg-[#DDF2FC] shadow-2xl">
                <SafeImage
                  src="/images/dr-rohit-tomar.webp"
                  alt="Dr. Rohit Tomar, BDS, Implantologist and MPH"
                  className="h-[440px] w-full object-cover object-top sm:h-[560px]"
                />
              </div>

              <div className="absolute -bottom-6 left-5 right-5 rounded-2xl border border-[#DDF2FC] bg-white p-5 shadow-xl sm:left-8 sm:right-8">
                <p className="text-lg font-extrabold text-[#173B59]">
                  Dr. Rohit Tomar
                </p>

                <p className="mt-1 text-sm font-medium text-[#126EAD]">
                  BDS | Implantologist | MPH
                </p>

                <p className="mt-2 text-xs text-[#536779]">
                  Sanjeevni Dental Clinic & Implant Centre
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Professional Introduction */}
      <section className="py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center">
              <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#126EAD]">
                Professional Profile
              </span>

              <h2 className="mt-4 text-3xl font-extrabold text-[#173B59] sm:text-4xl">
                Dentistry & Public Health
              </h2>
            </div>

            <div className="mt-8 space-y-5 text-base leading-8 text-[#536779]">
              <p>
                Dr. Rohit Tomar holds a Bachelor of Dental Surgery (BDS)
                from Dr. Bhimrao Ambedkar University, Agra, and a Master
                of Public Health (MPH) from the Academy of Scientific &
                Innovative Research (AcSIR).
              </p>

              <p>
                His professional interests include dental implantology,
                dental treatment and patient care. At Sanjeevni Dental
                Clinic & Implant Centre, patients can enquire about
                available treatments and discuss their dental concerns.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Education */}
      <section className="bg-[#F5FAFD] py-20">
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

          <div className="space-y-6">
            {EDUCATION.map((item) => (
              <Reveal key={item.degree}>
                <div className="flex flex-col gap-5 rounded-2xl border border-[#DDF2FC] bg-white p-6 shadow-sm sm:flex-row sm:items-center">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#DDF2FC] text-[#126EAD]">
                    <GraduationCap className="h-7 w-7" />
                  </div>

                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-[#173B59]">
                      {item.degree}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-[#536779]">
                      {item.institution}
                    </p>
                  </div>

                  <span className="w-fit rounded-full bg-[#F5FAFD] px-4 py-2 text-sm font-bold text-[#126EAD]">
                    {item.year}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Professional Highlights */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#126EAD]">
                Areas of Focus
              </span>

              <h2 className="mt-3 text-3xl font-extrabold text-[#173B59] sm:text-4xl">
                Professional Interests
              </h2>
            </div>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-3">
            {PROFESSIONAL_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;

              return (
                <Reveal key={item.title}>
                  <div className="h-full rounded-2xl border border-[#DDF2FC] p-7 transition hover:-translate-y-1 hover:shadow-lg">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DDF2FC] text-[#126EAD]">
                      <Icon className="h-7 w-7" />
                    </div>

                    <h3 className="mt-5 text-xl font-bold text-[#173B59]">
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

      {/* Clinic Association */}
      <section className="clinical-gradient py-16">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <MapPin className="mx-auto h-9 w-9 text-[#126EAD]" />

            <h2 className="mt-5 text-3xl font-extrabold text-[#173B59]">
              Sanjeevni Dental Clinic & Implant Centre
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-[#536779]">
              Visit the clinic in Vikasnagar, Uttarakhand, to enquire
              about dental treatments and appointments.
            </p>

            <Link
              href="/contact"
              className="mt-7 inline-flex items-center gap-2 rounded-full primary-gradient px-7 py-4 font-bold text-white transition hover:-translate-y-1"
            >
              Contact the Clinic
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
