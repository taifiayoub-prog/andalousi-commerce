"use client";

import Link from "next/link";

const cols = [
  {
    title: "تسوّق",
    links: [
      { href: "/products", label: "المجموعة" },
      { href: "/products?category=apparel", label: "أزياء" },
      { href: "/products?category=bags", label: "حقائب" },
      { href: "/products?category=home", label: "منزل" },
    ],
  },
  {
    title: "خدمة العملاء",
    links: [
      { href: "/login", label: "الحساب" },
      { href: "/cart", label: "العربة" },
      { href: "/checkout", label: "الدفع" },
    ],
  },
  {
    title: "سياسات",
    links: [
      { href: "#", label: "الشحن والإرجاع" },
      { href: "#", label: "الخصوصية" },
      { href: "#", label: "الشروط" },
    ],
  },
];

export function HomeFooter() {
  return (
    <footer className="border-t border-white/[0.06] bg-[#03040a] px-4 py-16 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col gap-12 lg:flex-row lg:justify-between">
          <div>
            <p className="font-display text-2xl text-white">Andalousi</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-zinc-500">
              دار مغربية للتجارة الإلكترونية الفاخرة. نؤمن بالبساطة، والجودة، والثقة عند الباب.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:gap-16">
            {cols.map((c) => (
              <div key={c.title}>
                <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#c9a227]">
                  {c.title}
                </p>
                <ul className="mt-4 space-y-2">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        className="text-sm text-zinc-400 transition hover:text-white"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-4 border-t border-white/[0.06] pt-8 text-xs text-zinc-600 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Andalousi. جميع الحقوق محفوظة.</p>
          <p className="text-zinc-500">واجهة تجريبية — ليس متجراً حقيقياً للدفع بعد.</p>
        </div>
      </div>
    </footer>
  );
}
