"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { api } from "@/lib/api-client";
import { ProgressRing } from "@/components/ProgressRing";
import type { DashboardEntry } from "@/types";

export default function DashboardPage() {
  const { data, isLoading } = useQuery({
    queryKey: ["dashboard"],
    queryFn: async () => (await api.get<{ dashboard: DashboardEntry[] }>("/progress/dashboard")).data.dashboard,
  });

  if (isLoading) return <p className="text-[#475569]">Loading your courses…</p>;

  if (!data || data.length === 0) {
    return (
      <div className="rounded-[16px] border border-[#E2E8F0] bg-white p-10 text-center">
        <p className="text-[#475569]">You haven't enrolled in any courses yet.</p>
        <Link href="/courses" className="mt-4 inline-block rounded-[10px] bg-[#5546D7] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#4638C2] transition-colors">
          Browse the catalog
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="mb-6 text-[28px] font-extrabold text-[#14213D]">My Learning</h1>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {data.map((entry) => (
          <Link
            key={entry.course.id}
            href={`/dashboard/${entry.course.slug}`}
            className="flex items-center gap-4 rounded-[16px] border border-[#E2E8F0] bg-white p-5 hover:border-[#5546D7]/50 hover:shadow-md transition-all duration-200"
          >
            <ProgressRing percent={entry.progressPercent} />
            <div>
              <h3 className="font-bold text-[#14213D] text-lg">{entry.course.title}</h3>
              <p className="text-sm text-[#475569]">
                {entry.completedLessons} / {entry.totalLessons} lessons complete
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
