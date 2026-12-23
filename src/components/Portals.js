"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const PORTALS = [
  {
    name: "Income Tax e-Filing",
    url: "https://www.incometax.gov.in",
    domain: "incometax.gov.in",
    description: "ITR filing, PAN services, & compliance",
  },
  {
    name: "GST Portal",
    url: "https://www.gst.gov.in",
    domain: "gst.gov.in",
    description: "GST registration, returns & notices",
  },
  {
    name: "MCA Portal",
    url: "https://www.mca.gov.in",
    domain: "mca.gov.in",
    description: "Company incorporation, LLP & corporate filings",
  },
  {
    name: "IP India",
    url: "https://ipindia.gov.in",
    domain: "ipindia.gov.in",
    description: "Trademark search, registration & status",
  },
  {
    name: "Udyam Registration",
    url: "https://udyamregistration.gov.in",
    domain: "udyamregistration.gov.in",
    description: "MSME registration & certificates",
  },
  {
    name: "DGFT (IEC)",
    url: "https://www.dgft.gov.in",
    domain: "dgft.gov.in",
    description: "Import Export Code & foreign trade",
  },
];

export default function Portals() {
  return (
    <section
      id="portals"
      className="border-t border-[#1e222b] px-6 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#f97316]">
            04 / Bookmarks
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#f8fafc] sm:text-4xl">
            Official Indian Portals
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PORTALS.map((portal, idx) => (
            <motion.a
              key={portal.name}
              href={portal.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="group flex flex-col justify-between rounded-xl border border-[#1e222b] bg-[#0f1116]/90 p-6 transition hover:border-[#f97316]/40"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-base font-medium text-[#f8fafc]">
                    {portal.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#64748b]">{portal.domain}</p>
                </div>
                <ArrowUpRight
                  size={16}
                  className="shrink-0 text-[#94a3b8] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#f97316]"
                />
              </div>
              <p className="mt-4 text-sm text-[#94a3b8]">
                {portal.description}
              </p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}