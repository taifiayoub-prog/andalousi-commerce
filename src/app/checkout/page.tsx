"use client";

import { FormEvent, useState } from "react";
import { useCart } from "@/components/cart-context";
import { getProductById, formatPrice } from "@/lib/products";
import { PageContainer } from "@/components/page-container";

export default function CheckoutPage() {
  const { lines, clear } = useCart();
  const [done, setDone] = useState(false);

  const totalCents = lines.reduce((sum, line) => {
    const p = getProductById(line.productId);
    if (!p) return sum;
    return sum + p.priceCents * line.quantity;
  }, 0);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const mode = process.env.NEXT_PUBLIC_PAYMENT_MODE ?? "sandbox";
    if (mode !== "sandbox") {
      return;
    }
    clear();
    setDone(true);
  }

  if (done) {
    return (
      <PageContainer>
        <div className="space-y-4 py-8" data-testid="checkout-success">
          <h1 className="font-display text-3xl text-white">شكراً لك</h1>
          <p className="text-sm text-zinc-400">تم تسجيل طلبك في وضع التجربة (sandbox).</p>
        </div>
      </PageContainer>
    );
  }

  if (lines.length === 0) {
    return (
      <PageContainer>
        <div data-testid="checkout-empty" className="py-8">
          <p className="text-zinc-400">العربة فارغة.</p>
        </div>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <div className="mx-auto max-w-lg space-y-6 py-4" data-testid="checkout-page">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#c9a227]">Andalousi</p>
          <h1 className="mt-2 font-display text-3xl text-white">إتمام الطلب</h1>
        </div>
        <p className="text-sm text-zinc-400">
          وضع تجريبي — لا يتم خصم أي مبلغ حقيقي. المجموع:{" "}
          <span data-testid="checkout-total" className="font-medium text-[#e8d48b] tabular-nums">
            {formatPrice(totalCents)}
          </span>
        </p>
        <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-white/[0.06] bg-[#0a0c12] p-6">
          <div>
            <label htmlFor="name" className="block text-xs font-medium text-zinc-400">
              الاسم الكامل
            </label>
            <input
              id="name"
              name="name"
              required
              data-testid="checkout-name"
              className="mt-2 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-2.5 text-sm text-white focus:border-[#c9a227]/40 focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="address" className="block text-xs font-medium text-zinc-400">
              العنوان
            </label>
            <input
              id="address"
              name="address"
              required
              data-testid="checkout-address"
              className="mt-2 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-2.5 text-sm text-white focus:border-[#c9a227]/40 focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="card" className="block text-xs font-medium text-zinc-400">
              البطاقة (sandbox)
            </label>
            <input
              id="card"
              name="card"
              placeholder="4242 4242 4242 4242"
              data-testid="checkout-card"
              className="mt-2 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-[#c9a227]/40 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            data-testid="checkout-submit"
            className="w-full rounded-full bg-gradient-to-l from-[#c9a227] to-[#8a7020] py-3 text-sm font-semibold text-[#0a0c12]"
          >
            دفع {formatPrice(totalCents)}
          </button>
        </form>
      </div>
    </PageContainer>
  );
}
