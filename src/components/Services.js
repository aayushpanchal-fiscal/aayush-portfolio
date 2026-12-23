"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const SERVICES = [
  {
    number: "01",
    title: "Accounting & Tally Bookkeeping",
    description:
      "Company setup, day-to-day voucher entries, inventory management, bank reconciliation, and preparation of Trial Balance, P&L, and Balance Sheet.",
  },
  {
    number: "02",
    title: "GST Compliance & Notices",
    description:
      "GST registration, regular filing (GSTR-1, GSTR-3B, GSTR-2B reconciliation), annual returns & reconciliation (GSTR-9 / 9C), and drafting replies to GST notices.",
  },
  {
    number: "03",
    title: "Income Tax Return (ITR) Filing",
    description:
      "ITR-1 to ITR-4 filing for salaried individuals, business owners, professionals, capital gains, share trading (intraday, delivery & F&O), and crypto transactions.",
  },
  {
    number: "04",
    title: "Business Registrations",
    description:
      "Setup assistance for Sole Proprietorship, Partnership Firm, Private Limited Company, MSME (Udyam), Import Export Code (IEC), and HUF.",
  },
];

export default function Services() {
  function handleInquire(service) {
    const prefillMessage = `Hi Aayush,\n\nI would like to inquire about ${service.title}.\nDetails: ${service.description}\n\nPlease share the next steps.`;

    window.dispatchEvent(
      new CustomEvent("prefill-contact-message", {
        detail: { message: prefillMessage, subject: `Inquiry: ${service.title}` },
      })
    );

    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <section
      id="services"
      className="border-t border-[#1e222b] px-6 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#f97316]">
            03 / Practical Support
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#f8fafc] sm:text-4xl">
            Services I Offer
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={service.number}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="flex flex-col justify-between rounded-xl border border-[#1e222b] bg-[#0f1116]/90 p-7 transition hover:border-[#f97316]/40"
            >
              <div>
                <span className="text-xs font-medium tracking-[0.2em] text-[#f97316]">
                  {service.number}
                </span>
                <h3 className="mt-4 text-lg font-medium text-[#f8fafc]">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#94a3b8]">
                  {service.description}
                </p>
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => handleInquire(service)}
                  className="group inline-flex items-center gap-1.5 rounded-full border border-[#1e222b] bg-[#08090c] px-4 py-2 text-xs font-medium text-[#f8fafc] transition hover:border-[#f97316]/60 hover:text-[#f97316]"
                >
                  <span>Inquire</span>
                  <ArrowRight
                    size={13}
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Disclaimer Note */}
        <p className="mt-6 text-xs leading-relaxed text-[#64748b]">
          Note: I am not a qualified Chartered Accountant (CA) and am currently
          pursuing the course. Services involving statutory audits,
          certifications, or formal legal representation are carried out only by
          qualified CAs, Advocates, or authorised professionals.
        </p>
      </div>
    </section>
  );
}