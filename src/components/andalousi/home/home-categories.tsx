"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

const tiles = [
  {
    href: "/products?category=apparel",
    title: "أزياء",
    subtitle: "حرير · قطن مصري",
    gradient: "from-[#1e2a45] to-[#0a0e18]",
  },
  {
    href: "/products?category=bags",
    title: "حقائب",
    subtitle: "جلد · نزهات حضرية",
    gradient: "from-[#2c1810] to-[#0d0806]",
  },
  {
    href: "/products?category=home",
    title: "المنزل",
    subtitle: "خزف · إضاءة ناعمة",
    gradient: "from-[#2a2a32] to-[#0c0c10]",
  },
  {
    href: "/products",
    title: "الكل",
    subtitle: "المجموعة الكاملة",
    gradient: "from-[#1a2744] via-[#151220] to-[#08060a]",
  },
];

export function HomeCategories() {
  const reduce = useReducedMotion();

  return (
    <section className="bg-[#05060a] px-4 py-20 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-[1400px]">
        <h2 className="font-display text-3xl text-white sm:text-4xl">تصفّح حسب الفضاء</h2>
        <p className="mt-3 max-w-lg text-sm text-zinc-500">
          تصنيفات واضحة لتجد بسرعة ما يناسب خزانتك أو منزلك.
        </p>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tiles.map((tile, i) => (
            <motion.div
              key={tile.href + tile.title}
              initial={reduce ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
            >
              <Link
                href={tile.href}
                className={`group relative flex min-h-[200px] flex-col justify-end overflow-hidden rounded-2xl border border-white/[0.06] bg-gradient-to-br p-6 transition hover:border-[#c9a227]/30 ${tile.gradient}`}
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_55%)] opacity-0 transition group-hover:opacity-100" />
                <p className="relative font-display text-xl text-white">{tile.title}</p>
                <p className="relative mt-1 text-xs text-zinc-400">{tile.subtitle}</p>
                <span className="relative mt-4 inline-flex text-[11px] font-semibold text-[#e8d48b]">
                  اكتشف ←
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
