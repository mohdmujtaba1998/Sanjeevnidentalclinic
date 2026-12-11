"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  MessageSquareQuote,
  Star,
  ShieldCheck,
} from "lucide-react";

import { TESTIMONIALS } from "@/data/clinicData";
import { Reveal } from "@/components/MotionPrimitives";

export function TestimonialCarousel() {
  const shouldReduceMotion = useReducedMotion();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isPaused, setIsPaused] = useState(false);

  const hasTestimonials = Array.isArray(TESTIMONIALS) && TESTIMONIALS.length > 0;

  useEffect(() => {
    if (!hasTestimonials || TESTIMONIALS.length <= 1 || isPaused) return;

    const timer = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
    }, 6500);

    return () => clearInterval(timer);
  }, [hasTestimonials, isPaused]);

  if (!hasTestimonials) {
    return null;
  }

  const safeIndex =
    currentIndex >= 0 && currentIndex < TESTIMONIALS.length ? currentIndex : 0;
  const currentTestimonial = TESTIMONIALS[safeIndex];

  if (!currentTestimonial) {
    return null;
  }

  const previousTestimonial = () => {
    setDirection(-1);
    setCurrentIndex((previous) =>
      previous === 0 ? TESTIMONIALS.length - 1 : previous - 1
    );
  };

  const nextTestimonial = () => {
    setDirection(1);
    setCurrentIndex((previous) =>
      previous === TESTIMONIALS.length - 1 ? 0 : previous + 1
    );
  };

  const goToTestimonial = (targetIndex: number) => {
    if (targetIndex === safeIndex) return;
    setDirection(targetIndex > safeIndex ? 1 : -1);
    setCurrentIndex(targetIndex);
  };

  const initials = currentTestimonial.patientName
    ? currentTestimonial.patientName
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase())
        .join("")
    : "P";

  const clampedRating = Math.max(0, Math.min(5, Number(currentTestimonial.rating) || 5));

  return (
    <section
      aria-label="Patient Testimonials"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative overflow-hidden border-y border-[#DDF2FC]/70 bg-[#F5FAFD] py-24"
    >
      {/* Subtle Ambient Blue Accents */}
      <div className="pointer-events-none absolute -left-24 top-12 h-72 w-72 rounded-full bg-[#42A5DB]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 right-0 h-80 w-80 rounded-full bg-[#126EAD]/10 blur-3xl" />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-12 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#42A5DB]/30 bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#126EAD] shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#42A5DB]" />
              Patient Experiences
            </span>

            <h2 className="mt-4 text-3xl font-extrabold text-[#173B59] sm:text-4xl">
              What Our Patients Say
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#536779] sm:text-base">
              Genuine feedback shared by patients who visited Sanjeevni Dental
              Clinic & Implant Centre for care and guidance.
            </p>
          </div>
        </Reveal>

        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-[#DDF2FC] bg-white p-7 shadow-xl shadow-[#173B59]/6 sm:p-12">
            {/* Top Quote Badge */}
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#DDF2FC] text-[#126EAD] shadow-sm">
              <MessageSquareQuote className="h-6 w-6" />
            </div>

            <AnimatePresence mode="wait" initial={false} custom={direction}>
              <motion.div
                key={`${safeIndex}-${currentTestimonial.patientName}`}
                custom={direction}
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: direction * 28 }
                }
                animate={
                  shouldReduceMotion ? { opacity: 1 } : { opacity: 1, x: 0 }
                }
                exit={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: direction * -28 }
                }
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Star Rating */}
                <div
                  className="mt-6 flex items-center justify-center gap-1.5"
                  aria-label={`${clampedRating} out of 5 stars`}
                >
                  {Array.from({ length: 5 }, (_, index) => {
                    const filled = index < clampedRating;
                    return (
                      <Star
                        key={index}
                        className={`h-5 w-5 transition-transform duration-200 ${
                          filled
                            ? "fill-amber-400 text-amber-400"
                            : "fill-[#F5FAFD] text-[#DDF2FC]"
                        }`}
                      />
                    );
                  })}
                </div>

                {/* Quote */}
                <blockquote className="mx-auto mt-6 max-w-3xl text-center text-lg font-medium leading-9 text-[#173B59]/90 sm:text-xl sm:leading-10">
                  &ldquo;{currentTestimonial.quote}&rdquo;
                </blockquote>

                {/* Patient Attribution */}
                <div className="mt-8 flex flex-col items-center justify-center gap-3 text-center">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full primary-gradient text-sm font-extrabold text-white shadow-md shadow-[#126EAD]/20">
                    {initials}
                  </div>

                  <div>
                    <div className="inline-flex items-center gap-1.5">
                      <h3 className="text-base font-extrabold text-[#173B59]">
                        {currentTestimonial.patientName}
                      </h3>
                      <ShieldCheck
                        className="h-4 w-4 text-[#126EAD]"
                        aria-label="Verified Patient Experience"
                      />
                    </div>

                    <p className="mt-0.5 text-xs font-bold uppercase tracking-wider text-[#126EAD] sm:text-sm sm:normal-case sm:tracking-normal">
                      {currentTestimonial.treatment}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Controls */}
            {TESTIMONIALS.length > 1 && (
              <div className="mt-10 flex flex-col items-center justify-center gap-4 border-t border-[#F5FAFD] pt-7 sm:flex-row sm:gap-6">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={previousTestimonial}
                    aria-label="Previous testimonial"
                    className="group flex h-11 w-11 items-center justify-center rounded-full border border-[#DDF2FC] bg-[#F5FAFD] text-[#126EAD] transition-all duration-200 hover:-translate-x-0.5 hover:border-[#42A5DB] hover:bg-[#126EAD] hover:text-white hover:shadow-md"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>

                  {/* Dot Indicators */}
                  <div
                    className="flex items-center gap-2 px-1"
                    role="tablist"
                    aria-label="Select testimonial"
                  >
                    {TESTIMONIALS.map((item, idx) => {
                      const active = idx === safeIndex;
                      return (
                        <button
                          key={`${item.patientName}-${idx}`}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          aria-label={`View review ${idx + 1} by ${item.patientName}`}
                          onClick={() => goToTestimonial(idx)}
                          className={`h-2.5 rounded-full transition-all duration-300 ${
                            active
                              ? "w-7 primary-gradient shadow-sm"
                              : "w-2.5 bg-[#DDF2FC] hover:bg-[#42A5DB]/60"
                          }`}
                        />
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={nextTestimonial}
                    aria-label="Next testimonial"
                    className="group flex h-11 w-11 items-center justify-center rounded-full border border-[#DDF2FC] bg-[#F5FAFD] text-[#126EAD] transition-all duration-200 hover:translate-x-0.5 hover:border-[#42A5DB] hover:bg-[#126EAD] hover:text-white hover:shadow-md"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>

                <span className="text-xs font-bold uppercase tracking-wider text-[#536779] tabular-nums">
                  {String(safeIndex + 1).padStart(2, "0")} /{" "}
                  {String(TESTIMONIALS.length).padStart(2, "0")}
                </span>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}