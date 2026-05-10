"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useCart } from "@/components/cart-context";
import { useStorefrontUI } from "@/components/storefront-ui";
import { formatPrice, getProductById } from "@/lib/products";

export function CartDrawer() {
  const { cartOpen, setCartOpen } = useStorefrontUI();
  const { lines, setQuantity, removeItem } = useCart();

  const total = lines.reduce((sum, line) => {
    const p = getProductById(line.productId);
    return p ? sum + p.priceCents * line.quantity : sum;
  }, 0);

  return (
    <AnimatePresence>
      {cartOpen ? (
        <>
          <motion.button
            type="button"
            aria-label="إغلاق السلة"
            className="fixed inset-0 z-[60] bg-black/55 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setCartOpen(false)}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-drawer-title"
            className="fixed inset-y-0 right-0 z-[70] flex w-full max-w-md flex-col border-l border-white/10 bg-[#0a0c12] shadow-2xl shadow-black/40"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 320 }}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <h2 id="cart-drawer-title" className="font-display text-lg tracking-tight text-white">
                العربة
              </h2>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="rounded-full p-2 text-zinc-400 transition hover:bg-white/5 hover:text-white"
              >
                <span className="sr-only">إغلاق</span>
                <CloseIcon />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {lines.length === 0 ? (
                <div className="flex flex-col items-center justify-center gap-4 py-16 text-center">
                  <p className="text-sm text-zinc-400">العربة فارغة حالياً.</p>
                  <Link
                    href="/products"
                    onClick={() => setCartOpen(false)}
                    className="rounded-full border border-[#c9a227]/50 bg-[#c9a227]/10 px-5 py-2 text-sm font-medium text-[#e8d48b] transition hover:bg-[#c9a227]/20"
                  >
                    اكتشف المجموعة
                  </Link>
                </div>
              ) : (
                <ul className="space-y-4">
                  {lines.map((line) => {
                    const p = getProductById(line.productId);
                    if (!p) return null;
                    return (
                      <li
                        key={line.productId}
                        className="flex gap-4 rounded-2xl border border-white/5 bg-white/[0.03] p-3"
                      >
                        <div
                          className={`relative h-20 w-16 shrink-0 overflow-hidden rounded-xl bg-gradient-to-br ${p.visual}`}
                          aria-hidden
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium text-white">{p.nameAr}</p>
                          <p className="mt-0.5 text-xs text-zinc-500">{formatPrice(p.priceCents)}</p>
                          <div className="mt-2 flex items-center gap-2">
                            <label className="sr-only" htmlFor={`qty-${line.productId}`}>
                              الكمية
                            </label>
                            <input
                              id={`qty-${line.productId}`}
                              type="number"
                              min={1}
                              value={line.quantity}
                              onChange={(e) =>
                                setQuantity(line.productId, Number(e.target.value) || 1)
                              }
                              data-testid={`cart-qty-${line.productId}`}
                              className="w-14 rounded-lg border border-white/10 bg-black/40 px-2 py-1 text-center text-xs text-white"
                            />
                            <button
                              type="button"
                              onClick={() => removeItem(line.productId)}
                              data-testid={`cart-remove-${line.productId}`}
                              className="text-xs text-red-400/90 hover:text-red-300"
                            >
                              حذف
                            </button>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {lines.length > 0 ? (
              <div className="border-t border-white/10 px-5 py-4">
                <p className="mb-3 flex items-center justify-between text-sm text-zinc-400">
                  <span>المجموع</span>
                  <span className="font-display text-lg text-white" data-testid="cart-drawer-total">
                    {formatPrice(total)}
                  </span>
                </p>
                <div className="flex flex-col gap-2">
                  <Link
                    href="/cart"
                    onClick={() => setCartOpen(false)}
                    className="rounded-full border border-white/15 py-3 text-center text-sm font-medium text-white transition hover:bg-white/5"
                  >
                    مراجعة العربة
                  </Link>
                  <Link
                    href="/checkout"
                    onClick={() => setCartOpen(false)}
                    className="rounded-full bg-gradient-to-l from-[#c9a227] to-[#8a7020] py-3 text-center text-sm font-semibold text-[#0a0c12] shadow-lg shadow-[#c9a227]/20"
                    data-testid="cart-drawer-checkout"
                  >
                    إتمام الطلب
                  </Link>
                </div>
                <p className="mt-3 text-center text-[11px] leading-relaxed text-zinc-500">
                  الدفع عند الاستلام متاح في المغرب. لا يُخصم أي مبلغ قبل التأكيد.
                </p>
              </div>
            ) : null}
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}

function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M6 6l12 12M18 6L6 18"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
