"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { formatPriceAr, getProductById } from "@/lib/products";

const FLASH_ID = "sku-2";

function useCountdown(target: number) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(t);
  }, []);
  return useMemo(() => {
    const s = Math.max(0, Math.floor((target - now) / 1000));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    return { h, m, s: sec, done: s <= 0 };
  }, [now, target]);
}

export function HomeFlash() {
  const reduce = useReducedMotion();
  const [end] = useState(() => Date.now() + 47 * 3600 * 1000 + 32 * 60 * 1000 + 18 * 1000);
  const { h, m, s, done } = useCountdown(end);
  const product = getProductById(FLASH_ID);

  if (!product) return null;

  return (
    <section className="relative overflow-hidden border-y border-[#c9a227]/20 bg-[#0a0c12]">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(105deg,rgba(201,162,39,0.07)_0%,transparent_45%,rgba(26,39,68,0.2)_100%)]" />
      <div className="relative mx-auto flex max-w-[1400px] flex-col gap-10 px-4 py-16 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-10">
        <div className="max-w-xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#e8d48b]">تخفيض لفترة محدودة</p>
          <h2 className="mt-3 font-display text-3xl text-white sm:text-4xl">ساعات على حقيبة تازة</h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            جلد كامل الحبّة، حجم 48 ساعة، جاهزة للسفر والعمل — بسعر يختفي مع انتهاء العداد.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {[
              { label: "ساعات", value: done ? "00" : String(h).padStart(2, "0") },
              { label: "دقائق", value: done ? "00" : String(m).padStart(2, "0") },
              { label: "ثوانٍ", value: done ? "00" : String(s).padStart(2, "0") },
            ].map((u) => (
              <div
                key={u.label}
                className="flex min-w-[4.5rem] flex-col items-center rounded-2xl border border-white/10 bg-black/30 px-4 py-3"
              >
                <span className="font-display text-2xl tabular-nums text-white">{u.value}</span>
                <span className="mt-1 text-[10px] uppercase tracking-wider text-zinc-500">{u.label}</span>
              </div>
            ))}
          </div>
        </div>
        <motion.div
          className="relative w-full max-w-sm overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#2c1810] to-[#0a0605] p-8 shadow-2xl"
          initial={reduce ? false : { opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xs text-[#c9a227]">القطعة المختارة</p>
          <p className="mt-2 font-display text-2xl text-white">{product.nameAr}</p>
          <p className="mt-4 font-display text-3xl text-[#e8d48b]">{formatPriceAr(product.priceCents)}</p>
          <Link
            href={`/products/${product.id}`}
            className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-white py-3 text-sm font-semibold text-[#0a0c12] transition hover:bg-[#f5f0e6]"
          >
            احجز قبل انتهاء العرض
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
