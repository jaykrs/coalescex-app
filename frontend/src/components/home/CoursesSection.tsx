import React from "react";
import Link from "next/link";
import { COURSE_CARDS } from "@/data/home-data";

export function CoursesSection() {
  return (
    <section className="py-14 sm:py-[72px] bg-[#EEF1F5]">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-10 sm:mb-12">
          <div>
            <span className="inline-block rounded-full bg-[#FFC857] px-3 py-1 text-[12px] font-bold text-[#14213D] mb-3">
              Curated Programs
            </span>
            <h2 className="text-[26px] sm:text-[36px] font-bold text-[#14213D] tracking-[-0.02em]">
              Courses Tailored to your Learning Goals
            </h2>
          </div>
        </div>

        {/* 8 Course Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {COURSE_CARDS.map((course) => (
            <Link
              key={course.id}
              href={course.href}
              className="group bg-white rounded-[16px] p-6 border border-[#E2E8F0] hover:border-[#5546D7]/50 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="w-12 h-12 rounded-[12px] bg-[#EEF1F5] flex items-center justify-center shrink-0 p-2.5 text-[#14213D] group-hover:text-[#5546D7] group-hover:bg-[#5546D7]/10 transition-colors duration-200">
                    <div
                      className="w-full h-full flex items-center justify-center [&>svg]:w-full [&>svg]:h-full [&>svg]:fill-current"
                      dangerouslySetInnerHTML={{ __html: course.svg }}
                    />
                  </div>
                </div>

                <h3 className="text-[20px] font-bold text-[#14213D] group-hover:text-[#5546D7] transition-colors mb-2 tracking-[-0.01em] leading-snug">
                  {course.title}
                </h3>

                <p className="text-[14px] sm:text-[15px] text-[#475569] leading-[1.55] font-normal">
                  {course.desc}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-[#EEF1F5] flex items-center gap-1.5 text-[14px] font-semibold text-[#5546D7] group-hover:text-[#4638C2] transition-colors">
                <span>View Course</span>
                <svg
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
