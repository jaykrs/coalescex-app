import React from "react";
import { ADVANTAGE_ITEMS } from "@/data/home-data";

const TOP_ACCENT_COLORS = [
  "#5546D7", // Indigo
  "#12AFA0", // Teal
  "#FF786B", // Coral
  "#FFC857", // Sunshine
  "#14213D", // Midnight
  "#5546D7", // Indigo
];

export function AdvantageSection() {
  return (
    <section className="py-14 sm:py-[72px] bg-[#EEF1F5]">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10 sm:mb-12">
          <p className="text-[13px] font-semibold text-[#0A6B61] mb-2">
            Why Choose Us
          </p>
          <h2 className="text-[26px] sm:text-[36px] font-bold text-[#14213D] tracking-[-0.02em]">
            Coalescex Advantage
          </h2>
        </div>

        {/* 6 Advantage Cards in 3 Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ADVANTAGE_ITEMS.map((item, idx) => (
            <div
              key={item.id}
              className="group relative bg-white rounded-[16px] p-6 border border-[#E2E8F0] hover:border-[#5546D7]/40 hover:shadow-md transition-all duration-200 flex flex-col overflow-hidden"
              style={{ borderTop: `4px solid ${TOP_ACCENT_COLORS[idx % TOP_ACCENT_COLORS.length]}` }}
            >
              <div className="w-12 h-12 rounded-[12px] bg-[#EEF1F5] flex items-center justify-center shrink-0 mb-4 p-2.5 text-[#14213D] group-hover:text-[#5546D7] group-hover:bg-[#5546D7]/10 transition-colors duration-200">
                <div
                  className="w-full h-full flex items-center justify-center [&>svg]:w-full [&>svg]:h-full [&>svg]:fill-current"
                  dangerouslySetInnerHTML={{ __html: item.svg }}
                />
              </div>

              <h3 className="text-[20px] font-bold text-[#14213D] mb-2 group-hover:text-[#5546D7] transition-colors tracking-[-0.01em] leading-snug">
                {item.title}
              </h3>

              <p className="text-[14px] sm:text-[15px] text-[#475569] leading-[1.6] font-normal">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom dashed callout matching Figma dashed container */}
        <div className="mt-10 rounded-[16px] border border-dashed border-[#5546D7]/50 bg-white/70 px-6 py-4 text-center">
          <span className="text-[14px] font-semibold text-[#14213D]">
            Here are more reasons to choose us
          </span>
        </div>
      </div>
    </section>
  );
}
