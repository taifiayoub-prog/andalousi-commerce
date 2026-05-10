"use client";

import { motion, useReducedMotion } from "framer-motion";

const items = [
  {
    title: "الدفع عند الاستلام",
    body: "تسوّق براحة. تدفع نقداً عند استلام الطرد من الموزّع المعتمد.",
    icon: "cod",
  },
  {
    title: "توصيل سريع",
    body: "شبكة تغطي المدن الرئيسية مع تتبع بسيط عبر الرسائل.",
    icon: "ship",
  },
  {
    title: "إرجاع 14 يوماً",
    body: "قطع غير مناسبة؟ نستلمها بحالتها الأصلية خلال أسبوعين.",
    icon: "return",
  },
  {
    title: "دعم بالعربية",
    body: "فريق محلي يجيب على استفساراتك عبر واتساب في أوقات العمل.",
    icon: "chat",
  },
];

export function HomeTrust() {
  const reduce = useReducedMotion();

  return (
    <section className="border-t border-white/[0.06] bg-[#07090f] px-4 py-20 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-[1400px]">
        <h2 className="font-display text-3xl text-white sm:text-4xl">لماذا يثق العملاء بـ Andalousi</h2>
        <p className="mt-3 max-w-2xl text-sm text-zinc-500">
          تجربة مصممة للمغرب: شفافية في السعر، توصيل واضح، ولا مفاجآت عند الباب.
        </p>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.4 }}
              className="rounded-2xl border border-white/[0.06] bg-[#0a0c12] p-6 transition hover:border-[#c9a227]/25"
            >
              <TrustIcon name={item.icon} />
              <h3 className="mt-4 font-display text-lg text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-500">{item.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TrustIcon({ name }: { name: string }) {
  const cls = "h-10 w-10 rounded-xl border border-[#c9a227]/30 bg-[#c9a227]/10 text-[#e8d48b]";
  if (name === "cod") {
    return (
      <div className={`flex items-center justify-center ${cls}`} aria-hidden>
        <span className="text-lg font-bold">د.م</span>
      </div>
    );
  }
  if (name === "ship") {
    return (
      <div className={`flex items-center justify-center ${cls}`} aria-hidden>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path
            d="M4 14h2v5H4v-5zm3 0h8v5H7v-5zm9 0h2l3 3v2h-5v-5z"
            stroke="currentColor"
            strokeWidth="1.3"
          />
        </svg>
      </div>
    );
  }
  if (name === "return") {
    return (
      <div className={`flex items-center justify-center ${cls}`} aria-hidden>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path
            d="M4 12a8 8 0 0114.5-4M20 12a8 8 0 01-14.5 4"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </svg>
      </div>
    );
  }
  return (
    <div className={`flex items-center justify-center ${cls}`} aria-hidden>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path
          d="M8 10h8v8H8v-8zm0-4h8v2H8V6z"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
