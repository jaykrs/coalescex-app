import React from "react";
import Link from "next/link";
import Image from "next/image";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#FAFBFD] pt-8 pb-14 sm:pt-14 sm:pb-[72px]">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Eyebrow, Heading, Description, Primary CTA */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-6">
            <p className="text-[13px] sm:text-[14px] font-semibold tracking-wide text-[#0A6B61]">
              Empowering Next-Gen Careers
            </p>

            <h1 className="text-[36px] sm:text-[52px] lg:text-[62px] font-extrabold text-[#14213D] tracking-[-0.025em] leading-[1.08]">
              Illuminating Your <br className="hidden sm:inline" />
              Path to Success
            </h1>

            <p className="text-[16px] sm:text-[18px] text-[#475569] leading-[1.6] max-w-[54ch] font-normal">
              Unlock a brighter tomorrow, today! Discover the tools, strategies, and
              insights to empower your growth, ignite your passions, and illuminate
              your path to success. Take the first step towards a radiant future,
              where your dreams and aspirations shine brighter than ever before.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <Link
                href="/courses"
                className="group inline-flex items-center justify-center gap-2 rounded-[10px] bg-[#5546D7] hover:bg-[#4638C2] active:bg-[#392CA6] text-white px-7 py-3.5 text-[15px] font-semibold transition-colors duration-200 w-full sm:w-auto"
              >
                <span>Learn More</span>
                <svg
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Right Column: Figma asymmetric corner-rounded collage */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-3.5 sm:gap-4 max-w-xl mx-auto lg:max-w-none">
              <div className="relative h-44 sm:h-56 overflow-hidden rounded-[16px] rounded-tl-[56px] bg-[#E2DFFC] p-1.5 group">
                <div className="relative w-full h-full overflow-hidden rounded-[12px] rounded-tl-[50px]">
                  <Image
                    src="/images/home/hero-student-1.jpg"
                    alt="Student studying and enrolling in career institute"
                    fill
                    sizes="(max-width: 768px) 50vw, 30vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-200 ease-out"
                    priority
                  />
                </div>
              </div>

              <div className="relative h-44 sm:h-56 overflow-hidden rounded-[16px] rounded-tr-[56px] bg-[#D2F0EC] p-1.5 group">
                <div className="relative w-full h-full overflow-hidden rounded-[12px] rounded-tr-[50px]">
                  <Image
                    src="/images/home/hero-student-2.jpg"
                    alt="Students collaborating on programming projects"
                    fill
                    sizes="(max-width: 768px) 50vw, 30vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-200 ease-out"
                    priority
                  />
                </div>
              </div>

              <div className="col-span-2 relative h-44 sm:h-52 overflow-hidden rounded-[16px] rounded-bl-[48px] rounded-br-[48px] bg-[#FCDDD9] p-1.5 group">
                <div className="relative w-full h-full overflow-hidden rounded-[12px] rounded-bl-[42px] rounded-br-[42px]">
                  <Image
                    src="/images/home/hero-student-3.jpg"
                    alt="Student coding in software lab"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-200 ease-out"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
