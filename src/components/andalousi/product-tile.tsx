"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type { Product } from "@/lib/products";
import { formatPriceAr } from "@/lib/products";
import { useStorefrontUI } from "@/components/storefront-ui";

type Props = {
  product: Product;
  index?: number;
  testId?: string;
};

export function ProductTile({ product, index = 0, testId }: Props) {
  const reduce = useReducedMotion();
  const { setPreviewId } = useStorefrontUI();

  return (
    <motion.article
      layout
      initial={reduce ? false : { opacity: 0, y: 16 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.06] bg-[#0c0f18]"
      data-testid={testId}
    >
      <Link href={`/products/${product.id}`} className="relative block aspect-[4/5] overflow-hidden">
        <div
          className={`absolute inset-0 bg-gradient-to-br opacity-90 transition duration-700 group-hover:scale-105 group-hover:opacity-100 ${product.visual}`}
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.12),transparent_55%)]" />
        {product.badge ? (
          <span className="absolute end-3 top-3 rounded-full border border-[#c9a227]/40 bg-black/50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#e8d48b] backdrop-blur-sm">
            {product.badge}
          </span>
        ) : null}
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div>
          <h3 className="font-display text-base leading-snug text-white">{product.nameAr}</h3>
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-zinc-500">{product.descriptionAr}</p>
        </div>
        <div className="mt-auto flex items-end justify-between gap-2 border-t border-white/[0.06] pt-3">
          <p className="font-display text-lg text-[#e8d48b]">{formatPriceAr(product.priceCents)}</p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setPreviewId(product.id)}
              className="rounded-full border border-white/15 px-3 py-1.5 text-[11px] font-medium text-zinc-300 transition hover:border-[#c9a227]/50 hover:text-white"
            >
              نظرة
            </button>
            <Link
              href={`/products/${product.id}`}
              className="rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-white transition hover:bg-white/15"
            >
              التفاصيل
            </Link>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
