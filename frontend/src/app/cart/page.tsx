"use client";

import { useEffect, useRef, useState } from "react";
import { useCart } from "@/lib/cart-context";
import { api } from "@/lib/api-client";
import Link from "next/link";

export default function CartPage() {
  const { items, total, refresh, removeFromCart } = useCart();
  const [checkingOut, setCheckingOut] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [payuParams, setPayuParams] = useState<Record<string, string> | null>(null);

  useEffect(() => {
    refresh();
  }, [refresh]);

  useEffect(() => {
    // Auto-submit the PayU form once params are set — PayU requires a real POST redirect.
    if (payuParams && formRef.current) formRef.current.submit();
  }, [payuParams]);

  async function handleCheckout() {
    setError(null);
    setCheckingOut(true);
    try {
      const { data } = await api.post("/orders/checkout");
      setPayuParams(data.payuParams);
    } catch (e: any) {
      setError(e?.response?.data?.error?.message ?? "Checkout failed.");
      setCheckingOut(false);
    }
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <div className="rounded-[16px] border border-[#E2E8F0] bg-white p-10">
          <p className="text-[#475569]">Your cart is empty.</p>
          <Link href="/courses" className="mt-4 inline-block rounded-[10px] bg-[#5546D7] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#4638C2] transition-colors">
            Browse courses
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 py-12">
      <h1 className="mb-6 text-[28px] font-extrabold text-[#14213D]">Your cart</h1>
      <div className="divide-y divide-[#EEF1F5] rounded-[16px] border border-[#E2E8F0] bg-white overflow-hidden">
        {items.map((item) => (
          <div key={item.id} className="flex items-center justify-between p-5">
            <div>
              <p className="font-bold text-[#14213D]">{item.course.title}</p>
              <p className="text-sm text-[#475569]">{item.course.category.name}</p>
            </div>
            <div className="flex items-center gap-4">
              <span className="font-mono font-semibold text-[#14213D]">₹{item.course.discountPrice ?? item.course.price}</span>
              <button
                onClick={() => removeFromCart(item.course.id)}
                className="text-sm font-medium text-[#475569] hover:text-[#A5251B] cursor-pointer"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between rounded-[12px] bg-[#EEF1F5] px-5 py-4">
        <span className="text-base font-bold text-[#14213D]">Total</span>
        <span className="font-mono text-lg font-extrabold text-[#14213D]">₹{total.toFixed(2)}</span>
      </div>

      {error && <p className="mt-3 text-sm font-medium text-[#A5251B]">{error}</p>}

      <button
        onClick={handleCheckout}
        disabled={checkingOut}
        className="mt-6 w-full rounded-[10px] bg-[#5546D7] py-3.5 text-sm font-semibold text-white hover:bg-[#4638C2] active:bg-[#392CA6] disabled:opacity-50 transition-colors cursor-pointer"
      >
        {checkingOut ? "Redirecting to PayU…" : "Checkout with PayU"}
      </button>

      {/* Hidden auto-submitting form — PayU requires a browser POST to its hosted checkout */}
      {payuParams && (
        <form ref={formRef} action={payuParams.action} method="POST" className="hidden">
          {Object.entries(payuParams)
            .filter(([key]) => key !== "action")
            .map(([key, value]) => (
              <input key={key} type="hidden" name={key} value={value} />
            ))}
        </form>
      )}
    </div>
  );
}
