"use client";

import { useEffect, useRef, useState } from "react";
import { Mail, ArrowUpRight, Check } from "lucide-react";
import { SITE_CONFIG } from "@/data/config";

export default function Contact() {
  const { socials, email, web3formsKey } = SITE_CONFIG;
  const [status, setStatus] = useState("idle");
  const [copied, setCopied] = useState(false);
  const [message, setMessage] = useState("");
  const [subject, setSubject] = useState(
    "New Portfolio Message — aayushpanchal.com"
  );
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
    {
      label: "Connect on LinkedIn",
      href: socials.linkedin,
      icon: (
        <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      ),
    },
    {
      label: "Connect on Instagram",
      href: socials.instagram,
      icon: (
        <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
        </svg>
      ),
    },
    {
      label: "Connect on X",
      href: socials.x,
      icon: (
        <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
    {
      label: "Connect on WhatsApp",
      href: socials.whatsapp,
      icon: (
        <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23-1.48 0-2.93-.39-4.19-1.15l-.3-.17-3.12.82.83-3.04-.2-.32a8.188 8.188 0 0 1-1.26-4.38c.01-4.54 3.7-8.24 8.25-8.24M8.53 7.33c-.16 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.88 2.4 1.01 2.56.12.16 1.72 2.75 4.24 3.75 2.09.83 2.52.66 2.97.62.45-.04 1.47-.6 1.67-1.18.2-.58.2-1.07.14-1.18-.06-.1-.22-.16-.47-.28-.25-.12-1.47-.73-1.7-.81-.23-.08-.39-.12-.56.12-.16.25-.64.81-.79.97-.14.16-.29.18-.54.06-.25-.12-1.04-.38-1.99-1.22-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48z" />
        </svg>
      ),
    },
  ];

  return (
    <section
      id="contact"
      className="border-t border-[#1e222b] px-6 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#f97316]">
              04 / Contact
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
                 <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#f97316]/20 bg-[#f97316]/10 text-[#f97316]">
                      {item.icon}
                    </div>
                    <span className="text-sm font-medium text-[#f8fafc]">
                      {item.label}
                    </span>
                  </div>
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
        </div>
      </div>
    </section>
  );
}