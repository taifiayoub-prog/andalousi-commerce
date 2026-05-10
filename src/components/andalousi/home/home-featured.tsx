"use client";

import { ProductTile } from "@/components/andalousi/product-tile";
import { PRODUCTS } from "@/lib/products";

export function HomeFeatured() {
  return (
    <section className="border-t border-white/[0.06] bg-[#07090f] px-4 py-20 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#c9a227]">مميز</p>
            <h2 className="mt-2 font-display text-3xl text-white sm:text-4xl">قطع تليق بالمناسبة</h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-zinc-500">
            ثلاث قطع تأسيسية من المخزون الحالي — جاهزة للشحن مع التوصيل والدفع عند الاستلام.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((p, i) => (
            <ProductTile key={p.id} product={p} index={i} testId={i === 0 ? "home-featured-primary" : undefined} />
          ))}
        </div>
      </div>
    </section>
  );
}
