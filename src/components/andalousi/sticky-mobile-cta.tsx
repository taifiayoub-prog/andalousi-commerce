"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export function StickyMobileCta() {
  return (
    <motion.div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#07090f]/95 px-4 py-3 backdrop-blur-xl md:hidden rtl:text-right"
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.6, duration: 0.35 }}
    >
      <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#c9a227]">Andalousi</p>
          <p className="text-sm text-white">تسوّق مع الدفع عند الاستلام</p>
        </div>
        <Link
          href="/products"
          className="shrink-0 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#0a0c12] shadow-md transition hover:bg-[#f5f0e6]"
        >
          المجموعة
        </Link>
      </div>
    </motion.div>
  );
}
