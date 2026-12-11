
"use client";

import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  MessageSquareQuote,
  Star,
} from "lucide-react";

import { TESTIMONIALS } from "@/data/clinicData";

export function TestimonialCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Hide the carousel when no testimonials are available.
  if (!TESTIMONIALS || TESTIMONIALS.length === 0) {
    return null;
  }

  const currentTestimonial = TESTIMONIALS[currentIndex];

  if (!currentTestimonial) {
    return null;
  }

  const previousTestimonial = () => {
    setCurrentIndex((previous) =>
      previous === 0 ? TESTIMONIALS.length - 1 : previous - 1
    );
  };

  const nextTestimonial = () => {
    setCurrentIndex((previous) =>
      previous === TESTIMONIALS.length - 1 ? 0 : previous + 1
    );
  };

  return (
    <section className="bg-[#F5FAFD] py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#126EAD]">
            Patient Experiences
          </span>

          <h2 className="mt-3 text-3xl font-extrabold text-[#173B59] sm:text-4xl">
            What Our Patients Say
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-[#536779]">
            Read feedback shared by patients about their experiences at
            our clinic.
          </p>
        </div>

        <div className="rounded-3xl border border-[#DDF2FC] bg-white p-7 shadow-lg shadow-[#173B59]/5 sm:p-12">
          <MessageSquareQuote className="mx-auto h-10 w-10 text-[#126EAD]" />

          <div
            className="mt-6 flex justify-center gap-1"
            aria-label={`${currentTestimonial.rating} out of 5 stars`}
          >
            {Array.from(
              {
                length: Math.max(
                  0,
                  Math.min(5, currentTestimonial.rating)
                ),
              },
              (_, index) => (
                <Star
                  key={index}
                  className="h-5 w-5 fill-amber-400 text-amber-400"
                />
              )
            )}
          </div>

          <blockquote className="mx-auto mt-6 max-w-3xl text-center text-lg leading-9 text-[#536779] sm:text-xl">
            "{currentTestimonial.quote}"
          </blockquote>

          <div className="mt-8 text-center">
            <h3 className="font-bold text-[#173B59]">
              {currentTestimonial.patientName}
            </h3>

            <p className="mt-1 text-sm text-[#126EAD]">
              {currentTestimonial.treatment}
            </p>
          </div>

          {TESTIMONIALS.length > 1 && (
            <div className="mt-9 flex items-center justify-center gap-5">
              <button
                type="button"
                onClick={previousTestimonial}
                aria-label="Previous testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#DDF2FC] text-[#126EAD] transition hover:bg-[#DDF2FC]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <span className="text-sm font-semibold text-[#536779]">
                {currentIndex + 1} / {TESTIMONIALS.length}
              </span>

              <button
                type="button"
                onClick={nextTestimonial}
                aria-label="Next testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#DDF2FC] text-[#126EAD] transition hover:bg-[#DDF2FC]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
