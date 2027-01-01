"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles, MailOpen, Check, RotateCcw } from "lucide-react";

// Floating hearts & sparkles background data
const floatingHearts = [
  { id: 1, left: "5%", delay: 0, duration: 14, size: 14, drift: 22 },
  { id: 2, left: "14%", delay: 3, duration: 17, size: 18, drift: -18 },
  { id: 3, left: "24%", delay: 1.5, duration: 13, size: 12, drift: 16 },
  { id: 4, left: "36%", delay: 4, duration: 16, size: 20, drift: -24 },
  { id: 5, left: "48%", delay: 2, duration: 15, size: 15, drift: 20 },
  { id: 6, left: "60%", delay: 5, duration: 18, size: 13, drift: -15 },
  { id: 7, left: "71%", delay: 0.8, duration: 12, size: 19, drift: 25 },
  { id: 8, left: "82%", delay: 3.5, duration: 16, size: 14, drift: -20 },
  { id: 9, left: "92%", delay: 1.2, duration: 14, size: 17, drift: 15 },
];

const twinkleStars = [
  { id: 1, top: "12%", left: "18%", delay: 0 },
  { id: 2, top: "20%", left: "78%", delay: 1.2 },
  { id: 3, top: "35%", left: "10%", delay: 2.1 },
  { id: 4, top: "68%", left: "88%", delay: 0.7 },
  { id: 5, top: "78%", left: "14%", delay: 1.8 },
  { id: 6, top: "15%", left: "50%", delay: 2.6 },
  { id: 7, top: "82%", left: "52%", delay: 0.4 },
  { id: 8, top: "45%", left: "92%", delay: 1.5 },
];

const burstHearts = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  angle: (i * 360) / 14,
  distance: 90 + (i % 3) * 35,
  size: 12 + (i % 3) * 5,
}));

export default function SecretNotePage() {
  const [stage, setStage] = useState("cover"); // "cover" | "letter" | "done"
  const [step, setStep] = useState(0); // 0 to 3 for progressive reveal
  const [showBurst, setShowBurst] = useState(false);

  // Page ko Google Search aur bots se hidden rakhne ke liye
  useEffect(() => {
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
    return () => {
      document.head.removeChild(meta);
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

  const handleOpen = () => {
    setStage("letter");
    setStep(0);
    setShowBurst(true);
    setTimeout(() => setShowBurst(false), 1200);
  };

  const handleFinish = () => {
    setStage("done");
    setShowBurst(true);
    setTimeout(() => setShowBurst(false), 1400);
  };

  const handleReplay = () => {
    setStage("cover");
    setStep(0);
  };

  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-[#230611] via-[#4d0d27] to-[#19040c] text-rose-50 flex items-center justify-center px-5 py-12 select-none">
      {/* Animated Ambient Gradient Orbs */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 30, 0],
          y: [0, -20, 0],
          opacity: [0.35, 0.6, 0.35],
        }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-28 -left-24 h-96 w-96 rounded-full bg-pink-500/45 blur-[120px]"
      />
      <motion.div
        animate={{
          scale: [1, 1.25, 1],
          x: [0, -25, 0],
          y: [0, 25, 0],
          opacity: [0.3, 0.55, 0.3],
        }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -bottom-28 -right-24 h-[26rem] w-[26rem] rounded-full bg-rose-500/40 blur-[130px]"
      />
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.15, 0.3, 0.15] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[32rem] w-[32rem] rounded-full bg-fuchsia-500/25 blur-[140px]"
      />

      {/* Twinkling Soft Sparkles */}
      <div className="pointer-events-none absolute inset-0">
        {twinkleStars.map((star) => (
          <motion.div
            key={star.id}
            animate={{ opacity: [0.15, 0.85, 0.15], scale: [0.8, 1.2, 0.8] }}
            transition={{
              duration: 3.5,
              delay: star.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{ top: star.top, left: star.left }}
            className="absolute text-pink-200/70"
          >
            <Sparkles size={14} />
          </motion.div>
        ))}
      </div>

      {/* Floating Hearts Layer */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {floatingHearts.map((item) => (
          <motion.div
            key={item.id}
            initial={{ y: "108vh", opacity: 0 }}
            animate={{
              y: "-12vh",
              opacity: [0, 0.5, 0.55, 0],
              x: [0, item.drift, -item.drift, 0],
              rotate: [0, 12, -12, 0],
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

      {/* Heart Burst Effect on Button Click */}
      <AnimatePresence>
        {showBurst && (
          <div className="pointer-events-none fixed inset-0 flex items-center justify-center z-50">
            {burstHearts.map((b) => {
              const rad = (b.angle * Math.PI) / 180;
              const x = Math.cos(rad) * b.distance;
              const y = Math.sin(rad) * b.distance;
              return (
                <motion.div
                  key={b.id}
                  initial={{ x: 0, y: 0, scale: 0.4, opacity: 1 }}
                  animate={{ x, y, scale: 1.1, opacity: 0 }}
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

      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-lg">
        <AnimatePresence mode="wait">
          {/* STAGE 1: COVER / ENVELOPE */}
          {stage === "cover" && (
            <motion.div
              key="cover"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: -24 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="relative overflow-hidden rounded-[2rem] border border-pink-200/25 bg-white/10 backdrop-blur-2xl p-9 md:p-11 text-center shadow-[0_25px_80px_rgba(244,63,94,0.3)]"
            >
              {/* Top Gloss Line */}
              <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-pink-200/60 to-transparent" />

              <p className="text-[11px] uppercase tracking-[0.28em] text-pink-200/80 mb-6">
                Private Note · Just For You
              </p>

              {/* Glowing Heart Seal */}
              <div className="relative mx-auto mb-7 h-20 w-20 flex items-center justify-center">
                <motion.div
                  animate={{ scale: [1, 1.35, 1], opacity: [0.45, 0.1, 0.45] }}
                  transition={{ duration: 2.2, repeat: Infinity }}
                  className="absolute inset-0 rounded-full bg-rose-400/50 blur-md"
                />
                <motion.div
                  animate={{ scale: [1, 1.08, 1] }}
                  transition={{ duration: 1.8, repeat: Infinity }}
                  className="relative flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-tr from-rose-500 via-pink-500 to-rose-300 shadow-[0_10px_30px_rgba(244,63,94,0.5)]"
                >
                  <Heart className="h-9 w-9 text-white" fill="currentColor" />
                </motion.div>
              </div>

              <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-white mb-3">
                Hey Lisha
              </h1>
              <p className="text-sm md:text-[15px] text-pink-100/80 leading-relaxed max-w-xs mx-auto mb-9">
                I wrote one quiet, honest note for you. Take a second whenever
                you&apos;re free—no pressure at all.
              </p>

              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={handleOpen}
                className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-rose-400 px-8 py-3.5 text-sm font-medium text-white shadow-[0_10px_30px_rgba(244,63,94,0.45)] transition hover:brightness-110 cursor-pointer"
              >
                <MailOpen className="h-4 w-4" />
                <span>Open Note</span>
              </motion.button>
            </motion.div>
          )}

          {/* STAGE 2: INTERACTIVE LETTER */}
          {stage === "letter" && (
            <motion.div
              key="letter"
              initial={{ opacity: 0, y: 28, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.96 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="relative overflow-hidden rounded-[2rem] border border-pink-200/25 bg-white/10 backdrop-blur-2xl p-7 md:p-10 shadow-[0_25px_80px_rgba(244,63,94,0.3)]"
            >
              <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-pink-200/60 to-transparent" />

              {/* Header */}
              <div className="flex items-center justify-between mb-6">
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

              <h1 className="text-2xl md:text-3xl font-semibold text-white mb-6">
                Hey Lisha,
              </h1>

              {/* Progressive Paragraph Reveal */}
              <div className="space-y-4">
                {paragraphs.map((item, idx) =>
                  idx <= step ? (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, ease: "easeOut" }}
                      className={
                        item.highlight
                          ? "rounded-2xl border border-pink-300/30 bg-gradient-to-r from-rose-500/20 via-pink-500/20 to-rose-400/15 p-4 shadow-inner"
                          : "rounded-2xl bg-white/[0.04] border border-white/10 p-4"
                      }
                    >
                      <p className="text-[10px] uppercase tracking-[0.2em] text-pink-200/75 mb-1.5">
                        {item.label}
                      </p>
                      <p
                        className={`text-[15px] leading-relaxed ${
                          item.highlight
                            ? "text-white font-medium"
                            : "text-pink-50/90"
                        }`}
                      >
                        {item.text}
                      </p>
                    </motion.div>
                  ) : null
                )}
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex items-center justify-between gap-3">
                {step < paragraphs.length - 1 ? (
                  <>
                    <button
                      onClick={() => setStep(paragraphs.length - 1)}
                      className="text-xs text-pink-200/70 hover:text-pink-100 transition cursor-pointer"
                    >
                      Show all
                    </button>
                    <motion.button
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => setStep((s) => s + 1)}
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 px-6 py-2.5 text-sm font-medium text-white shadow-lg shadow-rose-500/35 cursor-pointer"
                    >
                      <span>Read next</span>
                      <Sparkles className="h-3.5 w-3.5" />
                    </motion.button>
                  </>
                ) : (
                  <div className="w-full pt-5 border-t border-pink-200/20">
                    <div className="flex items-end justify-between mb-6">
                      <div>
                        <p className="text-sm text-pink-200/80">Stay in touch</p>
                        <p className="text-lg font-semibold text-white mt-0.5">
                          Aayush panchal
                        </p>
                        <p className="text-xs text-pink-200/70">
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

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={handleFinish}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-rose-400 py-3 text-sm font-medium text-white shadow-[0_10px_28px_rgba(244,63,94,0.4)] cursor-pointer"
                    >
                      <Check className="h-4 w-4" />
                      <span>I read it</span>
                    </motion.button>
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
              transition={{ duration: 0.55 }}
              className="relative overflow-hidden rounded-[2rem] border border-pink-200/25 bg-white/10 backdrop-blur-2xl p-10 text-center shadow-[0_25px_80px_rgba(244,63,94,0.3)]"
            >
              <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-pink-200/60 to-transparent" />

              <motion.div
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 1.8, repeat: Infinity }}
                className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-tr from-rose-500 to-pink-400 shadow-lg shadow-rose-500/45"
              >
                <Heart className="h-8 w-8 text-white" fill="currentColor" />
              </motion.div>

              <h2 className="text-2xl md:text-3xl font-semibold text-white mb-2">
                Thank you for reading
              </h2>
              <p className="text-sm text-pink-100/80 leading-relaxed max-w-xs mx-auto mb-8">
                Truly means a lot that you took a minute to open this. No rush,
                whenever you feel like it.
              </p>

              <button
                onClick={handleReplay}
                className="inline-flex items-center gap-2 rounded-full border border-pink-200/30 bg-white/5 px-5 py-2 text-xs text-pink-100 hover:bg-white/10 transition cursor-pointer"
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