
import Link from "next/link";
import {
  ArrowRight,
  GraduationCap,
  BookOpen,
  Award,
  Stethoscope,
  CalendarDays,
  Phone,
  Microscope,
  Globe,
  MapPin,
  CheckCircle2,
} from "lucide-react";
import { CLINIC_INFO } from "@/data/clinicData";
import { SafeImage } from "@/components/SafeImage";
import { Reveal } from "@/components/MotionPrimitives";

const HIGHLIGHTS = [
  {
    number: "15+",
    title: "Years of Experience",
    description: "In advanced dentistry and implantology",
    icon: Award,
  },
  {
    number: "1,800+",
    title: "Dental Implants",
    description: "Implants placed, as stated in the clinic profile",
    icon: Stethoscope,
  },
];

const EDUCATION = [
  {
    title: "Bachelor of Dental Surgery (BDS)",
    institution: "Dr. Bhimrao Ambedkar University, Agra",
    year: "2011",
  },
  {
    title: "Master of Public Health (MPH)",
    institution: "Academy of Scientific & Innovative Research (AcSIR)",
    year: "2024",
  },
];

const PROFESSIONAL_WORK = [
  {
    icon: BookOpen,
    title: "International Journals",
    description:
      "The supplied professional profile states that research has been published in international journals.",
  },
  {
    icon: Globe,
    title: "International Research Papers",
    description:
      "The supplied profile highlights research papers presented and published at international platforms.",
  },
  {
    icon: Microscope,
    title: "Dental Implantology",
    description:
      "A professional focus on dental implants and advanced dentistry.",
  },
];

export default function DoctorPage() {
  const whatsappUrl = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
    "Hello, I would like to book an appointment with Dr. Rohit Tomar at Sanjeevni Dental Clinic."
  )}`;

  return (
    <main className="overflow-hidden bg-white">
      {/* Doctor Hero */}
      <section className="relative clinical-gradient">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:py-20 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#126EAD]/20 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#126EAD]">
                <span className="h-2 w-2 rounded-full bg-[#126EAD]" />
                Meet Your Doctor
              </div>

              <h1 className="mt-6 text-4xl font-extrabold leading-tight text-[#173B59] sm:text-5xl lg:text-6xl">
                Dr. Rohit Tomar
              </h1>

              <p className="mt-4 text-lg font-bold tracking-wide text-[#126EAD]">
                BDS | IMPLANTOLOGIST | MPH
              </p>

              <p className="mt-6 max-w-xl text-base leading-8 text-[#536779]">
                Dedicated to excellence in patient care, advanced dental
                solutions and creating healthy smiles that last a lifetime.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full primary-gradient px-7 py-4 font-bold text-white shadow-lg shadow-[#126EAD]/20 transition hover:-translate-y-1"
                >
                  <CalendarDays className="h-5 w-5" />
                  Book Appointment
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#126EAD]/30 bg-white px-7 py-4 font-bold text-[#173B59] transition hover:border-[#126EAD] hover:text-[#126EAD]"
                >
                  <Phone className="h-5 w-5" />
                  Call Clinic
                </a>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                {["Patient-Focused Care", "Dental Implantology", "MPH"].map(
                  (item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[#126EAD]/15 bg-white/80 px-4 py-2 text-xs font-semibold text-[#173B59]"
                    >
                      {item}
                    </span>
                  )
                )}
              </div>
            </div>
          </Reveal>

          {/* Actual Doctor Photograph */}
          <Reveal>
            <div className="relative mx-auto w-full max-w-lg">
              <div className="absolute -inset-4 rounded-[2rem] bg-[#42A5DB]/20 blur-2xl" />

              <div className="relative overflow-hidden rounded-[2rem] border-[8px] border-white bg-white shadow-2xl shadow-[#173B59]/15">
                <SafeImage
                  src="/images/dr-rohit-tomar.webp"
                  alt="Dr. Rohit Tomar, Sanjeevni Dental Clinic and Implant Centre"
                  className="h-[440px] w-full object-cover object-center sm:h-[560px]"
                  priority
                />
              </div>

              <div className="absolute -bottom-5 left-4 right-4 rounded-2xl border border-[#DDF2FC] bg-white p-5 shadow-xl sm:left-8 sm:right-8">
                <p className="text-xs font-bold uppercase tracking-widest text-[#126EAD]">
                  Sanjeevni Dental Clinic
                </p>
                <h2 className="mt-1 text-xl font-extrabold text-[#173B59]">
                  Dr. Rohit Tomar
                </h2>
                <p className="mt-1 text-sm text-[#536779]">
                  BDS | Implantologist | MPH
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Professional Highlights */}
      <section className="relative z-10 py-16">
        <div className="mx-auto grid max-w-5xl gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:px-8">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;

            return (
              <Reveal key={item.title}>
                <div className="flex h-full items-center gap-5 rounded-2xl border border-[#DDF2FC] bg-white p-7 shadow-lg shadow-[#173B59]/5">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#DDF2FC] text-[#126EAD]">
                    <Icon className="h-8 w-8" />
                  </div>

                  <div>
                    <p className="text-3xl font-extrabold text-[#126EAD]">
                      {item.number}
                    </p>
                    <h3 className="mt-1 font-bold text-[#173B59]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-[#536779]">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* About Doctor */}
      <section className="bg-[#F5FAFD] py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <div>
              <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#126EAD]">
                Professional Profile
              </span>

              <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#173B59] sm:text-4xl">
                Dentistry, Implantology & Public Health
              </h2>

              <p className="mt-6 leading-8 text-[#536779]">
                Dr. Rohit Tomar is associated with Sanjeevni Dental Clinic
                & Implant Centre. His professional background combines
                dental surgery education with postgraduate studies in
                public health.
              </p>

              <p className="mt-4 leading-8 text-[#536779]">
                His professional focus includes dental implantology,
                advanced dentistry and patient care. The clinic aims to
                help patients understand their dental concerns and
                available treatment options.
              </p>

              <div className="mt-7 space-y-4">
                {[
                  "Patient-focused dental care",
                  "Dental implantology",
                  "Research and academic interests",
                  "Commitment to healthy smiles",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#126EAD]" />
                    <span className="text-sm font-semibold text-[#173B59]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="rounded-3xl bg-[#173B59] p-8 text-white shadow-xl sm:p-10">
              <Award className="h-10 w-10 text-[#42A5DB]" />

              <h3 className="mt-6 text-2xl font-extrabold">
                Professional Commitment
              </h3>

              <p className="mt-5 text-base leading-8 text-white/80">
                "Committed to excellence in patient care, advanced dental
                solutions and creating healthy smiles that last a lifetime."
              </p>

              <div className="mt-8 border-t border-white/20 pt-6">
                <p className="font-bold">Dr. Rohit Tomar</p>
                <p className="mt-1 text-sm text-white/60">
                  BDS | Implantologist | MPH
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Education */}
      <section className="py-20">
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

          <div className="space-y-5">
            {EDUCATION.map((item) => (
              <Reveal key={item.title}>
                <div className="flex flex-col gap-5 rounded-2xl border border-[#DDF2FC] bg-white p-6 shadow-sm sm:flex-row sm:items-center">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#DDF2FC] text-[#126EAD]">
                    <GraduationCap className="h-7 w-7" />
                  </div>

                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-[#173B59]">
                      {item.title}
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

      {/* Research and Professional Work */}
      <section className="bg-[#F5FAFD] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#126EAD]">
                Research & Professional Work
              </span>

              <h2 className="mt-3 text-3xl font-extrabold text-[#173B59] sm:text-4xl">
                Beyond Clinical Dentistry
              </h2>

              <p className="mt-4 leading-7 text-[#536779]">
                Professional highlights presented in the clinic's supplied
                doctor profile.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-3">
            {PROFESSIONAL_WORK.map((item) => {
              const Icon = item.icon;

              return (
                <Reveal key={item.title}>
                  <div className="h-full rounded-2xl border border-[#DDF2FC] bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg">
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

      {/* Original Profile Poster */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-10 text-center">
              <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#126EAD]">
                Doctor's Profile
              </span>

              <h2 className="mt-3 text-3xl font-extrabold text-[#173B59] sm:text-4xl">
                Dr. Rohit Tomar – Professional Profile
              </h2>
            </div>

            <div className="overflow-hidden rounded-3xl border border-[#DDF2FC] bg-white p-3 shadow-xl">
              <SafeImage
                src="/images/dr-rohit-tomar-profile-poster.webp"
                alt="Sanjeevni Dental Clinic professional profile poster of Dr. Rohit Tomar"
                className="mx-auto h-auto w-full max-w-2xl object-contain"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Clinic CTA */}
      <section className="bg-[#173B59] py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <MapPin className="mx-auto h-9 w-9 text-[#42A5DB]" />

            <h2 className="mt-5 text-3xl font-extrabold text-white sm:text-4xl">
              Consult Dr. Rohit Tomar
            </h2>

            <p className="mt-4 leading-7 text-white/70">
              Contact Sanjeevni Dental Clinic & Implant Centre in
              Vikasnagar, Uttarakhand, for appointment enquiries.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 font-bold text-[#126EAD] transition hover:bg-[#DDF2FC]"
              >
                <CalendarDays className="h-5 w-5" />
                Book Appointment
              </a>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 px-7 py-4 font-bold text-white transition hover:bg-white/10"
              >
                Contact Clinic
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
