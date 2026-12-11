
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
} from "lucide-react";

import { CLINIC_INFO, SERVICES } from "@/data/clinicData";
import { SafeImage } from "@/components/SafeImage";
import { Reveal } from "@/components/MotionPrimitives";
import { FAQAccordion } from "@/components/FaqAccordion";

const WHY_CHOOSE_US = [
  {
    icon: HeartHandshake,
    title: "Patient-Focused Care",
    description:
      "We believe in understanding every patient's concerns and providing care with attention and compassion.",
  },
  {
    icon: Stethoscope,
    title: "Dental Expertise",
    description:
      "Consult Dr. Rohit Tomar for dental care, including dental implants and other treatment needs.",
  },
  {
    icon: ShieldCheck,
    title: "Care & Hygiene",
    description:
      "A patient-conscious approach to dental treatment, cleanliness and clinical care.",
  },
  {
    icon: Sparkles,
    title: "Healthy Smiles",
    description:
      "Our aim is to help patients maintain healthy teeth and confident smiles.",
  },
];

export default function HomePage() {
  const featuredServices = SERVICES.slice(0, 6);

  const whatsappUrl = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
    "Hello, I would like to book an appointment at Sanjeevni Dental Clinic & Implant Centre."
  )}`;

  return (
    <div className="overflow-hidden bg-white">
      {/* Hero Section */}
      <section className="clinical-gradient relative">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#42A5DB]/30 bg-white px-4 py-2 text-sm font-semibold text-[#126EAD]">
                <span className="h-2 w-2 rounded-full bg-[#42A5DB]" />
                Sanjeevni Dental Clinic & Implant Centre
              </span>

              <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-[#173B59] sm:text-5xl lg:text-6xl">
                Advanced Dental Care.
                <span className="block text-[#126EAD]">
                  Healthy Smiles for Life.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-[#536779] sm:text-lg">
                Discover patient-focused dental care with Dr. Rohit Tomar.
                From dental implants to everyday dental treatments, our aim
                is to help you care for your smile with confidence.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full primary-gradient px-7 py-4 text-sm font-bold text-white shadow-lg shadow-[#126EAD]/20 transition hover:-translate-y-1"
                >
                  <CalendarDays className="h-5 w-5" />
                  Book an Appointment
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#126EAD]/30 bg-white px-7 py-4 text-sm font-bold text-[#173B59] transition hover:border-[#126EAD] hover:text-[#126EAD]"
                >
                  <Phone className="h-5 w-5" />
                  Call Clinic
                </a>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-5 text-sm text-[#536779]">
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#126EAD]" />
                  Patient-Focused Care
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#126EAD]" />
                  Dental Implantology
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="relative mx-auto w-full max-w-xl">
              <div className="absolute -left-5 -top-5 h-32 w-32 rounded-full bg-[#42A5DB]/20 blur-2xl" />
              <div className="absolute -bottom-5 -right-5 h-40 w-40 rounded-full bg-[#126EAD]/10 blur-2xl" />

              <div className="relative overflow-hidden rounded-[2rem] border-8 border-white shadow-2xl shadow-[#173B59]/10">
                <SafeImage
                  src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=85"
                  alt="Modern dental clinic treatment room"
                  className="h-[350px] w-full sm:h-[480px]"
                  priority
                />
              </div>

              <div className="absolute -bottom-6 left-4 right-4 rounded-2xl border border-[#DDF2FC] bg-white p-5 shadow-xl sm:left-8 sm:right-8">
                <p className="text-xs font-bold uppercase tracking-wider text-[#126EAD]">
                  Your Dental Care
                </p>
                <p className="mt-1 text-lg font-bold text-[#173B59]">
                  Dr. Rohit Tomar
                </p>
                <p className="mt-1 text-sm text-[#536779]">
                  BDS | Implantologist | MPH
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Clinic Introduction */}
      <section className="py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl">
              <SafeImage
                src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1100&q=85"
                alt="Dental professional providing patient care"
                className="h-[320px] w-full sm:h-[420px]"
              />
            </div>
          </Reveal>

          <Reveal>
            <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#126EAD]">
              Welcome to Sanjeevni
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#173B59] sm:text-4xl">
              Dental Care That Puts Patients First
            </h2>

            <p className="mt-5 leading-8 text-[#536779]">
              Sanjeevni Dental Clinic & Implant Centre is dedicated to
              providing dental care with a focus on patient comfort,
              treatment guidance and healthy smiles.
            </p>

            <p className="mt-4 leading-8 text-[#536779]">
              Led by Dr. Rohit Tomar, the clinic offers dental implantology
              and a range of dental treatments. We encourage patients to
              understand their treatment options and make informed decisions.
            </p>

            <Link
              href="/about"
              className="mt-7 inline-flex items-center gap-2 font-bold text-[#126EAD] transition hover:gap-3"
            >
              Discover Our Clinic
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Services */}
      <section className="bg-[#F5FAFD] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#126EAD]">
                Our Treatments
              </span>

              <h2 className="mt-3 text-3xl font-extrabold text-[#173B59] sm:text-4xl">
                Dental Services for Your Smile
              </h2>

              <p className="mt-4 leading-7 text-[#536779]">
                Explore the dental treatments available at Sanjeevni Dental
                Clinic & Implant Centre.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredServices.map((service) => (
              <Reveal key={service.id}>
                <Link
                  href="/services"
                  className="group block h-full overflow-hidden rounded-2xl border border-[#DDF2FC] bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="overflow-hidden">
                    <SafeImage
                      src={service.image}
                      alt={service.title}
                      className="h-52 w-full transition duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="p-6">
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#DDF2FC] text-[#126EAD]">
                      <Stethoscope className="h-5 w-5" />
                    </div>

                    <h3 className="text-lg font-bold text-[#173B59]">
                      {service.title}
                    </h3>

                    <p className="mt-3 line-clamp-3 text-sm leading-7 text-[#536779]">
                      {service.shortDesc}
                    </p>

                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#126EAD]">
                      Explore Treatment
                      <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full border border-[#126EAD] px-7 py-3 font-bold text-[#126EAD] transition hover:bg-[#126EAD] hover:text-white"
            >
              View All Treatments
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto mb-12 max-w-2xl text-center">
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
                  <div className="h-full rounded-2xl border border-[#DDF2FC] bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg">
                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DDF2FC] text-[#126EAD]">
                      <Icon className="h-7 w-7" />
                    </div>

                    <h3 className="text-lg font-bold text-[#173B59]">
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

      {/* Doctor Section */}
      <section className="clinical-gradient py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#126EAD]">
              Meet Your Dentist
            </span>

            <h2 className="mt-4 text-3xl font-extrabold text-[#173B59] sm:text-4xl">
              Dr. Rohit Tomar
            </h2>

            <p className="mt-3 font-semibold text-[#126EAD]">
              BDS | Implantologist | Master of Public Health (MPH)
            </p>

            <p className="mt-5 leading-8 text-[#536779]">
              Dr. Rohit Tomar is associated with Sanjeevni Dental Clinic &
              Implant Centre. His professional background includes dental
              education and public health studies, with a focus on
              implantology and patient care.
            </p>

            <Link
              href="/doctor"
              className="mt-7 inline-flex items-center gap-2 rounded-full primary-gradient px-7 py-3.5 font-bold text-white transition hover:-translate-y-1"
            >
              Know Your Doctor
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <Reveal>
            <div className="rounded-3xl border border-white bg-white p-8 shadow-xl">
              <h3 className="text-xl font-bold text-[#173B59]">
                Professional Education
              </h3>

              <div className="mt-7 space-y-6">
                <div className="border-l-4 border-[#42A5DB] pl-5">
                  <p className="font-bold text-[#173B59]">
                    Master of Public Health (MPH)
                  </p>
                  <p className="mt-1 text-sm leading-6 text-[#536779]">
                    Academy of Scientific & Innovative Research (AcSIR)
                  </p>
                </div>

                <div className="border-l-4 border-[#42A5DB] pl-5">
                  <p className="font-bold text-[#173B59]">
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

      {/* Frequently Asked Questions */}
      <FAQAccordion />

      {/* Contact CTA */}
      <section className="bg-[#173B59] py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-4 text-center sm:px-6 lg:flex-row lg:px-8 lg:text-left">
          <div>
            <h2 className="text-3xl font-extrabold text-white">
              Ready to Take Care of Your Smile?
            </h2>

            <p className="mt-3 max-w-2xl leading-7 text-white/70">
              Contact Sanjeevni Dental Clinic & Implant Centre to enquire
              about treatments and appointments.
            </p>

            <p className="mt-4 flex items-center justify-center gap-2 text-sm text-white/80 lg:justify-start">
              <MapPin className="h-4 w-4 text-[#42A5DB]" />
              Vikasnagar, Uttarakhand
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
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
              Contact Us
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
