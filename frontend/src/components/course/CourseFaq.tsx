"use client";

import { useState, useMemo } from "react";

interface FaqItem {
  question: string;
  answer: string;
}

interface CourseFaqProps {
  faqs: FaqItem[];
  courseTitle?: string;
}

export function CourseFaq({ faqs, courseTitle }: CourseFaqProps) {
  // Store open state as a Set of indexes so multiple can be open at once
  const [openSet, setOpenSet] = useState<Set<number>>(() => new Set([0])); // First question open by default
  const [searchQuery, setSearchQuery] = useState("");

  const filteredFaqs = useMemo(() => {
    if (!searchQuery.trim()) return faqs;
    const q = searchQuery.toLowerCase();
    return faqs.filter(
      (f) => f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q)
    );
  }, [faqs, searchQuery]);

  const allExpanded = filteredFaqs.length > 0 && filteredFaqs.every((_, idx) => openSet.has(idx));

  function toggleQuestion(idx: number) {
    setOpenSet((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) {
        next.delete(idx);
      } else {
        next.add(idx);
      }
      return next;
    });
  }

  function toggleAll() {
    if (allExpanded) {
      setOpenSet(new Set());
    } else {
      setOpenSet(new Set(filteredFaqs.map((_, idx) => idx)));
    }
  }

  if (!faqs || faqs.length === 0) return null;

  return (
    <section id="faq" className="scroll-mt-24 space-y-6 rounded-[16px] bg-[#D2F0EC]/45 border border-[#12AFA0]/25 p-5 sm:p-7">
      {/* Header & Meta */}
      <div className="flex flex-col gap-4 border-b border-[#12AFA0]/20 pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#0A6B61]">
              💡 Clear Answers
            </span>
          </div>
          <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#14213D]">
            Frequently Asked Questions
          </h2>
          <p className="mt-1 text-sm text-[#475569]">
            Everything you need to know about enrollment, course materials, certificate, and lifetime access.
          </p>
        </div>

        {/* Expand / Collapse All Toggle */}
        <button
          type="button"
          onClick={toggleAll}
          className="inline-flex items-center gap-2 self-start rounded-[10px] border border-[#CBD5E1] bg-white px-3.5 py-2 text-xs font-semibold text-[#14213D] hover:bg-[#EEF1F5] transition sm:self-auto cursor-pointer"
        >
          <span>{allExpanded ? "− Collapse All" : "+ Expand All"}</span>
          <span className="text-[#475569] text-[11px]">({filteredFaqs.length})</span>
        </button>
      </div>

      {/* Search Filter Bar (shows if >= 3 faqs) */}
      {faqs.length >= 3 && (
        <div className="relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="🔍 Search questions (e.g. certificate, refund, prerequisites, access)..."
            className="w-full rounded-[8px] border border-[#CBD5E1] bg-white px-4 py-3 pl-10 text-sm text-[#14213D] placeholder:text-[#64748B] focus:border-[#5546D7] focus:outline-none transition"
          />
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-[#475569]">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-xs text-[#475569] hover:text-[#14213D] cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>
      )}

      {/* Accordion Questions List */}
      <div className="space-y-3">
        {filteredFaqs.length === 0 ? (
          <div className="rounded-[12px] border border-dashed border-[#CBD5E1] bg-white p-8 text-center">
            <p className="text-sm font-medium text-[#14213D]">No questions found matching &ldquo;{searchQuery}&rdquo;</p>
            <p className="mt-1 text-xs text-[#475569]">Try searching with different keywords or clear the filter.</p>
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="mt-3 text-xs font-semibold text-[#5546D7] hover:underline cursor-pointer"
            >
              Reset Search
            </button>
          </div>
        ) : (
          filteredFaqs.map((faq, idx) => {
            const isOpen = openSet.has(idx);
            return (
              <div
                key={idx}
                className={`overflow-hidden rounded-[12px] border transition-all duration-200 ${
                  isOpen
                    ? "border-[#12AFA0]/60 bg-white shadow-xs"
                    : "border-[#E2E8F0] bg-white/90 hover:bg-white"
                }`}
              >
                {/* Question Trigger Button */}
                <button
                  type="button"
                  onClick={() => toggleQuestion(idx)}
                  className="flex w-full items-center justify-between gap-4 p-4 sm:p-5 text-left transition cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-[8px] text-xs font-extrabold transition-colors ${
                        isOpen
                          ? "bg-[#5546D7] text-white"
                          : "bg-[#EEF1F5] text-[#14213D]"
                      }`}
                    >
                      {idx + 1 < 10 ? `Q0${idx + 1}` : `Q${idx + 1}`}
                    </span>
                    <h3
                      className={`text-base font-bold transition-colors sm:text-lg ${
                        isOpen ? "text-[#14213D]" : "text-[#14213D]"
                      }`}
                    >
                      {faq.question}
                    </h3>
                  </div>

                  <div
                    className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                      isOpen
                        ? "rotate-180 border-[#5546D7]/40 bg-[#E2DFFC]/50 text-[#5546D7]"
                        : "rotate-0 border-[#E2E8F0] bg-[#FAFBFD] text-[#475569]"
                    }`}
                  >
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </button>

                {/* Answer Body */}
                {isOpen && (
                  <div className="border-t border-[#EEF1F5] px-4 sm:px-5 pb-5 pt-3">
                    <div className="text-sm leading-relaxed text-[#475569] sm:text-base space-y-2 pl-0 sm:pl-10">
                      <p>{faq.answer}</p>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Support / Contact Helper Card */}
      <div className="rounded-[12px] border border-[#E2E8F0] bg-white p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#E2DFFC] text-[#5546D7] text-xl">
              💬
            </div>
            <div>
              <h4 className="text-base font-bold text-[#14213D]">Still have questions?</h4>
              <p className="text-xs text-[#475569] mt-0.5 max-w-lg">
                Can&rsquo;t find what you&rsquo;re looking for? Reach out to our course counselors or explore the student discussion forums.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:self-center">
            <a
              href="#about"
              className="rounded-[10px] border border-[#14213D] bg-white px-4 py-2 text-xs font-semibold text-[#14213D] hover:bg-[#EEF1F5] transition whitespace-nowrap"
            >
              Review Syllabus
            </a>
            <button
              type="button"
              onClick={() => {
                const el = document.getElementById("hero-cta");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="rounded-[10px] bg-[#5546D7] px-4 py-2 text-xs font-semibold text-white hover:bg-[#4638C2] transition whitespace-nowrap cursor-pointer"
            >
              Enroll Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
