"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import ReCAPTCHA from "react-google-recaptcha";
import { useAuth } from "@/lib/auth-context";

const RECAPTCHA_SITE_KEY =
  process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY ||
  (typeof window !== "undefined" &&
  (window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1" ||
    window.location.hostname.endsWith(".local"))
    ? "6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI"
    : "6Lc9LhAuAAAAAKaT8xBl2lyq3xHLtHFRcbKhDvUa");

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  
  const recaptchaRef = useRef<ReCAPTCHA>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!captchaToken) {
      setError("Please complete the reCAPTCHA verification.");
      return;
    }

    setLoading(true);
    try {
      await login(email, password);
      

      router.push("/dashboard");
    } catch (err: any) {
      setError(err?.response?.data?.error?.message ?? "Sign in failed.");
      recaptchaRef.current?.reset();
      setCaptchaToken(null);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-[#FAFBFD] min-h-[calc(100vh-160px)] px-4 py-12 sm:py-16">
      <div className="mx-auto max-w-md rounded-[16px] border border-[#E2E8F0] bg-white p-6 sm:p-8 shadow-xs">
        <h1 className="mb-6 text-[28px] font-extrabold text-[#14213D] tracking-tight">Sign in</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-[#14213D]">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-[8px] border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#14213D] focus:border-[#5546D7] focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-[#14213D]">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-[8px] border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#14213D] focus:border-[#5546D7] focus:outline-none"
            />
          </div>

          {/* reCAPTCHA v2 Widget */}
          <div className="flex justify-center pt-1">
            <ReCAPTCHA
              ref={recaptchaRef}
              sitekey={RECAPTCHA_SITE_KEY}
              onChange={(token) => setCaptchaToken(token)}
              onExpired={() => setCaptchaToken(null)}
            />
          </div>

          {error && <p className="text-sm font-medium text-[#A5251B]">{error}</p>}
          <button
            type="submit"
            disabled={loading || !captchaToken}
            className="w-full rounded-[10px] bg-[#5546D7] py-3 text-sm font-semibold text-white hover:bg-[#4638C2] active:bg-[#392CA6] disabled:opacity-50 transition-colors cursor-pointer"
          >
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </form>
        <p className="mt-5 text-sm text-[#475569]">
          No account?{" "}
          <Link href="/register" className="font-semibold text-[#5546D7] hover:underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}