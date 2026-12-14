"use client";

import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api-client";
import type { Category, Course } from "@/types";

export default function CoursesPage() {
  const [categorySlug, setCategorySlug] = useState<string | undefined>();
  const [search, setSearch] = useState("");

  const { data: categoriesData } = useQuery({
    queryKey: ["categories"],
    queryFn: async () => (await api.get<{ categories: Category[] }>("/categories")).data,
  });

  const categories: Category[] = Array.isArray(categoriesData?.categories)
    ? categoriesData.categories
    : Array.isArray(categoriesData)
    ? (categoriesData as any)
    : [];

  const { data: coursesData, isLoading } = useQuery({
    queryKey: ["courses", categorySlug, search],
    queryFn: async () =>
      (
        await api.get<{ courses: Course[]; total: number }>("/courses", {
          params: { category: categorySlug, search: search || undefined },
        })
      ).data,
  });

  const visibleCourses = coursesData?.courses.filter((course) => !course.isDeleted) ?? [];

  return (
    <div className="bg-[#FAFBFD] min-h-screen">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Breadcrumb */}
        <nav className="mb-4 flex items-center gap-2 text-[13px] text-[#475569]">
          <Link href="/" className="text-[#5546D7] hover:underline font-medium">
            Home
          </Link>
          <span>/</span>
          <span className="text-[#14213D] font-medium">Courses</span>
        </nav>

        {/* Page Title */}
        <div className="mb-8 sm:mb-10 max-w-2xl">
          <h1 className="text-[32px] sm:text-[42px] font-extrabold text-[#14213D] tracking-[-0.02em] leading-[1.15]">
            Learn something that sticks.
          </h1>
          <p className="mt-2.5 text-[16px] text-[#475569] leading-relaxed">
            Courses built by working practitioners — with real assessments, not just checkboxes.
          </p>
        </div>

        {/* 2-Column Sidebar + Cards Grid (Page 6 Figma Layout) */}
        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8 items-start">
          {/* Left Filter Sidebar */}
          <aside className="rounded-[16px] border border-[#E2E8F0] bg-white p-5 space-y-5 lg:sticky lg:top-24">
            <div>
              <label htmlFor="course-search" className="block text-[13px] font-bold text-[#14213D] mb-2">
                Search
              </label>
              <input
                id="course-search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search courses…"
                className="w-full rounded-[8px] border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#14213D] placeholder:text-[#64748B] focus:border-[#5546D7] focus:outline-none"
              />
            </div>

            <div>
              <p className="block text-[13px] font-bold text-[#14213D] mb-2">
                Categories
              </p>
              <div className="flex flex-wrap lg:flex-col gap-1.5">
                <button
                  type="button"
                  onClick={() => setCategorySlug(undefined)}
                  className={`rounded-[8px] px-3 py-2 text-left text-sm font-medium transition-colors duration-150 cursor-pointer ${
                    !categorySlug
                      ? "bg-[#5546D7] text-white font-semibold"
                      : "bg-[#EEF1F5]/60 text-[#14213D] hover:bg-[#EEF1F5]"
                  }`}
                >
                  All
                </button>
                {categories.map((c: any) => (
                  <button
                    type="button"
                    key={c.id}
                    onClick={() => setCategorySlug(c.slug)}
                    className={`rounded-[8px] px-3 py-2 text-left text-sm font-medium transition-colors duration-150 cursor-pointer flex items-center justify-between gap-2 ${
                      categorySlug === c.slug
                        ? "bg-[#5546D7] text-white font-semibold"
                        : "bg-[#EEF1F5]/60 text-[#14213D] hover:bg-[#EEF1F5]"
                    }`}
                  >
                    <span className="truncate">{c.name}</span>
                    {c._count && (
                      <span
                        className={`text-xs ${
                          categorySlug === c.slug ? "text-white/80" : "text-[#64748B]"
                        }`}
                      >
                        ({c._count.courses})
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {(search || categorySlug) && (
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setCategorySlug(undefined);
                }}
                className="w-full rounded-[10px] border border-[#5546D7] bg-white px-4 py-2 text-sm font-semibold text-[#5546D7] hover:bg-[#5546D7]/5 transition-colors duration-150 cursor-pointer"
              >
                Clear filters
              </button>
            )}
          </aside>

          {/* Right Results Grid */}
          <div>
            {isLoading ? (
              <p className="text-[#475569] text-sm py-8">Loading courses…</p>
            ) : (
              <>
                <div className="mb-4 text-[14px] font-semibold text-[#14213D]">
                  {visibleCourses.length} {visibleCourses.length === 1 ? "course" : "courses"}
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {visibleCourses.map((course) => (
                    <Link
                      key={course.id}
                      href={`/courses/${course.slug}`}
                      className="group rounded-[16px] border border-[#E2E8F0] bg-white p-6 transition-all duration-200 hover:border-[#5546D7]/50 hover:shadow-md flex flex-col justify-between"
                    >
                      <div>
                        <span className="inline-block rounded-full bg-[#EEF1F5] px-3 py-1 text-[12px] font-semibold text-[#14213D]">
                          {course.category.name}
                        </span>
                        <h3 className="mt-3 text-[20px] font-bold leading-snug text-[#14213D] group-hover:text-[#5546D7] transition-colors">
                          {course.title}
                        </h3>
                        <p className="mt-2 line-clamp-2 text-[14px] text-[#475569] leading-relaxed">
                          {course.subtitle}
                        </p>
                      </div>

                      <div className="mt-5 pt-4 border-t border-[#EEF1F5] flex items-center justify-between text-sm">
                        <span className="text-[#475569] text-[13px]">
                          {course.instructor.firstName} {course.instructor.lastName}
                        </span>
                        <span className="font-mono font-semibold text-[#14213D]">
                          {course.discountPrice ? (
                            <>
                              <span className="text-[#64748B] line-through text-xs mr-1.5">
                                ₹{course.price}
                              </span>
                              <span className="text-[#0A6B61]">₹{course.discountPrice}</span>
                            </>
                          ) : (
                            `₹${course.price}`
                          )}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>

                {coursesData && visibleCourses.length === 0 && (
                  <div className="rounded-[16px] border border-dashed border-[#CBD5E1] bg-white p-10 text-center">
                    <p className="text-sm text-[#475569]">
                      No courses match yet. Try a different search or category.
                    </p>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
