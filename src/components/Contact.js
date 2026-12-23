"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Mail, ArrowUpRight, Check } from "lucide-react";
import { SITE_CONFIG } from "@/data/config";

export default function Contact() {
  const { socials, email, web3formsKey } = SITE_CONFIG;
  const [status, setStatus] = useState("idle");
  const [copied, setCopied] = useState(false);
  const [message, setMessage] = useState("");
  const [subject, setSubject] = useState("New Portfolio Message — aayushpanchal.com");
  const nameInputRef = useRef(null);

  useEffect(() => {
    function handlePrefill(e) {
      if (e.detail?.message) {
        setMessage(e.detail.message);
      }
      if (e.detail?.subject) {
        setSubject(e.detail.subject);
      }
      setStatus("idle");
      // Smooth scroll ke baad seedha Name input par focus
      setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 600);
    }

    window.addEventListener("prefill-contact-message", handlePrefill);
    return () =>
      window.removeEventListener("prefill-contact-message", handlePrefill);
  }, []);

  function handleCopy() {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("submitting");

    const formData = new FormData(e.target);
    formData.append("access_key", web3formsKey);
    formData.append("subject", subject);
    formData.append("from_name", "aayushpanchal.com");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const result = await response.json();

      if (result.success) {
        setStatus("success");
        setMessage("");
        setSubject("New Portfolio Message — aayushpanchal.com");
        e.target.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  const socialCards = [
    { label: "Connect on LinkedIn", href: socials.linkedin },
    { label: "Connect on Instagram", href: socials.instagram },
    { label: "Connect on X", href: socials.x },
    { label: "Connect on WhatsApp", href: socials.whatsapp },
  ];

  return (
    <section
      id="contact"
      className="border-t border-[#1e222b] px-6 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="grid items-start gap-12 lg:grid-cols-12"
        >
          {/* Left Column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#f97316]">
              05 / Contact
            </p>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight text-[#f8fafc] sm:text-5xl">
              Let&apos;s connect.
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#94a3b8]">
              Open to discussions on accounting, compliance, business
              operations, and new ventures.
            </p>

            <div className="mt-8 space-y-3">
              {/* Email Card with Copy Button */}
              <div className="flex items-center justify-between gap-3 rounded-xl border border-[#1e222b] bg-[#0f1116]/90 p-3.5 transition hover:border-[#f97316]/30">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#f97316]/20 bg-[#f97316]/10 text-[#f97316]">
                    <Mail size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] font-medium uppercase tracking-[0.15em] text-[#64748b]">
                      Email
                    </p>
                    <p className="text-sm font-medium text-[#f8fafc]">
                      {email}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="flex items-center gap-1.5 rounded-full border border-[#1e222b] bg-[#08090c] px-3 py-1.5 text-xs text-[#cbd5e1] transition hover:border-[#f97316]/50 hover:text-[#f97316]"
                >
                  {copied ? (
                    <>
                      <Check size={12} /> Copied
                    </>
                  ) : (
                    "Copy"
                  )}
                </button>
              </div>

              {/* Social Cards */}
              {socialCards.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-xl border border-[#1e222b] bg-[#0f1116]/90 px-4 py-3.5 transition hover:border-[#f97316]/40"
                >
                  <span className="text-sm font-medium text-[#f8fafc]">
                    {item.label}
                  </span>
                  <ArrowUpRight
                    size={16}
                    className="text-[#f97316] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Right Column: Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-[#1e222b] bg-[#0f1116]/90 p-6 sm:p-8">
              <h3 className="text-xl font-semibold text-[#f8fafc]">
                Send a Message
              </h3>
              <p className="mt-1 text-sm text-[#94a3b8]">
                Drop a quick note below.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <input
                  ref={nameInputRef}
                  name="name"
                  type="text"
                  required
                  placeholder="Your Name"
                  className="w-full rounded-lg border border-[#1e222b] bg-[#08090c] px-4 py-3 text-sm text-[#f8fafc] placeholder-[#64748b] outline-none transition focus:border-[#f97316]/60"
                />

                <input
                  name="email"
                  type="email"
                  required
                  placeholder="Your Email"
                  className="w-full rounded-lg border border-[#1e222b] bg-[#08090c] px-4 py-3 text-sm text-[#f8fafc] placeholder-[#64748b] outline-none transition focus:border-[#f97316]/60"
                />

                <textarea
                  name="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message..."
                  className="w-full resize-none rounded-lg border border-[#1e222b] bg-[#08090c] px-4 py-3 text-sm text-[#f8fafc] placeholder-[#64748b] outline-none transition focus:border-[#f97316]/60"
                />

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="w-full rounded-full bg-[#f97316] px-6 py-3.5 text-sm font-semibold text-[#08090c] transition hover:bg-[#fb923c] disabled:opacity-50"
                >
                  {status === "submitting" ? "Sending..." : "Send Message →"}
                </button>

                {status === "success" && (
                  <p className="text-center text-xs text-[#f97316]">
                    Message sent successfully. I will get back to you soon.
                  </p>
                )}
                {status === "error" && (
                  <p className="text-center text-xs text-[#94a3b8]">
                    Something went wrong. Please try again or email directly.
                  </p>
                )}
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}