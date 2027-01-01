const CA_STAGES = [
  {
    step: "01",
    stage: "CA Foundation",
    timeline: "May 2027",
    status: "Current",
    note: "Pursuing",
    active: true,
  },
  {
    step: "02",
    stage: "CA Intermediate",
    timeline: "May 2028",
    status: "Target",
    note: "Both Groups",
    active: false,
  },
  {
    step: "03",
    stage: "Articleship",
    timeline: "Aug 2028 – Aug 2030",
    status: "2 Years",
    note: "Practical Training",
    active: false,
  },
  {
    step: "04",
    stage: "CA Final",
    timeline: "May – July 2031",
    status: "Goal",
    note: "Target Qualification",
    active: false,
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="max-w-4xl mx-auto px-6 py-20 border-t border-[#1E222B]"
    >
      <div className="mb-8">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#94A3B8] mb-2">
          01 / About
        </p>
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F8FAFC]">
          About Me<span className="text-[#F97316]">.</span>
        </h2>
      </div>

      <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[#94A3B8] max-w-3xl">
        <p>
          I&apos;m Aayush Panchal, based in{" "}
          <span className="text-[#CBD5E1] font-semibold">
            Indore, Madhya Pradesh
          </span>
          . I&apos;m currently pursuing a{" "}
          <span className="text-[#CBD5E1] font-semibold">
            Bachelor of Commerce (B.Com)
          </span>{" "}
          at{" "}
          <span className="text-[#CBD5E1] font-semibold">
            Renaissance University, Indore
          </span>{" "}
          (1st Semester), alongside my{" "}
          <span className="text-[#CBD5E1] font-semibold">
            Chartered Accountancy
          </span>{" "}
          studies through ICAI.
        </p>

        <p>
          I&apos;m starting with the{" "}
          <span className="text-[#CBD5E1] font-semibold">CA Foundation</span>{" "}
          attempt in{" "}
          <span className="text-[#CBD5E1] font-semibold">May 2027</span>. From
          there, my roadmap is to clear{" "}
          <span className="text-[#CBD5E1] font-semibold">CA Intermediate</span>{" "}
          in <span className="text-[#CBD5E1] font-semibold">May 2028</span>,
          complete 2 years of{" "}
          <span className="text-[#CBD5E1] font-semibold">Articleship</span> from{" "}
          <span className="text-[#CBD5E1] font-semibold">
            Aug 2028 – Aug 2030
          </span>
          , and appear for{" "}
          <span className="text-[#CBD5E1] font-semibold">CA Final</span> in{" "}
          <span className="text-[#CBD5E1] font-semibold">May 2031</span> with
          the target of qualifying by{" "}
          <span className="text-[#CBD5E1] font-semibold">July 2031</span>.
        </p>

        <p>
          Beyond academics, I&apos;m deeply interested in{" "}
          <span className="text-[#CBD5E1] font-semibold">
            accounting, finance, GST, and practical business operations
          </span>
          —focusing on building real-world clarity and disciplined execution.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {CA_STAGES.map((item) => (
          <div
            key={item.stage}
            className={`group rounded-xl border p-4 transition-all duration-200 ${
              item.active
                ? "border-[#F97316]/50 bg-[#F97316]/[0.06]"
                : "border-[#1E222B] bg-[#0F1116] hover:border-[#334155]"
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-[11px] font-mono text-[#64748B]">
                {item.step}
              </span>
              <span
                className={`inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-wider px-2 py-0.5 rounded-full ${
                  item.active
                    ? "bg-[#F97316]/15 text-[#F97316]"
                    : "bg-[#08090C] text-[#94A3B8] border border-[#1E222B]"
                }`}
              >
                {item.active && (
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                )}
                {item.status}
              </span>
            </div>

            <h3 className="text-sm font-semibold text-[#E2E8F0]">
              {item.stage}
            </h3>
            <p className="mt-1 text-xs font-medium text-[#CBD5E1]">
              {item.timeline}
            </p>
            <p className="mt-2 pt-2 border-t border-[#1E222B]/80 text-[11px] text-[#64748B]">
              {item.note}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}