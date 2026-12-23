"use client";

import { motion } from "framer-motion";

const AREAS = [
  {
    number: "01",
    title: "Business Operations",
    description:
      "Building streamlined processes, ground-level systems, and scalable workflows across ventures.",
  },
  {
    number: "02",
    title: "Financial Management & Compliance",
    description:
      "Accounting fundamentals, structured bookkeeping, taxation concepts, and regulatory discipline.",
  },
  {
    number: "03",
    title: "Venture Building & Strategy",
    description:
      "Taking ideas from foundation to execution with clear planning, compliance readiness, and long-term vision.",
  },
];

export default function FocusAreas() {
  return (
    <section
      id="focus"
      className="border-t border-[#1e222b] px-6 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#f97316]">
            02 / What I Explore
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#f8fafc] sm:text-4xl">
            Core Areas of Interest
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {AREAS.map((area, idx) => (
            <motion.div
              key={area.number}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="rounded-xl border border-[#1e222b] bg-[#0f1116]/90 p-7 transition hover:border-[#f97316]/40"
            >
              <span className="text-xs font-medium tracking-[0.2em] text-[#f97316]">
                {area.number}
              </span>
              <h3 className="mt-4 text-lg font-medium text-[#f8fafc]">
                {area.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#94a3b8]">
                {area.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}