
"use client";

import { useState } from "react";
import { ChevronDown, CircleHelp } from "lucide-react";

import { FAQS } from "@/data/clinicData";

export function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (!FAQS || FAQS.length === 0) {
    return null;
  }

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#126EAD]/20 bg-[#F5FAFD] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#126EAD]">
            <CircleHelp className="h-4 w-4" />
            Help & Information
          </span>

          <h2 className="mt-5 text-3xl font-extrabold text-[#173B59] sm:text-4xl">
            Frequently Asked Questions
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#536779] sm:text-base">
            Find answers to common questions about our clinic, dental
            treatments and appointment enquiries.
          </p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className={`overflow-hidden rounded-2xl border transition-colors ${
                  isOpen
                    ? "border-[#126EAD]/40 bg-[#F5FAFD]"
                    : "border-[#DDF2FC] bg-white"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left sm:p-6"
                >
                  <span className="font-bold leading-7 text-[#173B59]">
                    {faq.question}
                  </span>

                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition ${
                      isOpen
                        ? "bg-[#126EAD] text-white"
                        : "bg-[#DDF2FC] text-[#126EAD]"
                    }`}
                  >
                    <ChevronDown
                      className={`h-5 w-5 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-300 ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-[#DDF2FC] px-5 pb-6 pt-4 text-sm leading-8 text-[#536779] sm:px-6">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
