"use client";

const quotes = [
  {
    name: "ليلى · الدار البيضاء",
    text: "التغليف فاخر والقطعة أثقل من المتوقع — تحس بجودة حقيقية. الدفع عند الاستلام راح بالي.",
  },
  {
    name: "ياسين · الرباط",
    text: "واجهة هادئة وسريعة على الموبايل. وصل الطلب في يومين، التواصل واضح.",
  },
  {
    name: "سارة · فاس",
    text: "جيتي الحرير يشبه الصور. طلبت استبدال مقاس والفريق تعامل باحتراف.",
  },
];

export function HomeTestimonials() {
  return (
    <section className="bg-[#05060a] px-4 py-20 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-[1400px]">
        <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#c9a227]">آراء العملاء</p>
        <h2 className="mt-2 font-display text-3xl text-white sm:text-4xl">صوت من يجرّبونا</h2>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {quotes.map((q) => (
            <blockquote
              key={q.name}
              className="rounded-2xl border border-white/[0.06] bg-[#0a0c12] p-8"
            >
              <p className="text-sm leading-relaxed text-zinc-300">&ldquo;{q.text}&rdquo;</p>
              <footer className="mt-6 text-xs font-semibold uppercase tracking-wider text-[#c9a227]">
                {q.name}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
