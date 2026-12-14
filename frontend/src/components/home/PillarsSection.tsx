import React from "react";
import Image from "next/image";
import { PILLARS_OF_EXCELLENCE } from "@/data/home-data";

export function PillarsSection() {
  return (
    <section className="py-14 sm:py-[72px] bg-[#FAFBFD]">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10 sm:mb-14">
          <p className="text-[13px] font-semibold text-[#0A6B61] mb-2">
            Academic &amp; Career Disciplines
          </p>
          <h2 className="text-[26px] sm:text-[36px] font-bold text-[#14213D] tracking-[-0.02em]">
            Our Pillars of Excellence
          </h2>
        </div>

        {/* 4 Alternating Blocks */}
        <div className="space-y-14 sm:space-y-[72px]">
          {PILLARS_OF_EXCELLENCE.map((pillar, idx) => {
            const isImageLeft = pillar.imagePosition === "left";
            const pillarNumber = `0${idx + 1}`;

            return (
              <div
                key={pillar.id}
                className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                {/* Image Column */}
                <div
                  className={`md:col-span-6 relative h-64 sm:h-80 md:h-[380px] rounded-[16px] overflow-hidden border border-[#E2E8F0] bg-[#D2F0EC]/40 group ${
                    isImageLeft ? "md:order-1" : "md:order-2"
                  }`}
                >
                  <Image
                    src={pillar.image}
                    alt={pillar.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover group-hover:scale-[1.02] transition-transform duration-200 ease-out"
                  />
                </div>

                {/* Content Column */}
                <div
                  className={`md:col-span-6 space-y-4 ${
                    isImageLeft ? "md:order-2" : "md:order-1"
                  }`}
                >
                  <span className="inline-block rounded-full bg-[#EEF1F5] px-3 py-1 text-[12px] font-bold uppercase tracking-wider text-[#14213D]">
                    Pillar {pillarNumber}
                  </span>

                  <h3 className="text-[24px] sm:text-[32px] font-bold text-[#14213D] leading-[1.2] tracking-[-0.015em]">
                    {pillar.title}
                  </h3>

                  {pillar.tagline && (
                    <div className="text-[14px] sm:text-[15px] font-semibold text-[#0A6B61]">
                      {pillar.tagline}
                    </div>
                  )}

                  <p className="text-[15px] sm:text-[16px] text-[#475569] leading-[1.6] font-normal">
                    {pillar.description}
                  </p>

                  {pillar.bulletGroups.map((group, gIdx) => (
                    <div key={gIdx} className="pt-2">
                      {group.heading && (
                        <h4 className="text-[13px] font-bold text-[#14213D] uppercase tracking-wide mb-2">
                          {group.heading}
                        </h4>
                      )}
                      <ul className="divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0] text-[14px] text-[#14213D]">
                        {group.items.map((item, iIdx) => (
                          <li key={iIdx} className="flex items-start gap-2.5 py-2.5 leading-snug">
                            <span className="text-[#0A6B61] font-bold shrink-0">✓</span>
                            <span className="text-[#475569]">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}

                  {pillar.closingTagline && (
                    <div className="pt-2">
                      <div className="inline-block px-3.5 py-2 rounded-[8px] bg-[#D2F0EC]/45 border-l-4 border-[#12AFA0] text-[14px] font-semibold text-[#14213D]">
                        {pillar.closingTagline}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
