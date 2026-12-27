const AREAS_OF_INTEREST = [
  {
    number: "01",
    title: "Accounting & Taxation",
    description:
      "Core accounting principles, structured bookkeeping, direct & indirect tax fundamentals, and GST compliance.",
  },
  {
    number: "02",
    title: "Financial Management & Compliance",
    description:
      "Budgeting, cash flow analysis, financial discipline, and staying aligned with statutory & regulatory frameworks.",
  },
  {
    number: "03",
    title: "Venture Building & Strategy",
    description:
      "Taking ideas from foundation to execution with clear planning, compliance readiness, and long-term vision.",
  },
];

export default function Focus() {
  return (
    <section
      id="focus"
      className="max-w-4xl mx-auto px-6 py-20 border-t border-[#1E222B]"
    >
      <div className="mb-10">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#F97316] mb-2">
          02 / WHAT I EXPLORE
        </p>
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F8FAFC]">
          Core Areas of Interest
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {AREAS_OF_INTEREST.map((item) => (
          <div
            key={item.number}
            className="rounded-xl border border-[#1E222B] bg-[#0F1116] p-6 hover:border-[#334155] transition-all duration-200"
          >
            <span className="text-xs font-semibold text-[#F97316]">
              {item.number}
            </span>
            <h3 className="mt-4 text-base font-semibold text-[#F8FAFC]">
              {item.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}