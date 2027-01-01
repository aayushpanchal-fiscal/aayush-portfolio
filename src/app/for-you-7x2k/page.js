"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  Sparkles,
  Lock,
  Unlock,
  MailOpen,
  RotateCcw,
  Star,
  ArrowRight,
  Check,
} from "lucide-react";

// Background ambient data
const floatingPetals = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left: `${(i * 7.5 + 3) % 96}%`,
  delay: (i * 0.9) % 6,
  duration: 13 + (i % 5) * 2.5,
  size: 10 + (i % 4) * 4,
  drift: i % 2 === 0 ? 22 : -22,
  rotate: i % 2 === 0 ? 24 : -24,
}));

const twinkleStars = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  top: `${(i * 17 + 8) % 90}%`,
  left: `${(i * 23 + 5) % 92}%`,
  delay: (i * 0.6) % 3,
}));

const burstParticles = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  angle: (i * 360) / 24,
  distance: 70 + (i % 4) * 38,
  size: 10 + (i % 3) * 5,
  isStar: i % 3 === 0,
}));

const promiseCards = [
  {
    id: 0,
    title: "Promise #1",
    subtitle: "Tap to unlock",
    content:
      "I won't keep messaging you again and again or disturb you with requests I promise Just please talk to me as a good friend.",
  },
  {
    id: 1,
    title: "About Insta",
    subtitle: "Tap to unlock",
    content:
      "Just accept my Insta request as a friend if you're okay with it. I promise I won't message you again and again after that.",
  },
  {
    id: 2,
    title: "One Small Request",
    subtitle: "Tap to unlock",
    content:
      "One small request from my side—please accept my Insta request as a friend I don't message you repeatedly.",
  },
];

export default function SecretSurprisePage() {
  // Stages: "envelope" -> "cards" -> "letter" -> "finale"
  const [stage, setStage] = useState("envelope");
  const [sealBroken, setSealBroken] = useState(false);
  const [unlocked, setUnlocked] = useState([false, false, false]);
  const [burstKey, setBurstKey] = useState(0);
  const [showBurst, setShowBurst] = useState(false);
  const [confettiRain, setConfettiRain] = useState(false);
  const [smileCount, setSmileCount] = useState(0);
  const burstTimer = useRef(null);

  // Google Search / bots se 100% hidden
  useEffect(() => {
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
    return () => {
      if (document.head.contains(meta)) {
        document.head.removeChild(meta);
      }
      if (burstTimer.current) clearTimeout(burstTimer.current);
    };
  }, []);

  const triggerBurst = () => {
    setBurstKey((k) => k + 1);
    setShowBurst(true);
    if (burstTimer.current) clearTimeout(burstTimer.current);
    burstTimer.current = setTimeout(() => setShowBurst(false), 1200);
  };

  const handleBreakSeal = () => {
    if (sealBroken) return;
    setSealBroken(true);
    triggerBurst();
    setTimeout(() => {
      setStage("cards");
    }, 650);
  };

  const handleUnlockCard = (idx) => {
    setUnlocked((prev) => {
      if (prev[idx]) return prev;
      const next = [...prev];
      next[idx] = true;
      return next;
    });
    triggerBurst();
  };

  const allUnlocked = unlocked.every(Boolean);

  const handleGoToLetter = () => {
    setStage("letter");
    triggerBurst();
  };

  const handleGoToFinale = () => {
    setStage("finale");
    setConfettiRain(true);
    triggerBurst();
  };

  const handleSmileTap = () => {
    setSmileCount((c) => c + 1);
    triggerBurst();
    setConfettiRain(true);
  };

  const handleReplay = () => {
    setStage("envelope");
    setSealBroken(false);
    setUnlocked([false, false, false]);
    setConfettiRain(false);
    setSmileCount(0);
  };

  return (
    <main className="relative min-h-[100dvh] w-full overflow-x-hidden bg-gradient-to-br from-[#1b030c] via-[#4a0b24] to-[#120208] text-rose-50 flex items-center justify-center px-4 py-10">
      {/* Live Velvet Aurora Background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <motion.div
          animate={{
            scale: [1, 1.25, 1],
            x: [0, 40, 0],
            y: [0, -30, 0],
            opacity: [0.35, 0.65, 0.35],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-32 -left-24 h-80 w-80 md:h-[28rem] md:w-[28rem] rounded-full bg-pink-500/45 blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -35, 0],
            y: [0, 35, 0],
            opacity: [0.3, 0.58, 0.3],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-32 -right-24 h-80 w-80 md:h-[30rem] md:w-[30rem] rounded-full bg-rose-500/45 blur-[130px]"
        />
        <motion.div
          animate={{ scale: [1, 1.18, 1], opacity: [0.14, 0.3, 0.14] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 md:h-[36rem] md:w-[36rem] rounded-full bg-fuchsia-500/25 blur-[150px]"
        />
      </div>

      {/* Twinkling Stars */}
      <div className="pointer-events-none fixed inset-0 z-0">
        {twinkleStars.map((s) => (
          <motion.div
            key={s.id}
            animate={{ opacity: [0.12, 0.9, 0.12], scale: [0.7, 1.25, 0.7] }}
            transition={{
              duration: 3 + (s.id % 3),
              delay: s.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{ top: s.top, left: s.left }}
            className="absolute text-pink-200/75"
          >
            <Sparkles size={12} />
          </motion.div>
        ))}
      </div>

      {/* Floating Hearts / Petals */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        {floatingPetals.map((p) => (
          <motion.div
            key={p.id}
            initial={{ y: "108vh", opacity: 0 }}
            animate={{
              y: "-12vh",
              opacity: [0, 0.55, 0.55, 0],
              x: [0, p.drift, -p.drift, 0],
              rotate: [0, p.rotate, -p.rotate, 0],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{ left: p.left }}
            className="absolute text-pink-300/55"
          >
            <Heart size={p.size} fill="currentColor" />
          </motion.div>
        ))}
      </div>

      {/* Falling Celebration Rain on Finale */}
      <AnimatePresence>
        {confettiRain && (
          <div className="pointer-events-none fixed inset-0 overflow-hidden z-10">
            {Array.from({ length: 18 }).map((_, i) => (
              <motion.div
                key={`rain-${i}`}
                initial={{
                  y: "-10vh",
                  x: `${(i * 6) % 100}vw`,
                  opacity: 0.9,
                  rotate: 0,
                }}
                animate={{
                  y: "110vh",
                  rotate: i % 2 === 0 ? 360 : -360,
                  opacity: [0.9, 0.85, 0],
                }}
                transition={{
                  duration: 3.8 + (i % 4) * 0.8,
                  delay: (i * 0.18) % 2,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute text-rose-300/80"
              >
                {i % 2 === 0 ? (
                  <Heart size={13 + (i % 3) * 3} fill="currentColor" />
                ) : (
                  <Star size={11 + (i % 3) * 2} fill="currentColor" />
                )}
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Center Particle Burst on Every Tap */}
      <AnimatePresence>
        {showBurst && (
          <div
            key={burstKey}
            className="pointer-events-none fixed inset-0 flex items-center justify-center z-40"
          >
            {burstParticles.map((b) => {
              const rad = (b.angle * Math.PI) / 180;
              const x = Math.cos(rad) * b.distance;
              const y = Math.sin(rad) * b.distance;
              return (
                <motion.div
                  key={b.id}
                  initial={{ x: 0, y: 0, scale: 0.3, opacity: 1 }}
                  animate={{ x, y, scale: 1.15, opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.95, ease: "easeOut" }}
                  className={
                    b.isStar ? "absolute text-amber-200" : "absolute text-pink-300"
                  }
                >
                  {b.isStar ? (
                    <Sparkles size={b.size} />
                  ) : (
                    <Heart size={b.size} fill="currentColor" />
                  )}
                </motion.div>
              );
            })}
          </div>
        )}
      </AnimatePresence>

      {/* Main Interactive Card Stage */}
      <div className="relative z-20 w-full max-w-lg">
        <AnimatePresence mode="wait">
          {/* STAGE 1: 3D WAX-SEALED ENVELOPE */}
          {stage === "envelope" && (
            <motion.div
              key="envelope"
              initial={{ opacity: 0, scale: 0.9, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: -24 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="relative overflow-hidden rounded-[2.2rem] border border-pink-200/30 bg-white/10 backdrop-blur-2xl p-8 md:p-11 text-center shadow-[0_30px_90px_rgba(244,63,94,0.36)]"
            >
              <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-pink-200/75 to-transparent" />

              <p className="text-[11px] uppercase tracking-[0.3em] text-pink-200/85 mb-6">
                Secret Delivery · For Lisha
              </p>

              {/* Envelope Visual */}
              <div className="relative mx-auto mb-7 w-60 h-40 rounded-2xl bg-gradient-to-br from-rose-500/35 via-pink-500/25 to-rose-900/40 border border-pink-200/35 shadow-2xl flex items-center justify-center overflow-hidden">
                {/* Envelope Top Flap */}
                <motion.div
                  animate={
                    sealBroken
                      ? { rotateX: 165, opacity: 0.25, y: -18 }
                      : { rotateX: 0, opacity: 1, y: 0 }
                  }
                  transition={{ duration: 0.55, ease: "easeInOut" }}
                  style={{ transformOrigin: "top center" }}
                  className="pointer-events-none absolute top-0 inset-x-0 h-20 bg-gradient-to-b from-pink-300/35 to-rose-500/20 clip-path-flap border-b border-pink-200/30"
                />

                {/* Pulsing Wax Seal Button */}
                <button
                  type="button"
                  onClick={handleBreakSeal}
                  aria-label="Break the seal"
                  className="relative z-30 pointer-events-auto touch-manipulation flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-tr from-rose-600 via-pink-500 to-rose-300 shadow-[0_0_30px_rgba(244,63,94,0.75)] border-2 border-pink-100/60 active:scale-90 transition cursor-pointer"
                >
                  <motion.div
                    animate={sealBroken ? { scale: 1.5, opacity: 0 } : { scale: [1, 1.12, 1] }}
                    transition={{ duration: 1.6, repeat: sealBroken ? 0 : Infinity }}
                  >
                    <Heart className="h-7 w-7 text-white" fill="currentColor" />
                  </motion.div>
                </button>
              </div>

              <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-white mb-2.5">
                Hey Lisha
              </h1>
              <p className="text-sm text-pink-100/85 leading-relaxed max-w-xs mx-auto mb-8">
                A small surprise is waiting inside. Tap the heart seal to open
                it—no pressure at all.
              </p>

              <button
                type="button"
                onClick={handleBreakSeal}
                className="relative z-30 pointer-events-auto touch-manipulation inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-rose-400 px-9 py-4 text-sm font-medium text-white shadow-[0_12px_34px_rgba(244,63,94,0.5)] active:scale-95 transition cursor-pointer"
              >
                <MailOpen className="h-4 w-4" />
                <span>Tap to Break Seal</span>
              </button>
            </motion.div>
          )}

          {/* STAGE 2: 3 INTERACTIVE UNLOCKABLE PROMISE CARDS */}
          {stage === "cards" && (
            <motion.div
              key="cards"
              initial={{ opacity: 0, y: 24, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.5 }}
              className="relative overflow-hidden rounded-[2.2rem] border border-pink-200/30 bg-white/10 backdrop-blur-2xl p-6 md:p-9 shadow-[0_30px_90px_rgba(244,63,94,0.36)]"
            >
              <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-pink-200/75 to-transparent" />

              <div className="text-center mb-6">
                <p className="text-[11px] uppercase tracking-[0.25em] text-pink-200/85 mb-2">
                  3 Tiny Notes · Tap Each Card
                </p>
                <h2 className="text-2xl md:text-3xl font-semibold text-white">
                  Unlock my promise
                </h2>
              </div>

              <div className="space-y-3.5 relative z-30">
                {promiseCards.map((card, idx) => {
                  const isOpen = unlocked[idx];
                  return (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => handleUnlockCard(idx)}
                      className={`w-full text-left touch-manipulation pointer-events-auto rounded-2xl border p-4 transition-all duration-300 active:scale-[0.98] cursor-pointer ${
                        isOpen
                          ? "border-pink-300/45 bg-gradient-to-r from-rose-500/25 via-pink-500/20 to-rose-400/15 shadow-inner"
                          : "border-white/20 bg-white/[0.06] hover:bg-white/[0.11]"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-xs font-medium uppercase tracking-[0.18em] text-pink-200 flex items-center gap-2">
                          {isOpen ? (
                            <Unlock className="h-3.5 w-3.5 text-pink-300" />
                          ) : (
                            <Lock className="h-3.5 w-3.5 text-pink-200/70" />
                          )}
                          {card.title}
                        </span>
                        <span className="text-[10px] text-pink-200/70">
                          {isOpen ? "Unlocked ✨" : card.subtitle}
                        </span>
                      </div>

                      {isOpen ? (
                        <motion.p
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-[14.5px] leading-relaxed text-white"
                        >
                          {card.content}
                        </motion.p>
                      ) : (
                        <p className="text-xs text-pink-100/60">
                          Tap here to reveal what&apos;s inside...
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="mt-7 relative z-30 flex items-center justify-between gap-3">
                {!allUnlocked ? (
                  <button
                    type="button"
                    onClick={() => {
                      setUnlocked([true, true, true]);
                      triggerBurst();
                    }}
                    className="touch-manipulation text-xs text-pink-200/80 hover:text-white px-2 py-2 cursor-pointer"
                  >
                    Unlock all
                  </button>
                ) : (
                  <span className="text-xs text-pink-200 flex items-center gap-1.5">
                    <Check className="h-3.5 w-3.5" /> All unlocked!
                  </span>
                )}

                <button
                  type="button"
                  onClick={handleGoToLetter}
                  className="touch-manipulation pointer-events-auto inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-rose-400 px-6 py-3 text-sm font-medium text-white shadow-lg shadow-rose-500/45 active:scale-95 transition cursor-pointer"
                >
                  <span>Read Full Note</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          )}

          {/* STAGE 3: FULL CINEMATIC LETTER */}
          {stage === "letter" && (
            <motion.div
              key="letter"
              initial={{ opacity: 0, y: 26, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.96 }}
              transition={{ duration: 0.55 }}
              className="relative overflow-hidden rounded-[2.2rem] border border-pink-200/30 bg-white/10 backdrop-blur-2xl p-7 md:p-10 shadow-[0_30px_90px_rgba(244,63,94,0.36)]"
            >
              <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-pink-200/75 to-transparent" />

              <div className="flex items-center gap-2 text-pink-200 text-xs uppercase tracking-[0.22em] mb-4">
                <Heart className="h-3.5 w-3.5 text-rose-400" fill="currentColor" />
                <span>The Full Note</span>
              </div>

              <h1 className="text-2xl md:text-3xl font-semibold text-white mb-5">
                Hey Lisha,
              </h1>

              <div className="space-y-4 text-[15px] leading-relaxed text-pink-50/95">
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                >
                  I won&apos;t keep messaging you again and again or disturb you
                  with requests I promise Just please talk to me as a good
                  friend.
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 }}
                >
                  Just accept my Insta request as a friend if you&apos;re okay
                  with it. I promise I won&apos;t message you again and again
                  after that.
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.55 }}
                >
                  And once again, really sorry for everything.
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.75 }}
                  className="rounded-2xl border border-pink-300/35 bg-gradient-to-r from-rose-500/25 via-pink-500/20 to-rose-400/15 p-4 text-white font-medium"
                >
                  One small request from my side—please accept my Insta request
                  as a friend I don&apos;t message you repeatedly.
                </motion.p>
              </div>

              <div className="mt-7 pt-5 border-t border-pink-200/25 flex items-end justify-between mb-6">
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
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-rose-400"
                >
                  <Heart className="h-6 w-6" fill="currentColor" />
                </motion.div>
              </div>

              <button
                type="button"
                onClick={handleGoToFinale}
                className="relative z-30 pointer-events-auto touch-manipulation w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-rose-400 py-3.5 text-sm font-medium text-white shadow-[0_12px_30px_rgba(244,63,94,0.48)] active:scale-95 transition cursor-pointer"
              >
                <Sparkles className="h-4 w-4" />
                <span>One Last Thing</span>
              </button>
            </motion.div>
          )}

          {/* STAGE 4: CELEBRATION FINALE */}
          {stage === "finale" && (
            <motion.div
              key="finale"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55 }}
              className="relative overflow-hidden rounded-[2.2rem] border border-pink-200/30 bg-white/10 backdrop-blur-2xl p-9 md:p-11 text-center shadow-[0_30px_90px_rgba(244,63,94,0.4)]"
            >
              <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-pink-200/75 to-transparent" />

              <button
                type="button"
                onClick={handleSmileTap}
                aria-label="Send a heart"
                className="relative z-30 pointer-events-auto touch-manipulation mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-tr from-rose-500 via-pink-500 to-rose-300 shadow-[0_0_40px_rgba(244,63,94,0.65)] active:scale-90 transition cursor-pointer"
              >
                <motion.div
                  animate={{ scale: [1, 1.15, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <Heart className="h-10 w-10 text-white" fill="currentColor" />
                </motion.div>
              </button>

              <h2 className="text-2xl md:text-3xl font-semibold text-white mb-2">
                Thank you for reading ✨
              </h2>
              <p className="text-sm text-pink-100/85 leading-relaxed max-w-xs mx-auto mb-6">
                Truly means a lot that you opened this. No rush at all—whenever
                you feel like it.
              </p>

              <p className="text-xs text-pink-200/80 mb-7">
                {smileCount === 0
                  ? "Tap the heart above for a little extra sparkle"
                  : `You popped ${smileCount} ${
                      smileCount === 1 ? "heart" : "hearts"
                    } 💗`}
              </p>

              <button
                type="button"
                onClick={handleReplay}
                className="relative z-30 pointer-events-auto touch-manipulation inline-flex items-center gap-2 rounded-full border border-pink-200/35 bg-white/10 px-6 py-2.5 text-xs font-medium text-pink-100 hover:bg-white/15 active:scale-95 transition cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Replay from start</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}