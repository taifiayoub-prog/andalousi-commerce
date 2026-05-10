"use client";

import { ProductTile } from "@/components/andalousi/product-tile";
import { PRODUCTS } from "@/lib/products";

export function HomeTrending() {
  const ordered = [...PRODUCTS].sort((a, b) => b.priceCents - a.priceCents);

  return (
    <section className="bg-[#05060a] px-4 py-20 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#c9a227]">ترند</p>
            <h2 className="mt-2 font-display text-3xl text-white sm:text-4xl">الأكثر اختياراً هذا الأسبوع</h2>
          </div>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ordered.map((p, i) => (
            <ProductTile key={p.id} product={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
