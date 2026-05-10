"use client";

import { FormEvent, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

export function HomeNewsletter() {
  const [status, setStatus] = useState<"idle" | "ok">("idle");
  const reduce = useReducedMotion();

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("ok");
  }

  return (
    <section className="border-t border-white/[0.06] bg-[#07090f] px-4 py-20 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-[1400px]">
        <motion.div
          className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-l from-[#12182a] to-[#0a0c12] px-6 py-14 sm:px-12 lg:px-16"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="absolute -end-20 top-0 h-64 w-64 rounded-full bg-[#c9a227]/10 blur-3xl" />
          <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <h2 className="font-display text-3xl text-white sm:text-4xl">انضمي لقائمة الوصول المبكر</h2>
              <p className="mt-3 max-w-md text-sm text-zinc-400">
                إصدارات محدودة وخصومات للمشتركين — بريد خفيف، بدون إزعاج.
              </p>
            </div>
            {status === "ok" ? (
              <p className="text-sm font-medium text-[#e8d48b] lg:text-end">
                شكراً — تم تسجيل بريدك (واجهة تجريبية).
              </p>
            ) : (
              <form
                onSubmit={onSubmit}
                className="flex w-full max-w-md flex-col gap-3 sm:flex-row lg:max-w-lg"
                data-testid="newsletter-form"
              >
                <label htmlFor="nl-email" className="sr-only">
                  البريد الإلكتروني
                </label>
                <input
                  id="nl-email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@domain.com"
                  className="min-h-[48px] flex-1 rounded-full border border-white/15 bg-black/30 px-5 text-sm text-white placeholder:text-zinc-600 focus:border-[#c9a227]/50 focus:outline-none"
                  data-testid="newsletter-email"
                />
                <button
                  type="submit"
                  className="min-h-[48px] shrink-0 rounded-full bg-white px-8 text-sm font-semibold text-[#0a0c12] transition hover:bg-[#f5f0e6]"
                  data-testid="newsletter-submit"
                >
                  اشترك
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
