import { RequireRole } from "@/components/RequireRole";

export default function InstructorLayout({ children }: { children: React.ReactNode }) {
  return (
    <RequireRole role="INSTRUCTOR">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8 py-10">{children}</div>
    </RequireRole>
  );
}
