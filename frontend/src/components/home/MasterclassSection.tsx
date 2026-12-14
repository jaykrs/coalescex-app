import React from "react";
import Link from "next/link";
import Image from "next/image";

export function MasterclassSection() {
  return (
    <section className="py-14 sm:py-[72px] bg-[#FAFBFD]">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-[16px] sm:rounded-[20px] overflow-hidden bg-[#5546D7] text-white">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-15 pointer-events-none"
            style={{ backgroundImage: "url('/images/home/masterclass-bg.jpg')" }}
          />

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center p-6 sm:p-10 lg:p-12">
            {/* Left Column: Text & CTA */}
            <div className="md:col-span-7 space-y-4">
              <span className="inline-block rounded-full bg-[#FFC857] px-3 py-1 text-[12px] font-bold text-[#14213D]">
                Explore Free
              </span>

              <h2 className="text-[28px] sm:text-[38px] font-extrabold text-white tracking-[-0.02em] leading-tight">
                Master Classes
              </h2>

              <p className="text-[16px] sm:text-[18px] text-[#E8E6FF] max-w-xl leading-[1.6] font-normal">
                Start your learning journey at Coalescex Learning, for free with our
                Free Master Classes across professional training courses.
              </p>

              <div className="pt-2">
                <Link
                  href="/courses"
                  className="group inline-flex items-center justify-center gap-2.5 rounded-[10px] bg-white hover:bg-[#EEF1F5] text-[#14213D] font-semibold px-7 py-3.5 text-[15px] transition-colors duration-200 w-full sm:w-auto"
                >
                  <span>Join Us</span>
                  <svg
                    className="w-4 h-4 fill-current transition-transform duration-200 group-hover:translate-x-1"
                    viewBox="0 0 448 512"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M313.941 216H12c-6.627 0-12 5.373-12 12v56c0 6.627 5.373 12 12 12h301.941v46.059c0 21.382 25.851 32.09 40.971 16.971l86.059-86.059c9.373-9.373 9.373-24.569 0-33.941l-86.059-86.059c-15.119-15.119-40.971-4.411-40.971 16.971V216z" />
                  </svg>
                </Link>
              </div>
            </div>

            {/* Right Column: Mascot photo */}
            <div className="md:col-span-5 flex justify-center md:justify-end">
              <div className="relative w-52 h-52 sm:w-64 sm:h-64 lg:w-72 lg:h-72 max-w-full rounded-[16px] overflow-hidden border-2 border-white/25">
                <Image
                  src="/images/home/masterclass-dog.jpg"
                  alt="Coalescex Master Classes with Mascot"
                  fill
                  sizes="(max-width: 768px) 80vw, 30vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
