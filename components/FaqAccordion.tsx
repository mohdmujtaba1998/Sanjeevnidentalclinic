"use client";

import { useState, useMemo } from "react";
import {
  ChevronDown,
  CircleHelp,
  Search,
  X,
  MessageCircle,
  ArrowRight,
} from "lucide-react";

import { FAQS, CLINIC_INFO } from "@/data/clinicData";
import { Reveal } from "@/components/MotionPrimitives";

export function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredFaqs = useMemo(() => {
    if (!FAQS) return [];
    const q = searchQuery.trim().toLowerCase();
    if (!q) return FAQS;
    return FAQS.filter(
      (faq) =>
        faq.question.toLowerCase().includes(q) ||
        faq.answer.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  if (!FAQS || FAQS.length === 0) {
    return null;
  }

  const whatsappUrl = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
    "Hello, I have a question regarding dental treatment at Sanjeevni Dental Clinic & Implant Centre."
  )}`;

  return (
    <section className="relative bg-white py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-10 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#42A5DB]/30 bg-[#F5FAFD] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#126EAD]">
              <CircleHelp className="h-4 w-4" />
              Patient Help & Information
            </span>

            <h2 className="mt-5 text-3xl font-extrabold text-[#173B59] sm:text-4xl">
              Frequently Asked Questions
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#536779] sm:text-base">
              Clear answers to common questions about dental treatments,
              implants, hygiene protocols, and appointments at Sanjeevni.
            </p>

            {/* Instant Search Bar */}
            <div className="relative mx-auto mt-8 max-w-md">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#536779]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setOpenIndex(0);
                }}
                placeholder="Search questions (e.g., implants, pain, timings)..."
                aria-label="Search frequently asked questions"
                className="w-full rounded-full border border-[#DDF2FC] bg-[#F5FAFD] py-3 pl-11 pr-10 text-sm font-medium text-[#173B59] placeholder-[#536779]/70 transition-all duration-200 focus:border-[#42A5DB] focus:bg-white focus:shadow-md focus:shadow-[#126EAD]/8 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#536779] transition hover:bg-[#DDF2FC] hover:text-[#126EAD]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </Reveal>

        <Reveal>
          {filteredFaqs.length > 0 ? (
            <div className="space-y-4">
              {filteredFaqs.map((faq, index) => {
                const isOpen = openIndex === index;
                const itemNumber = String(index + 1).padStart(2, "0");

                return (
                  <div
                    key={faq.question}
                    className={`group overflow-hidden rounded-2xl border transition-all duration-300 ${
                      isOpen
                        ? "border-[#42A5DB]/60 bg-[#F5FAFD] shadow-lg shadow-[#126EAD]/8"
                        : "border-[#DDF2FC] bg-white hover:border-[#42A5DB]/40 hover:shadow-md hover:shadow-[#173B59]/5"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 p-5 text-left sm:p-6"
                    >
                      <div className="flex items-start gap-3.5 sm:items-center">
                        <span
                          className={`mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold transition-colors sm:mt-0 ${
                            isOpen
                              ? "primary-gradient text-white shadow-sm"
                              : "bg-[#F5FAFD] text-[#126EAD] group-hover:bg-[#DDF2FC]"
                          }`}
                        >
                          {itemNumber}
                        </span>

                        <span className="text-base font-bold leading-7 text-[#173B59] transition-colors group-hover:text-[#126EAD]">
                          {faq.question}
                        </span>
                      </div>

                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                          isOpen
                            ? "bg-[#126EAD] text-white shadow-sm"
                            : "bg-[#DDF2FC]/70 text-[#126EAD] group-hover:bg-[#DDF2FC]"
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
                      className={`grid transition-all duration-300 ease-out ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="border-t border-[#DDF2FC] px-5 pb-6 pt-4 text-sm leading-8 text-[#536779] sm:px-6 sm:pl-[4.25rem]">
                          {faq.answer}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl border border-[#DDF2FC] bg-[#F5FAFD] p-10 text-center">
              <p className="text-base font-bold text-[#173B59]">
                No matching questions found for "{searchQuery}"
              </p>
              <p className="mt-2 text-sm text-[#536779]">
                Try another keyword or ask our dental team directly on WhatsApp.
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold text-[#126EAD] shadow-sm transition hover:bg-[#DDF2FC]"
              >
                Show All Questions
              </button>
            </div>
          )}

          {/* Direct Question Helper Banner */}
          <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#DDF2FC] bg-[#F5FAFD]/80 px-6 py-5 text-center sm:flex-row sm:text-left">
            <div>
              <p className="text-sm font-extrabold text-[#173B59]">
                Still have a specific dental question?
              </p>
              <p className="mt-0.5 text-xs text-[#536779] sm:text-sm">
                Send us a quick message and our clinic team will be happy to guide you.
              </p>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full primary-gradient px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:-translate-y-0.5 sm:text-sm"
            >
              <MessageCircle className="h-4 w-4" />
              Ask on WhatsApp
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}