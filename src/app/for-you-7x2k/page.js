"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles, MailOpen, Check, RotateCcw } from "lucide-react";

const floatingHearts = [
  { id: 1, left: "4%", delay: 0, duration: 15, size: 13, drift: 18 },
  { id: 2, left: "13%", delay: 2.5, duration: 18, size: 17, drift: -20 },
  { id: 3, left: "23%", delay: 1, duration: 14, size: 11, drift: 14 },
  { id: 4, left: "34%", delay: 4, duration: 16, size: 19, drift: -22 },
  { id: 5, left: "47%", delay: 2, duration: 15, size: 14, drift: 16 },
  { id: 6, left: "58%", delay: 5, duration: 19, size: 12, drift: -15 },
  { id: 7, left: "69%", delay: 0.5, duration: 13, size: 18, drift: 22 },
  { id: 8, left: "80%", delay: 3.2, duration: 17, size: 14, drift: -18 },
  { id: 9, left: "91%", delay: 1.4, duration: 14, size: 16, drift: 15 },
];

const twinkleStars = [
  { id: 1, top: "10%", left: "15%", delay: 0 },
  { id: 2, top: "18%", left: "80%", delay: 1.1 },
  { id: 3, top: "32%", left: "8%", delay: 2.0 },
  { id: 4, top: "66%", left: "89%", delay: 0.6 },
  { id: 5, top: "79%", left: "12%", delay: 1.7 },
  { id: 6, top: "14%", left: "52%", delay: 2.4 },
  { id: 7, top: "84%", left: "54%", delay: 0.3 },
  { id: 8, top: "44%", left: "93%", delay: 1.5 },
  { id: 9, top: "55%", left: "6%", delay: 2.8 },
];

const burstHearts = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  angle: (i * 360) / 16,
  distance: 85 + (i % 3) * 35,
  size: 11 + (i % 3) * 5,
}));

export default function SecretNotePage() {
  const [stage, setStage] = useState("cover"); // "cover" | "letter" | "done"
  const [step, setStep] = useState(0);
  const [showBurst, setShowBurst] = useState(false);

  // Page ko Google Search aur bots se hidden rakhne ke liye
  useEffect(() => {
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
    return () => {
      if (document.head.contains(meta)) {
        document.head.removeChild(meta);
      }
    };
  }, []);

  const paragraphs = [
    {
      label: "First, a promise",
      text: "I won't keep messaging you again and again or disturb you with requests I promise Just please talk to me as a good friend.",
    },
    {
      label: "About Insta",
      text: "Just accept my Insta request as a friend if you're okay with it. I promise I won't message you again and again after that.",
    },
    {
      label: "From my side",
      text: "And once again, really sorry for everything.",
    },
    {
      label: "One small request",
      text: "One small request from my side—please accept my Insta request as a friend I don't message you repeatedly.",
      highlight: true,
    },
  ];

  const triggerBurst = () => {
    setShowBurst(false);
    setTimeout(() => setShowBurst(true), 10);
    setTimeout(() => setShowBurst(false), 1200);
  };

  const handleOpen = () => {
    setStage("letter");
    setStep(0);
    triggerBurst();
  };

  const handleNext = () => {
    setStep((prev) => Math.min(prev + 1, paragraphs.length - 1));
  };

  const handleShowAll = () => {
    setStep(paragraphs.length - 1);
  };

  const handleFinish = () => {
    setStage("done");
    triggerBurst();
  };

  const handleReplay = () => {
    setStage("cover");
    setStep(0);
  };

  return (
    <main className="relative min-h-[100dvh] w-full overflow-x-hidden bg-gradient-to-br from-[#1e040d] via-[#4a0c25] to-[#140309] text-rose-50 flex items-center justify-center px-4 py-10">
      {/* Live Aurora Ambient Glows (pointer-events-none so they NEVER block taps) */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <motion.div
          animate={{
            scale: [1, 1.22, 1],
            x: [0, 35, 0],
            y: [0, -25, 0],
            opacity: [0.38, 0.62, 0.38],
          }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-28 -left-24 h-80 w-80 md:h-[26rem] md:w-[26rem] rounded-full bg-pink-500/45 blur-[110px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.25, 1],
            x: [0, -30, 0],
            y: [0, 28, 0],
            opacity: [0.32, 0.56, 0.32],
          }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-28 -right-24 h-80 w-80 md:h-[28rem] md:w-[28rem] rounded-full bg-rose-500/40 blur-[120px]"
        />
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.16, 0.32, 0.16] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 md:h-[34rem] md:w-[34rem] rounded-full bg-fuchsia-500/25 blur-[140px]"
        />
      </div>

      {/* Twinkling Soft Sparkles */}
      <div className="pointer-events-none fixed inset-0 z-0">
        {twinkleStars.map((star) => (
          <motion.div
            key={star.id}
            animate={{ opacity: [0.15, 0.85, 0.15], scale: [0.75, 1.2, 0.75] }}
            transition={{
              duration: 3.4,
              delay: star.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{ top: star.top, left: star.left }}
            className="absolute text-pink-200/75"
          >
            <Sparkles size={13} />
          </motion.div>
        ))}
      </div>

      {/* Floating Hearts Layer */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        {floatingHearts.map((item) => (
          <motion.div
            key={item.id}
            initial={{ y: "106vh", opacity: 0 }}
            animate={{
              y: "-12vh",
              opacity: [0, 0.5, 0.55, 0],
              x: [0, item.drift, -item.drift, 0],
              rotate: [0, 14, -14, 0],
            }}
            transition={{
              duration: item.duration,
              delay: item.delay,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{ left: item.left }}
            className="absolute text-pink-300/55"
          >
            <Heart size={item.size} fill="currentColor" />
          </motion.div>
        ))}
      </div>

      {/* Heart Burst Effect */}
      <AnimatePresence>
        {showBurst && (
          <div className="pointer-events-none fixed inset-0 flex items-center justify-center z-40">
            {burstHearts.map((b) => {
              const rad = (b.angle * Math.PI) / 180;
              const x = Math.cos(rad) * b.distance;
              const y = Math.sin(rad) * b.distance;
              return (
                <motion.div
                  key={b.id}
                  initial={{ x: 0, y: 0, scale: 0.4, opacity: 1 }}
                  animate={{ x, y, scale: 1.15, opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="absolute text-pink-300"
                >
                  <Heart size={b.size} fill="currentColor" />
                </motion.div>
              );
            })}
          </div>
        )}
      </AnimatePresence>

      {/* Main Content Container (High z-index so mobile taps always hit) */}
      <div className="relative z-20 w-full max-w-lg">
        <AnimatePresence mode="wait">
          {/* STAGE 1: COVER / ENVELOPE */}
          {stage === "cover" && (
            <motion.div
              key="cover"
              initial={{ opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="relative overflow-hidden rounded-[2rem] border border-pink-200/30 bg-white/10 backdrop-blur-2xl p-8 md:p-11 text-center shadow-[0_25px_80px_rgba(244,63,94,0.32)]"
            >
              <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-pink-200/70 to-transparent" />

              <p className="text-[11px] uppercase tracking-[0.28em] text-pink-200/85 mb-6">
                Private Note · Just For You
              </p>

              {/* Glowing Heart Seal */}
              <div className="relative mx-auto mb-7 h-20 w-20 flex items-center justify-center">
                <motion.div
                  animate={{ scale: [1, 1.4, 1], opacity: [0.45, 0.08, 0.45] }}
                  transition={{ duration: 2.2, repeat: Infinity }}
                  className="pointer-events-none absolute inset-0 rounded-full bg-rose-400/55 blur-md"
                />
                <motion.div
                  animate={{ scale: [1, 1.09, 1] }}
                  transition={{ duration: 1.8, repeat: Infinity }}
                  className="relative flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-tr from-rose-500 via-pink-500 to-rose-300 shadow-[0_10px_35px_rgba(244,63,94,0.55)]"
                >
                  <Heart className="h-9 w-9 text-white" fill="currentColor" />
                </motion.div>
              </div>

              <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-white mb-3">
                Hey Lisha
              </h1>
              <p className="text-sm md:text-[15px] text-pink-100/85 leading-relaxed max-w-xs mx-auto mb-8">
                I wrote one quiet, honest note for you. Take a second whenever
                you&apos;re free—no pressure at all.
              </p>

              <button
                type="button"
                onClick={handleOpen}
                className="relative z-30 pointer-events-auto touch-manipulation inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-rose-400 px-9 py-4 text-sm font-medium text-white shadow-[0_12px_32px_rgba(244,63,94,0.48)] transition-transform duration-150 active:scale-95 hover:brightness-110 cursor-pointer"
              >
                <MailOpen className="h-4 w-4" />
                <span>Open Note</span>
              </button>
            </motion.div>
          )}

          {/* STAGE 2: INTERACTIVE LETTER */}
          {stage === "letter" && (
            <motion.div
              key="letter"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -18, scale: 0.96 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="relative overflow-hidden rounded-[2rem] border border-pink-200/30 bg-white/10 backdrop-blur-2xl p-6 md:p-10 shadow-[0_25px_80px_rgba(244,63,94,0.32)]"
            >
              <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-pink-200/70 to-transparent" />

              {/* Header */}
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2 text-pink-200 text-xs uppercase tracking-[0.2em]">
                  <Heart className="h-3.5 w-3.5 text-rose-400" fill="currentColor" />
                  <span>A Quiet Note</span>
                </div>

                {/* Progress Dots */}
                <div className="flex items-center gap-1.5">
                  {paragraphs.map((_, idx) => (
                    <span
                      key={idx}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        idx <= step ? "w-5 bg-pink-300" : "w-1.5 bg-white/25"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <h1 className="text-2xl md:text-3xl font-semibold text-white mb-5">
                Hey Lisha,
              </h1>

              {/* Progressive Paragraph Reveal */}
              <div className="space-y-3.5">
                {paragraphs.map((item, idx) =>
                  idx <= step ? (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, ease: "easeOut" }}
                      className={
                        item.highlight
                          ? "rounded-2xl border border-pink-300/35 bg-gradient-to-r from-rose-500/25 via-pink-500/20 to-rose-400/15 p-4 shadow-inner"
                          : "rounded-2xl bg-white/[0.05] border border-white/15 p-4"
                      }
                    >
                      <p className="text-[10px] uppercase tracking-[0.2em] text-pink-200/80 mb-1.5">
                        {item.label}
                      </p>
                      <p
                        className={`text-[15px] leading-relaxed ${
                          item.highlight
                            ? "text-white font-medium"
                            : "text-pink-50/95"
                        }`}
                      >
                        {item.text}
                      </p>
                    </motion.div>
                  ) : null
                )}
              </div>

              {/* Action Buttons */}
              <div className="mt-7 relative z-30">
                {step < paragraphs.length - 1 ? (
                  <div className="flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={handleShowAll}
                      className="touch-manipulation px-3 py-2 text-xs text-pink-200/80 hover:text-white active:scale-95 transition cursor-pointer"
                    >
                      Show all
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      className="touch-manipulation inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 px-7 py-3 text-sm font-medium text-white shadow-lg shadow-rose-500/40 active:scale-95 transition cursor-pointer"
                    >
                      <span>Read next</span>
                      <Sparkles className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ) : (
                  <div className="w-full pt-5 border-t border-pink-200/25">
                    <div className="flex items-end justify-between mb-6">
                      <div>
                        <p className="text-sm text-pink-200/85">Stay in touch</p>
                        <p className="text-lg font-semibold text-white mt-0.5">
                          Aayush panchal
                        </p>
                        <p className="text-xs text-pink-200/75">
                          hello@aayushpanchal.com
                        </p>
                      </div>
                      <motion.div
                        animate={{ scale: [1, 1.18, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="text-rose-400"
                      >
                        <Heart className="h-6 w-6" fill="currentColor" />
                      </motion.div>
                    </div>

                    <button
                      type="button"
                      onClick={handleFinish}
                      className="w-full touch-manipulation inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-rose-400 py-3.5 text-sm font-medium text-white shadow-[0_10px_28px_rgba(244,63,94,0.45)] active:scale-95 transition cursor-pointer"
                    >
                      <Check className="h-4 w-4" />
                      <span>I read it</span>
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* STAGE 3: SWEET CLOSING */}
          {stage === "done" && (
            <motion.div
              key="done"
              initial={{ opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="relative overflow-hidden rounded-[2rem] border border-pink-200/30 bg-white/10 backdrop-blur-2xl p-9 md:p-10 text-center shadow-[0_25px_80px_rgba(244,63,94,0.32)]"
            >
              <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-pink-200/70 to-transparent" />

              <button
                type="button"
                onClick={triggerBurst}
                aria-label="Send hearts"
                className="relative z-30 touch-manipulation mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-tr from-rose-500 to-pink-400 shadow-lg shadow-rose-500/45 active:scale-90 transition cursor-pointer"
              >
                <Heart className="h-8 w-8 text-white" fill="currentColor" />
              </button>

              <h2 className="text-2xl md:text-3xl font-semibold text-white mb-2">
                Thank you for reading
              </h2>
              <p className="text-sm text-pink-100/85 leading-relaxed max-w-xs mx-auto mb-8">
                Truly means a lot that you took a minute to open this. No rush,
                whenever you feel like it.
              </p>

              <button
                type="button"
                onClick={handleReplay}
                className="relative z-30 touch-manipulation inline-flex items-center gap-2 rounded-full border border-pink-200/35 bg-white/10 px-6 py-2.5 text-xs font-medium text-pink-100 hover:bg-white/15 active:scale-95 transition cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Read again</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}