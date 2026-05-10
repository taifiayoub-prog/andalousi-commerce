"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

export function HomeHero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative min-h-[92vh] overflow-hidden bg-[#05060a]">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -start-[20%] top-0 h-[85vh] w-[70vw] rounded-[100%] bg-[radial-gradient(ellipse_at_center,rgba(201,162,39,0.14),transparent_65%)] blur-3xl" />
        <div className="absolute -end-[10%] bottom-0 h-[60vh] w-[55vw] rounded-[100%] bg-[radial-gradient(ellipse_at_center,rgba(26,39,68,0.5),transparent_60%)] blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,6,10,0.2)_0%,#05060a_88%)]" />
      </div>

      <div className="relative mx-auto flex min-h-[92vh] max-w-[1400px] flex-col justify-end px-4 pb-28 pt-32 sm:px-6 sm:pb-32 lg:flex-row lg:items-end lg:justify-between lg:px-10 lg:pb-24">
        <div className="max-w-2xl lg:pb-4">
          <motion.p
            className="text-[11px] font-semibold uppercase tracking-[0.4em] text-[#c9a227]"
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            خريف · 2026
          </motion.p>
          <motion.h1
            className="mt-4 font-display text-[clamp(2.5rem,6vw,4.25rem)] leading-[1.05] tracking-tight text-white"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05 }}
          >
            أناقة مغربية
            <span className="block text-zinc-500">بلمسة معاصرة</span>
          </motion.h1>
          <motion.p
            className="mt-6 max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
          >
            قطع مختارة، جودة ملموسة، والدفع عند الاستلام في جميع أنحاء المغرب. تجربة تسوّق هادئة
            تليق بالمنزل.
          </motion.p>
          <motion.div
            className="mt-10 flex flex-wrap gap-3"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
          >
            <Link
              href="/products"
              data-testid="home-cta-products"
              className="inline-flex min-h-[48px] min-w-[160px] items-center justify-center rounded-full bg-gradient-to-l from-[#c9a227] to-[#8a7020] px-8 text-sm font-semibold text-[#0a0c12] shadow-lg shadow-[#c9a227]/25 transition hover:brightness-105"
            >
              تسوّق المجموعة
            </Link>
            <Link
              href="/products?category=apparel"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-white/15 px-8 text-sm font-medium text-white transition hover:border-[#c9a227]/40 hover:bg-white/[0.04]"
            >
              أزياء الحرير
            </Link>
          </motion.div>
        </div>

        <motion.div
          className="relative mt-16 hidden w-full max-w-md self-end lg:mt-0 lg:block"
          initial={reduce ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.2 }}
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/[0.08] shadow-2xl shadow-black/50">
            <div className="absolute inset-0 bg-gradient-to-br from-[#1a2744] via-[#0d1526] to-[#050810]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(201,162,39,0.15),transparent_45%)]" />
            <div className="absolute inset-0 flex flex-col justify-end p-8">
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#c9a227]">مختارات المحرر</p>
              <p className="mt-2 font-display text-2xl text-white">جيتي أطلس ليلي</p>
              <p className="mt-2 text-sm text-zinc-400">حرير · حرف يدوي · طبعة محدودة</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
