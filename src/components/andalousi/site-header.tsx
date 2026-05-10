"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CartBadge } from "@/components/cart-badge";
import { useStorefrontUI } from "@/components/storefront-ui";

const nav = [
  { href: "/products", label: "المجموعة" },
  { href: "/products?category=apparel", label: "أزياء" },
  { href: "/products?category=bags", label: "حقائب" },
  { href: "/products?category=home", label: "منزل" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { setCartOpen } = useStorefrontUI();
  const reduce = useReducedMotion();

  return (
    <header
      className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#07090f]/85 backdrop-blur-xl"
      data-testid="site-header"
    >
      <div className="mx-auto flex h-[4.25rem] max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-lg border border-white/10 text-white md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
            data-testid="mobile-menu-toggle"
          >
            <span className="h-0.5 w-5 rounded-full bg-current" />
            <span className="h-0.5 w-5 rounded-full bg-current" />
            <span className="h-0.5 w-4 rounded-full bg-current opacity-70" />
          </button>
          <Link href="/" className="group flex flex-col leading-none">
            <span className="font-display text-xl tracking-[0.02em] text-white transition group-hover:text-[#e8d48b] sm:text-2xl">
              Andalousi
            </span>
            <span className="mt-0.5 text-[9px] font-medium uppercase tracking-[0.35em] text-[#c9a227]/90">
              Maison · Maroc
            </span>
          </Link>
        </div>

        <nav className="hidden items-center gap-8 md:flex" aria-label="التنقل الرئيسي">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-zinc-400 transition hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/login"
            className="hidden rounded-full border border-white/10 px-4 py-2 text-xs font-semibold text-zinc-300 transition hover:border-[#c9a227]/40 hover:text-white sm:inline-block"
          >
            الحساب
          </Link>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="relative flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-sm font-medium text-white transition hover:border-[#c9a227]/40 hover:bg-white/[0.07]"
            aria-label="فتح العربة"
            data-testid="header-cart-button"
          >
            <BagIcon />
            <span className="hidden sm:inline">العربة</span>
            <CartBadge />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <>
            <motion.button
              type="button"
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
              aria-label="إغلاق القائمة"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.nav
              id="mobile-nav"
              className="fixed inset-y-0 start-0 z-50 flex w-[min(100%,20rem)] flex-col border-e border-white/10 bg-[#07090f] p-6 shadow-2xl md:hidden"
              initial={reduce ? { x: "-100%" } : { x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 320 }}
            >
              <p className="mb-6 font-display text-lg text-white">القائمة</p>
              <ul className="flex flex-col gap-1">
                {nav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="block rounded-xl px-3 py-3 text-sm font-medium text-zinc-300 hover:bg-white/5 hover:text-white"
                      onClick={() => setOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/login"
                    className="block rounded-xl px-3 py-3 text-sm font-medium text-zinc-300 hover:bg-white/5 hover:text-white"
                    onClick={() => setOpen(false)}
                  >
                    الحساب
                  </Link>
                </li>
              </ul>
            </motion.nav>
          </>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

function BagIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="opacity-90" aria-hidden>
      <path
        d="M6 8h12v12a2 2 0 01-2 2H8a2 2 0 01-2-2V8zM9 8V6a3 3 0 016 0v2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
