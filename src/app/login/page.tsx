"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { PageContainer } from "@/components/page-container";

const DEFAULT_EMAIL = "test@example.com";
const DEFAULT_PASSWORD = "testpass123";

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") ?? "");
    const password = String(form.get("password") ?? "");

    if (email === DEFAULT_EMAIL && password === DEFAULT_PASSWORD) {
      sessionStorage.setItem("auth", "1");
      router.push("/products");
      return;
    }
    setError("بيانات غير صحيحة (استخدم الحساب التجريبي من .env.example).");
  }

  return (
    <PageContainer>
      <div className="mx-auto max-w-md space-y-6 py-6" data-testid="login-page">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#c9a227]">Andalousi</p>
          <h1 className="mt-2 font-display text-3xl text-white">تسجيل الدخول</h1>
        </div>
        <p className="text-sm text-zinc-500">
          تجريبي: استخدم{" "}
          <code className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 text-xs text-[#e8d48b]">
            {DEFAULT_EMAIL}
          </code>{" "}
          /{" "}
          <code className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 text-xs text-[#e8d48b]">
            {DEFAULT_PASSWORD}
          </code>
        </p>
        <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-white/[0.06] bg-[#0a0c12] p-6">
          <div>
            <label htmlFor="email" className="block text-xs font-medium text-zinc-400">
              البريد
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="username"
              required
              data-testid="login-email"
              className="mt-2 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-2.5 text-sm text-white focus:border-[#c9a227]/40 focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-xs font-medium text-zinc-400">
              كلمة المرور
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              data-testid="login-password"
              className="mt-2 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-2.5 text-sm text-white focus:border-[#c9a227]/40 focus:outline-none"
            />
          </div>
          {error ? (
            <p className="text-sm text-red-400" data-testid="login-error">
              {error}
            </p>
          ) : null}
          <button
            type="submit"
            data-testid="login-submit"
            className="w-full rounded-full bg-gradient-to-l from-[#c9a227] to-[#8a7020] py-3 text-sm font-semibold text-[#0a0c12]"
          >
            دخول
          </button>
        </form>
      </div>
    </PageContainer>
  );
}
