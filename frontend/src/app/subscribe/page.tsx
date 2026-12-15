"use client";

import Link from "next/link";
import { SubscriptionForm } from "@/components/SubscriptionForm";

export default function SubscribePage() {
  return (
    <div className="bg-[#FAFBFD] min-h-[calc(100vh-160px)] py-12 sm:py-[72px] px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Info Column (Page 11 Figma 2-Column Form Layout) */}
        <div className="lg:col-span-5 space-y-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5546D7] hover:underline uppercase tracking-wider transition"
          >
            ← Back to Home
          </Link>

          <h1 className="text-[32px] sm:text-[40px] font-extrabold text-[#14213D] tracking-[-0.02em] leading-[1.15]">
            Subscribe to our Newsletter
          </h1>

          <p className="text-[16px] text-[#475569] leading-[1.6]">
            Get the latest educational insights, free course updates, masterclass notifications, and career advancement tips delivered to your inbox.
          </p>

          <div className="rounded-[16px] bg-[#EEF1F5] p-5 space-y-3 text-sm text-[#14213D]">
            <div className="flex items-center gap-2.5">
              <span className="text-[#0A6B61] font-bold">✓</span>
              <span>Weekly Curated Topics</span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="text-[#0A6B61] font-bold">✓</span>
              <span>Free Masterclasses</span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="text-[#0A6B61] font-bold">✓</span>
              <span>No Spam Guarantee</span>
            </div>
          </div>
        </div>

        {/* Right Form Card */}
        <div className="lg:col-span-7 rounded-[16px] border border-[#E2E8F0] bg-white p-6 sm:p-10 shadow-xs">
          <div className="mb-6 space-y-1.5">
            <h2 className="text-[22px] font-bold text-[#14213D]">Join our Learning Community</h2>
            <p className="text-sm text-[#475569]">
              We respect your privacy. Unsubscribe at any time with a single click.
            </p>
          </div>

          <SubscriptionForm />
        </div>
      </div>
    </div>
  );
}
