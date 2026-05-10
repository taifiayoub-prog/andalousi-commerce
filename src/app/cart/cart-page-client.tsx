"use client";

import Link from "next/link";
import { useCart } from "@/components/cart-context";
import { getProductById, formatPrice, formatPriceAr } from "@/lib/products";

export function CartPageClient() {
  const { lines, setQuantity, removeItem, clear } = useCart();

  const totalCents = lines.reduce((sum, line) => {
    const p = getProductById(line.productId);
    if (!p) return sum;
    return sum + p.priceCents * line.quantity;
  }, 0);

  return (
    <div className="space-y-8" data-testid="cart-page">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#c9a227]">Andalousi</p>
        <h1 className="mt-2 font-display text-3xl text-white">العربة</h1>
      </div>
      {lines.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center gap-6 rounded-2xl border border-dashed border-white/10 py-20 text-center"
          data-testid="cart-empty"
        >
          <p className="max-w-sm text-sm text-zinc-400">العربة فارغة. ابدأ من المجموعة المختارة.</p>
          <Link
            href="/products"
            className="rounded-full bg-white px-8 py-3 text-sm font-semibold text-[#0a0c12]"
          >
            تصفّح المنتجات
          </Link>
        </div>
      ) : (
        <>
          <ul className="divide-y divide-white/[0.06] rounded-2xl border border-white/[0.06] bg-[#0a0c12]" data-testid="cart-lines">
            {lines.map((line) => {
              const p = getProductById(line.productId);
              if (!p) return null;
              return (
                <li key={line.productId} className="flex flex-wrap items-center gap-4 p-5">
                  <div
                    className={`h-20 w-16 shrink-0 rounded-xl bg-gradient-to-br ${p.visual}`}
                    aria-hidden
                  />
                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/products/${p.id}`}
                      className="font-display text-base text-white hover:text-[#e8d48b]"
                    >
                      {p.nameAr}
                    </Link>
                    <p className="mt-1 text-xs text-zinc-500">
                      {formatPriceAr(p.priceCents)} · <span className="tabular-nums">{formatPrice(p.priceCents)}</span>
                    </p>
                  </div>
                  <label className="flex items-center gap-2 text-xs text-zinc-400">
                    الكمية
                    <input
                      type="number"
                      min={1}
                      value={line.quantity}
                      onChange={(e) => setQuantity(line.productId, Number(e.target.value))}
                      data-testid={`cart-qty-${line.productId}`}
                      className="w-16 rounded-lg border border-white/10 bg-black/40 px-2 py-1.5 text-center text-sm text-white"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => removeItem(line.productId)}
                    className="text-xs font-medium text-red-400 hover:text-red-300"
                    data-testid={`cart-remove-${line.productId}`}
                  >
                    حذف
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="flex flex-col gap-4 border-t border-white/[0.06] pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-display text-xl text-white" data-testid="cart-total">
              المجموع:{" "}
              <span className="text-[#e8d48b] tabular-nums">{formatPrice(totalCents)}</span>
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => clear()}
                className="rounded-full border border-white/15 px-4 py-2 text-sm text-zinc-300 hover:bg-white/5"
                data-testid="cart-clear"
              >
                تفريغ العربة
              </button>
              <Link
                href="/checkout"
                className="rounded-full bg-gradient-to-l from-[#c9a227] to-[#8a7020] px-6 py-2 text-sm font-semibold text-[#0a0c12]"
                data-testid="cart-checkout-cta"
              >
                متابعة الدفع
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
