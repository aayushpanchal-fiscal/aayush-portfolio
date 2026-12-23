"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="border-t border-[#1e222b] px-6 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="grid gap-10 md:grid-cols-12"
        >
          <div className="md:col-span-4">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#f97316]">
              01 / About
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#f8fafc] sm:text-4xl">
              About Me
            </h2>
          </div>

          <div className="space-y-6 text-lg font-light leading-relaxed tracking-normal text-[#cbd5e1] md:col-span-8 sm:text-xl md:text-2xl">
            <p className="text-[#f8fafc]">
              I am a B.Com student at Renaissance University, Indore, currently
              pursuing Chartered Accountancy. Alongside academics, I work
              hands-on with accounting fundamentals, Tally workflows, and
              compliance systems.
            </p>
            <p>
              On the business side, I am a cafe founder working toward scaling
              into the broader hospitality sector, while also building in iron,
              steel, and metal manufacturing—focused on helping industries with
              streamlined metal works, Pre-Engineered Building (PEB) structures,
              and other metal products required for both industries and
              consumers. I value clarity, disciplined execution, and practical
              business understanding over theory alone.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}