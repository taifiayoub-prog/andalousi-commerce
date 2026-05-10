"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState, useTransition } from "react";
import { PRODUCTS, formatPrice, formatPriceAr, type Product, type ProductCategory } from "@/lib/products";
import { CATEGORY_OPTIONS, categoryFromParam } from "@/lib/category-meta";

function filterProducts(list: Product[], query: string, category: ProductCategory | "all"): Product[] {
  const q = query.trim().toLowerCase();
  return list.filter((p) => {
    const catOk = category === "all" || p.category === category;
    const hay = `${p.searchText} ${p.name} ${p.nameAr}`.toLowerCase();
    const nameOk = !q || hay.includes(q);
    return catOk && nameOk;
  });
}

export function ProductsClient() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState("");
  const [, startTransition] = useTransition();

  const category = categoryFromParam(searchParams.get("category"));

  const filtered = useMemo(() => filterProducts(PRODUCTS, query, category), [query, category]);

  function setCategoryParam(next: ProductCategory | "all") {
    startTransition(() => {
      const params = new URLSearchParams(searchParams.toString());
      if (next === "all") params.delete("category");
      else params.set("category", next);
      const qs = params.toString();
      const url = qs ? `${pathname}?${qs}` : pathname;
      router.replace(url, { scroll: false });
    });
  }

  return (
    <div className="space-y-10" data-testid="products-page">
      <div className="space-y-2">
        <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#c9a227]">Andalousi</p>
        <h1 className="font-display text-3xl text-white sm:text-4xl">المجموعة</h1>
        <p className="max-w-xl text-sm leading-relaxed text-zinc-500">
          قطع مختارة بعناية — عرض بالدرهم (MAD) مع الدفع عند الاستلام عند التفعيل الكامل للمتجر.
        </p>
        <Link
          href="/"
          className="inline-block text-xs font-medium text-[#e8d48b] hover:text-white"
        >
          ← العودة للرئيسية
        </Link>
      </div>

      <div className="flex flex-col gap-4 rounded-2xl border border-white/[0.06] bg-[#0a0c12] p-4 sm:flex-row sm:items-end sm:p-5">
        <div className="flex-1">
          <label htmlFor="search" className="block text-xs font-medium text-zinc-400">
            بحث
          </label>
          <input
            id="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onInput={(e) => setQuery(e.currentTarget.value)}
            placeholder="اسم، وصف، أو مادة…"
            data-testid="product-search"
            className="mt-2 w-full max-w-md rounded-xl border border-white/10 bg-black/30 px-4 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-[#c9a227]/40 focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="category" className="block text-xs font-medium text-zinc-400">
            التصنيف
          </label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategoryParam(e.target.value as ProductCategory | "all")}
            data-testid="product-category-filter"
            className="mt-2 rounded-xl border border-white/10 bg-black/30 px-4 py-2.5 text-sm text-white focus:border-[#c9a227]/40 focus:outline-none"
          >
            {CATEGORY_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.labelAr} — {o.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" data-testid="product-list">
        {filtered.map((p) => (
          <li
            key={p.id}
            className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.06] bg-[#0a0c12] transition hover:border-[#c9a227]/25"
            data-testid={`product-card-${p.id}`}
          >
            <Link href={`/products/${p.id}`} className="relative block aspect-[5/4] overflow-hidden">
              <div className={`absolute inset-0 bg-gradient-to-br opacity-95 transition duration-500 group-hover:scale-105 ${p.visual}`} />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.1),transparent_50%)]" />
            </Link>
            <div className="flex flex-1 flex-col gap-2 p-5">
              <h2 className="font-display text-lg text-white">
                <Link href={`/products/${p.id}`}>{p.nameAr}</Link>
              </h2>
              <p className="line-clamp-2 text-xs leading-relaxed text-zinc-500">{p.descriptionAr}</p>
              <div className="mt-auto flex items-center justify-between border-t border-white/[0.06] pt-4">
                <p className="text-sm text-zinc-500" data-testid={`product-price-${p.id}`}>
                  <span className="sr-only">السعر </span>
                  <span className="font-display text-lg text-[#e8d48b]">{formatPriceAr(p.priceCents)}</span>
                  <span className="mx-1 text-zinc-600">·</span>
                  <span className="tabular-nums">{formatPrice(p.priceCents)}</span>
                </p>
                <Link
                  href={`/products/${p.id}`}
                  className="rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold text-white transition hover:border-[#c9a227]/50"
                >
                  تفاصيل
                </Link>
              </div>
            </div>
          </li>
        ))}
      </ul>
      {filtered.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-white/10 py-16 text-center"
          data-testid="product-empty"
        >
          <p className="text-sm text-zinc-400">لا توجد نتائج مطابقة للبحث أو التصنيف.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategoryParam("all");
            }}
            className="rounded-full border border-[#c9a227]/40 px-5 py-2 text-xs font-semibold text-[#e8d48b]"
          >
            إعادة ضبط الفلاتر
          </button>
        </div>
      ) : null}
    </div>
  );
}
