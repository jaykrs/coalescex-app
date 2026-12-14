import React from "react";
import { TESTIMONIAL_BULLETS, TESTIMONIAL_CARDS } from "@/data/home-data";

const AVATAR_TINTS = [
  "bg-[#E2DFFC] text-[#5546D7]",
  "bg-[#FFC857] text-[#14213D]",
  "bg-[#D2F0EC] text-[#0A6B61]",
];

export function TestimonialsSection() {
  return (
    <section className="py-14 sm:py-[72px] bg-[#FAFBFD]">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-12">
          <span className="inline-block rounded-full bg-[#EEF1F5] px-3.5 py-1 text-[12px] font-bold uppercase tracking-wider text-[#14213D] mb-4">
            Testimonial
          </span>

          <ul className="flex flex-wrap justify-center gap-2 sm:gap-2.5 text-[13px] sm:text-[14px]">
            {TESTIMONIAL_BULLETS.map((bullet, idx) => (
              <li
                key={idx}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E2E8F0] font-medium text-[#14213D]"
              >
                <span className="w-2 h-2 rounded-full bg-[#12AFA0] shrink-0" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* 3 Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {TESTIMONIAL_CARDS.map((t, idx) => (
            <div
              key={t.id}
              className={`rounded-[16px] p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 relative ${
                t.isFeatured
                  ? "bg-[#14213D] text-white border border-[#14213D] shadow-lg"
                  : "bg-white text-[#14213D] border border-[#E2E8F0] hover:shadow-md"
              }`}
            >
              {t.isFeatured && (
                <div className="mb-3">
                  <span className="inline-block rounded-full bg-[#FFC857] px-2.5 py-0.5 text-[11px] font-bold text-[#14213D]">
                    Featured Review
                  </span>
                </div>
              )}

              <div>
                <div className="flex items-center gap-1 mb-4 text-[#FFC857]">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                <p
                  className={`text-[15px] leading-[1.6] font-normal ${
                    t.isFeatured ? "text-[#E2E8F0]" : "text-[#475569]"
                  }`}
                >
                  “{t.quote}”
                </p>
              </div>

              <div
                className={`mt-6 pt-4 border-t flex items-center gap-3.5 ${
                  t.isFeatured ? "border-white/15" : "border-[#EEF1F5]"
                }`}
              >
                <div
                  className={`w-11 h-11 rounded-full flex items-center justify-center font-bold text-sm shrink-0 ${
                    AVATAR_TINTS[idx % AVATAR_TINTS.length]
                  }`}
                >
                  {t.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>

                <div>
                  <div
                    className={`font-bold text-[15px] ${
                      t.isFeatured ? "text-white" : "text-[#14213D]"
                    }`}
                  >
                    {t.name}
                  </div>
                  <div
                    className={`text-[12px] font-semibold mt-0.5 ${
                      t.isFeatured ? "text-[#12AFA0]" : "text-[#0A6B61]"
                    }`}
                  >
                    {t.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
