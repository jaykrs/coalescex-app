"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { RequireRole } from "@/components/RequireRole";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const navLinks = [
    { href: "/admin", label: "Overview & Courses" },
    { href: "/admin/blogs", label: "Blog Management" },
    { href: "/admin/subscriptions", label: "Email Subscriptions" },
  ];

  return (
    <RequireRole role="ADMIN">
      <div className="bg-[#FAFBFD] min-h-[calc(100vh-160px)]">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-[16px] bg-[#14213D] p-5 sm:p-6 text-white">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Admin Dashboard</h1>
              <p className="text-xs sm:text-sm text-[#CBD5E1] mt-1">
                Manage platform courses, blog publications, and newsletter subscribers.
              </p>
            </div>
            <nav className="flex flex-wrap items-center gap-2">
              {navLinks.map((link) => {
                const isActive =
                  link.href === "/admin"
                    ? pathname === "/admin"
                    : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`rounded-[10px] px-3.5 py-2 text-xs sm:text-sm font-semibold transition ${
                      isActive
                        ? "bg-[#5546D7] text-white"
                        : "bg-white/10 text-[#E2E8F0] hover:bg-white/15 hover:text-white"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>
          {children}
        </div>
      </div>
    </RequireRole>
  );
}
