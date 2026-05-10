"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useCart } from "@/components/cart-context";
import { useStorefrontUI } from "@/components/storefront-ui";
import { formatPriceAr, getProductById } from "@/lib/products";

export function ProductQuickPreview() {
  const { previewId, setPreviewId } = useStorefrontUI();
  const { addItem } = useCart();
  const reduce = useReducedMotion();
  const product = previewId ? getProductById(previewId) : undefined;

  return (
    <AnimatePresence>
      {product ? (
        <>
          <motion.button
            type="button"
            className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-sm"
            aria-label="إغلاق"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewId(null)}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            className="fixed left-1/2 top-1/2 z-[90] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-3xl border border-white/10 bg-[#0a0c12] shadow-2xl"
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
            transition={{ type: "spring", damping: 26, stiffness: 320 }}
          >
            <div className={`relative aspect-[16/10] bg-gradient-to-br ${product.visual}`}>
              <button
                type="button"
                onClick={() => setPreviewId(null)}
                className="absolute end-3 top-3 rounded-full bg-black/40 p-2 text-white backdrop-blur-md"
              >
                <span className="sr-only">إغلاق</span>✕
              </button>
            </div>
            <div className="space-y-3 p-6">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#c9a227]">
                  Andalousi
                </p>
                <h2 className="mt-1 font-display text-xl text-white">{product.nameAr}</h2>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{product.descriptionAr}</p>
              </div>
              <p className="font-display text-2xl text-[#e8d48b]">{formatPriceAr(product.priceCents)}</p>
              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    addItem(product.id, 1);
                    setPreviewId(null);
                  }}
                  className="flex-1 min-w-[140px] rounded-full bg-gradient-to-l from-[#c9a227] to-[#8a7020] py-3 text-sm font-semibold text-[#0a0c12]"
                >
                  أضف للعربة
                </button>
                <Link
                  href={`/products/${product.id}`}
                  onClick={() => setPreviewId(null)}
                  className="flex-1 min-w-[140px] rounded-full border border-white/15 py-3 text-center text-sm font-medium text-white"
                >
                  الصفحة الكاملة
                </Link>
              </div>
              <p className="text-center text-[11px] text-zinc-500">الدفع عند الاستلام · توصيل سريع</p>
            </div>
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>
  );
}
