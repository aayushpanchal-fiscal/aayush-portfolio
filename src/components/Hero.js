"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { SITE_CONFIG } from "@/data/config";

export default function Hero() {
  const {
    welcomeLine,
    name,
    tagline,
    shortLine,
    socials,
    typingPhrases,
    showPhoto,
    photoUrl,
  } = SITE_CONFIG;

  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // Super smooth, steady typewriter
  useEffect(() => {
    const currentPhrase = typingPhrases[phraseIndex];
    let timeout;

    if (!isDeleting && displayed.length < currentPhrase.length) {
      timeout = setTimeout(() => {
        setDisplayed(currentPhrase.slice(0, displayed.length + 1));
      }, 60);
    } else if (!isDeleting && displayed.length === currentPhrase.length) {
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, 2000);
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => {
        setDisplayed(currentPhrase.slice(0, displayed.length - 1));
      }, 32);
    } else if (isDeleting && displayed.length === 0) {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % typingPhrases.length);
      }, 280);
    }

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, phraseIndex, typingPhrases]);

  return (
    <section
      id="hero"
      className="relative flex min-h-[88vh] items-center overflow-hidden px-6 py-20 md:py-24"
    >
      <div
        className={`relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 ${
          showPhoto ? "md:grid-cols-12" : "md:grid-cols-1"
        }`}
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className={`flex flex-col items-center text-center md:items-start md:text-left ${
            showPhoto ? "md:col-span-7" : "max-w-4xl"
          }`}
        >
          {/* 1. Welcome Line */}
          <p className="text-xs font-medium lowercase tracking-[0.26em] text-[#94a3b8] sm:text-sm">
            {welcomeLine}
          </p>

          {/* Future Photo Slot (Mobile) */}
          {showPhoto && (
            <div className="my-6 h-40 w-40 overflow-hidden rounded-full border border-[#1e222b] md:hidden">
              <img
                src={photoUrl}
                alt={name}
                className="h-full w-full object-cover"
              />
            </div>
          )}

          {/* 2. Clean Off-White Name + Crisp Dot (No color animation) */}
          <h1 className="mt-4 text-5xl font-semibold tracking-tight text-[#f8fafc] sm:text-6xl md:text-7xl lg:text-8xl">
            {name}
            <span className="text-[#f97316]">.</span>
          </h1>

          {/* 3. Smooth Typewriter — Underline ONLY on typed text */}
          <div className="mt-5 flex min-h-[3.25rem] flex-wrap items-center justify-center gap-x-2.5 text-2xl sm:min-h-[3.5rem] sm:text-3xl md:justify-start md:text-4xl">
            <span className="font-normal text-[#94a3b8]">Focused on</span>
            <span className="inline-flex items-center border-b-2 border-[#f97316] pb-0.5 font-medium text-[#f8fafc]">
              {displayed || "\u00A0"}
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
                className="ml-0.5 inline-block h-[0.92em] w-[2px] bg-[#f97316]"
              />
            </span>
          </div>

          {/* 4. Tagline */}
          <p className="mt-6 text-xs font-medium tracking-[0.18em] uppercase text-[#cbd5e1] sm:text-sm">
            {tagline}
          </p>

          {/* 5. Extra Short Line */}
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#94a3b8] sm:text-base">
            {shortLine}
          </p>

          {/* 6. Minimal Side-by-Side Pill Buttons */}
          <div className="mt-8 flex flex-row flex-wrap items-center justify-center gap-3 md:justify-start">
            <a
              href="#services"
              className="group inline-flex items-center justify-center gap-1.5 rounded-full bg-[#f97316] px-5 py-2.5 text-xs font-semibold text-[#08090c] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#fb923c] sm:px-6 sm:py-3 sm:text-sm"
            >
              <span>Explore Services</span>
              <ArrowDown
                size={14}
                className="transition-transform duration-200 group-hover:translate-y-0.5"
              />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-[#1e222b] bg-[#0f1116] px-5 py-2.5 text-xs font-medium text-[#f8fafc] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#f97316]/60 hover:text-[#f97316] sm:px-6 sm:py-3 sm:text-sm"
            >
              Say Hello
            </a>
          </div>

          {/* 7. Social Icons Row */}
          <div className="mt-8 flex items-center justify-center gap-3.5 md:justify-start">
            <a
              href={socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#1e222b] bg-[#0f1116] text-[#94a3b8] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#f97316]/50 hover:text-[#f97316]"
            >
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
            </a>

            <a
              href={socials.x}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#1e222b] bg-[#0f1116] text-[#94a3b8] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#f97316]/50 hover:text-[#f97316]"
            >
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>

            <a
              href={socials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#1e222b] bg-[#0f1116] text-[#94a3b8] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#f97316]/50 hover:text-[#f97316]"
            >
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23-1.48 0-2.93-.39-4.19-1.15l-.3-.17-3.12.82.83-3.04-.2-.32a8.188 8.188 0 0 1-1.26-4.38c.01-4.54 3.7-8.24 8.25-8.24M8.53 7.33c-.16 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.88 2.4 1.01 2.56.12.16 1.72 2.75 4.24 3.75 2.09.83 2.52.66 2.97.62.45-.04 1.47-.6 1.67-1.18.2-.58.2-1.07.14-1.18-.06-.1-.22-.16-.47-.28-.25-.12-1.47-.73-1.7-.81-.23-.08-.39-.12-.56.12-.16.25-.64.81-.79.97-.14.16-.29.18-.54.06-.25-.12-1.04-.38-1.99-1.22-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48z" />
              </svg>
            </a>

            <a
              href={socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#1e222b] bg-[#0f1116] text-[#94a3b8] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#f97316]/50 hover:text-[#f97316]"
            >
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
              </svg>
            </a>
          </div>
        </motion.div>

        {/* Future Photo Slot (Desktop) */}
        {showPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="relative hidden md:col-span-5 md:block"
          >
            <div className="relative h-[480px] w-full overflow-hidden">
              <img
                src={photoUrl}
                alt={name}
                className="h-full w-full object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#08090c] via-transparent to-[#08090c]/40" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090c] via-transparent to-transparent" />
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}