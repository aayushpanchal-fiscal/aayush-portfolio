"use client";

import { useEffect, useState, useRef, useCallback } from "react";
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
  Volume2,
  VolumeX,
} from "lucide-react";

const CARDS = [
  {
    id: 0,
    tag: "01 · Promise",
    title: "My First Promise",
    text: "I won't keep messaging you again and again or disturb you with requests I promise Just please talk to me as a good friend.",
  },
  {
    id: 1,
    tag: "02 · Instagram",
    title: "Just As a Friend",
    text: "Just accept my Insta request as a friend if you're okay with it. I promise I won't message you again and again after that.",
  },
  {
    id: 2,
    tag: "03 · Request",
    title: "One Small Request",
    text: "One small request from my side—please accept my Insta request as a friend I don't message you repeatedly.",
  },
];

const LETTER_LINES = [
  "I won't keep messaging you again and again or disturb you with requests I promise Just please talk to me as a good friend.",
  "Just accept my Insta request as a friend if you're okay with it. I promise I won't message you again and again after that.",
  "And once again, really sorry for everything.",
  "One small request from my side—please accept my Insta request as a friend I don't message you repeatedly.",
];

export default function UltraSecretSurprisePage() {
  const [stage, setStage] = useState("intro"); // intro | cards | letter | finale
  const [opening, setOpening] = useState(false);
  const [flipped, setFlipped] = useState([false, false, false]);
  const [visibleLines, setVisibleLines] = useState(1);
  const [heartCount, setHeartCount] = useState(0);
  const [muted, setMuted] = useState(true);

  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const ambientRef = useRef([]);
  const rafRef = useRef(null);
  const fireworksTimerRef = useRef(null);

  // Google Search / bots se 100% hidden
  useEffect(() => {
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
    return () => {
      if (document.head.contains(meta)) document.head.removeChild(meta);
    };
  }, []);

  // Spawn explosion particles at (x, y)
  const spawnBurst = useCallback((x, y, count = 26) => {
    const colors = [
      "#ff4d8d",
      "#ff7aa2",
      "#ffb3c6",
      "#ffd6e0",
      "#fb7185",
      "#fde68a",
    ];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const speed = 1.8 + Math.random() * 5.2;
      particlesRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.8,
        size: 3 + Math.random() * 5,
        life: 1,
        decay: 0.012 + Math.random() * 0.016,
        color: colors[Math.floor(Math.random() * colors.length)],
        isHeart: Math.random() > 0.42,
      });
    }
  }, []);

  // Helper to draw a crisp canvas heart
  const drawHeart = (ctx, x, y, size, color, alpha) => {
    ctx.save();
    ctx.globalAlpha = Math.max(0, alpha);
    ctx.translate(x, y);
    ctx.fillStyle = color;
    ctx.beginPath();
    const s = size * 0.55;
    ctx.moveTo(0, s * 0.35);
    ctx.bezierCurveTo(-s, -s * 0.6, -s * 2, s * 0.4, 0, s * 1.6);
    ctx.bezierCurveTo(s * 2, s * 0.4, s, -s * 0.6, 0, s * 0.35);
    ctx.fill();
    ctx.restore();
  };

  // Live 60FPS HTML5 Canvas Particle + Bokeh + Sparkle Engine
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Initialize floating bokeh dust & tiny hearts
    ambientRef.current = Array.from({ length: 42 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vy: -0.25 - Math.random() * 0.55,
      vx: (Math.random() - 0.5) * 0.3,
      size: 2 + Math.random() * 4.5,
      alpha: 0.15 + Math.random() * 0.4,
      isHeart: Math.random() > 0.65,
      color: Math.random() > 0.5 ? "#ff8fab" : "#ffb3c6",
      wobble: Math.random() * Math.PI * 2,
    }));

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Ambient drifting layer
      for (const p of ambientRef.current) {
        p.wobble += 0.015;
        p.x += p.vx + Math.sin(p.wobble) * 0.25;
        p.y += p.vy;
        if (p.y < -20) {
          p.y = canvas.height + 20;
          p.x = Math.random() * canvas.width;
        }
        if (p.x < -20) p.x = canvas.width + 20;
        if (p.x > canvas.width + 20) p.x = -20;

        if (p.isHeart) {
          drawHeart(ctx, p.x, p.y, p.size * 1.4, p.color, p.alpha);
        } else {
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.6, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      // Burst / Firework particles
      const alive = [];
      for (const b of particlesRef.current) {
        b.x += b.vx;
        b.y += b.vy;
        b.vy += 0.08; // gentle gravity
        b.vx *= 0.985;
        b.life -= b.decay;

        if (b.life > 0) {
          if (b.isHeart) {
            drawHeart(ctx, b.x, b.y, b.size * 1.6, b.color, b.life);
          } else {
            ctx.save();
            ctx.globalAlpha = b.life;
            ctx.fillStyle = b.color;
            ctx.shadowBlur = 10;
            ctx.shadowColor = b.color;
            ctx.beginPath();
            ctx.arc(b.x, b.y, b.size * 0.65, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
          alive.push(b);
        }
      }
      particlesRef.current = alive;

      rafRef.current = requestAnimationFrame(animate);
    };

    animate();
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
    };
  }, []);

  // Gentle auto-fireworks in Finale stage
  useEffect(() => {
    if (stage !== "finale") return;
    const fire = () => {
      const x = window.innerWidth * (0.18 + Math.random() * 0.64);
      const y = window.innerHeight * (0.18 + Math.random() * 0.42);
      spawnBurst(x, y, 22);
    };
    fire();
    fireworksTimerRef.current = setInterval(fire, 1400);
    return () => clearInterval(fireworksTimerRef.current);
  }, [stage, spawnBurst]);

  // Progressive line reveal in Letter stage
  useEffect(() => {
    if (stage !== "letter") return;
    if (visibleLines >= LETTER_LINES.length) return;
    const t = setTimeout(() => {
      setVisibleLines((v) => v + 1);
    }, 1100);
    return () => clearTimeout(t);
  }, [stage, visibleLines]);

  const handleGlobalTap = (e) => {
    const x = e.clientX ?? window.innerWidth / 2;
    const y = e.clientY ?? window.innerHeight / 2;
    spawnBurst(x, y, 10);
  };

  const handleOpenEnvelope = (e) => {
    e.stopPropagation();
    if (opening) return;
    setOpening(true);
    spawnBurst(window.innerWidth / 2, window.innerHeight / 2, 42);
    setTimeout(() => {
      setStage("cards");
    }, 750);
  };

  const handleFlipCard = (idx, e) => {
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 22);
    setFlipped((prev) => {
      const next = [...prev];
      next[idx] = !next[idx];
      return next;
    });
  };

  const handleUnlockAll = (e) => {
    e.stopPropagation();
    setFlipped([true, true, true]);
    spawnBurst(window.innerWidth / 2, window.innerHeight / 2, 30);
  };

  const handleToLetter = (e) => {
    e.stopPropagation();
    setStage("letter");
    setVisibleLines(1);
    spawnBurst(window.innerWidth / 2, window.innerHeight / 2, 34);
  };

  const handleToFinale = (e) => {
    e.stopPropagation();
    setStage("finale");
    spawnBurst(window.innerWidth / 2, window.innerHeight / 2, 50);
  };

  const handlePopHeart = (e) => {
    e.stopPropagation();
    setHeartCount((c) => c + 1);
    const rect = e.currentTarget.getBoundingClientRect();
    spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 36);
  };

  const handleReplay = (e) => {
    e.stopPropagation();
    setStage("intro");
    setOpening(false);
    setFlipped([false, false, false]);
    setVisibleLines(1);
    setHeartCount(0);
  };

  const allFlipped = flipped.every(Boolean);

  return (
    <main
      onClick={handleGlobalTap}
      className="relative min-h-[100dvh] w-full overflow-x-hidden bg-[#140209] text-rose-50 flex items-center justify-center px-4 py-10"
    >
      {/* Rich Velvet Gradient Base */}
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(236,72,153,0.32),transparent_48%),radial-gradient(circle_at_80%_75%,rgba(244,63,94,0.34),transparent_50%),radial-gradient(circle_at_50%_50%,rgba(88,12,42,0.85),#140209_85%)] z-0" />

      {/* Animated Aurora Blobs */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <motion.div
          animate={{
            x: [0, 50, -20, 0],
            y: [0, -30, 30, 0],
            scale: [1, 1.25, 1.05, 1],
          }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-24 -left-24 h-80 w-80 md:h-[28rem] md:w-[28rem] rounded-full bg-pink-500/35 blur-[120px]"
        />
        <motion.div
          animate={{
            x: [0, -45, 25, 0],
            y: [0, 40, -25, 0],
            scale: [1, 1.3, 1.1, 1],
          }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-24 -right-24 h-80 w-80 md:h-[30rem] md:w-[30rem] rounded-full bg-rose-500/35 blur-[130px]"
        />
      </div>

      {/* Live 60FPS Particle Engine Canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-10 h-full w-full"
      />

      {/* Subtle top-right toggle (visual vibe indicator) */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setMuted((m) => !m);
          spawnBurst(window.innerWidth - 40, 36, 12);
        }}
        aria-label="Sparkle pulse"
        className="fixed top-4 right-4 z-40 touch-manipulation flex h-9 w-9 items-center justify-center rounded-full border border-pink-200/25 bg-white/10 backdrop-blur-md text-pink-200 hover:bg-white/15 active:scale-90 transition cursor-pointer"
      >
        {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
      </button>

      {/* Main Stage Container */}
      <div className="relative z-20 w-full max-w-lg">
        <AnimatePresence mode="wait">
          {/* STAGE 1: CINEMATIC 3D ENVELOPE */}
          {stage === "intro" && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, scale: 0.9, y: 26 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: -26 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="relative overflow-hidden rounded-[2.4rem] border border-pink-200/30 bg-white/[0.08] backdrop-blur-2xl p-8 md:p-11 text-center shadow-[0_30px_100px_rgba(244,63,94,0.38)]"
            >
              {/* Top Shimmer Highlight */}
              <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-pink-200/80 to-transparent" />

              <motion.p
                animate={{ opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 2.6, repeat: Infinity }}
                className="text-[11px] uppercase tracking-[0.32em] text-pink-200/90 mb-7"
              >
                Private Experience · For Lisha
              </motion.p>

              {/* 3D Animated Envelope Box */}
              <div className="relative mx-auto mb-8 w-64 h-44 flex items-center justify-center">
                {/* Shockwave Rings */}
                <motion.div
                  animate={{ scale: [0.9, 1.38], opacity: [0.5, 0] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut" }}
                  className="pointer-events-none absolute h-32 w-32 rounded-full border border-pink-300/50"
                />
                <motion.div
                  animate={{ scale: [0.9, 1.65], opacity: [0.35, 0] }}
                  transition={{
                    duration: 2.4,
                    delay: 0.8,
                    repeat: Infinity,
                    ease: "easeOut",
                  }}
                  className="pointer-events-none absolute h-32 w-32 rounded-full border border-rose-300/40"
                />

                {/* Envelope Body */}
                <div className="relative w-60 h-40 rounded-2xl bg-gradient-to-br from-rose-500/45 via-pink-500/30 to-rose-900/60 border border-pink-200/40 shadow-[0_20px_50px_rgba(244,63,94,0.4)] overflow-hidden">
                  {/* Rising mini letter preview inside */}
                  <motion.div
                    animate={opening ? { y: -38, opacity: 1 } : { y: 12, opacity: 0.85 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="pointer-events-none mx-auto mt-6 w-48 h-24 rounded-xl bg-gradient-to-b from-rose-50 to-pink-100 shadow-lg flex flex-col items-center justify-center text-rose-600 px-3"
                  >
                    <Heart className="h-4 w-4 mb-1 text-rose-500" fill="currentColor" />
                    <span className="text-[11px] font-semibold tracking-wide">
                      Just one honest note
                    </span>
                  </motion.div>

                  {/* Envelope Flap */}
                  <motion.div
                    animate={opening ? { y: -55, opacity: 0 } : { y: 0, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-pink-400/55 to-rose-600/45 border-b border-pink-100/40 backdrop-blur-sm"
                  />

                  {/* Glowing Wax Seal Button */}
                  <button
                    type="button"
                    onClick={handleOpenEnvelope}
                    aria-label="Open envelope"
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-auto touch-manipulation flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-tr from-rose-600 via-pink-500 to-rose-300 border-2 border-pink-100/75 shadow-[0_0_35px_rgba(244,63,94,0.85)] active:scale-90 transition cursor-pointer"
                  >
                    <motion.div
                      animate={
                        opening
                          ? { scale: 1.6, opacity: 0 }
                          : { scale: [1, 1.14, 1] }
                      }
                      transition={{ duration: 1.5, repeat: opening ? 0 : Infinity }}
                    >
                      <Heart className="h-7 w-7 text-white" fill="currentColor" />
                    </motion.div>
                  </button>
                </div>
              </div>

              <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-white mb-2.5">
                Hey Lisha
              </h1>
              <p className="text-sm md:text-[15px] text-pink-100/85 leading-relaxed max-w-xs mx-auto mb-8">
                I made something quiet and special for you. Tap the glowing
                heart to unlock it.
              </p>

              <button
                type="button"
                onClick={handleOpenEnvelope}
                className="relative z-30 pointer-events-auto touch-manipulation inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-rose-400 px-10 py-4 text-sm font-medium text-white shadow-[0_14px_38px_rgba(244,63,94,0.55)] active:scale-95 hover:brightness-110 transition cursor-pointer"
              >
                <MailOpen className="h-4 w-4" />
                <span>Open Surprise</span>
              </button>
            </motion.div>
          )}

          {/* STAGE 2: 3D FLIP INTERACTIVE CARDS */}
          {stage === "cards" && (
            <motion.div
              key="cards"
              initial={{ opacity: 0, y: 26, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -22, scale: 0.95 }}
              transition={{ duration: 0.55 }}
              className="relative overflow-hidden rounded-[2.4rem] border border-pink-200/30 bg-white/[0.08] backdrop-blur-2xl p-6 md:p-9 shadow-[0_30px_100px_rgba(244,63,94,0.38)]"
            >
              <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-pink-200/80 to-transparent" />

              <div className="text-center mb-6">
                <p className="text-[11px] uppercase tracking-[0.28em] text-pink-200/90 mb-2">
                  Tap Each Card to Flip
                </p>
                <h2 className="text-2xl md:text-3xl font-semibold text-white">
                  3 honest notes
                </h2>
              </div>

              <div className="space-y-4 relative z-30">
                {CARDS.map((card, idx) => {
                  const isOpen = flipped[idx];
                  return (
                    <motion.button
                      key={card.id}
                      type="button"
                      onClick={(e) => handleFlipCard(idx, e)}
                      whileTap={{ scale: 0.97 }}
                      animate={{ rotateX: isOpen ? 0 : 0 }}
                      className={`w-full text-left touch-manipulation pointer-events-auto rounded-2xl border p-5 transition-all duration-500 cursor-pointer relative overflow-hidden ${
                        isOpen
                          ? "border-pink-300/55 bg-gradient-to-br from-rose-500/30 via-pink-500/20 to-fuchsia-500/15 shadow-[0_12px_32px_rgba(244,63,94,0.28)]"
                          : "border-white/20 bg-white/[0.06] hover:bg-white/[0.1]"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-pink-200 flex items-center gap-2">
                          {isOpen ? (
                            <Unlock className="h-3.5 w-3.5 text-pink-300" />
                          ) : (
                            <Lock className="h-3.5 w-3.5 text-pink-200/70" />
                          )}
                          {card.tag}
                        </span>
                        <span className="text-[11px] text-pink-200/75">
                          {isOpen ? "Unlocked ✨" : "Tap to flip"}
                        </span>
                      </div>

                      <AnimatePresence mode="wait">
                        {isOpen ? (
                          <motion.div
                            key="back"
                            initial={{ opacity: 0, rotateX: -75 }}
                            animate={{ opacity: 1, rotateX: 0 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                          >
                            <p className="text-sm font-semibold text-pink-200 mb-1">
                              {card.title}
                            </p>
                            <p className="text-[14.5px] leading-relaxed text-white">
                              {card.text}
                            </p>
                          </motion.div>
                        ) : (
                          <motion.p
                            key="front"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="text-xs text-pink-100/65"
                          >
                            Hidden note waiting inside — tap to reveal.
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </motion.button>
                  );
                })}
              </div>

              <div className="mt-7 relative z-30 flex items-center justify-between gap-3">
                {!allFlipped ? (
                  <button
                    type="button"
                    onClick={handleUnlockAll}
                    className="touch-manipulation text-xs text-pink-200/80 hover:text-white px-2 py-2 cursor-pointer"
                  >
                    Reveal all
                  </button>
                ) : (
                  <span className="text-xs text-pink-200 flex items-center gap-1.5">
                    <Check className="h-3.5 w-3.5" /> Ready for the full note
                  </span>
                )}

                <button
                  type="button"
                  onClick={handleToLetter}
                  className="touch-manipulation pointer-events-auto inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-rose-400 px-6 py-3 text-sm font-medium text-white shadow-[0_10px_28px_rgba(244,63,94,0.48)] active:scale-95 transition cursor-pointer"
                >
                  <span>Full Letter</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          )}

          {/* STAGE 3: CINEMATIC FULL LETTER */}
          {stage === "letter" && (
            <motion.div
              key="letter"
              initial={{ opacity: 0, y: 26, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -22, scale: 0.96 }}
              transition={{ duration: 0.55 }}
              className="relative overflow-hidden rounded-[2.4rem] border border-pink-200/30 bg-white/[0.08] backdrop-blur-2xl p-7 md:p-10 shadow-[0_30px_100px_rgba(244,63,94,0.38)]"
            >
              <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-pink-200/80 to-transparent" />

              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-pink-200 text-xs uppercase tracking-[0.22em]">
                  <Heart className="h-3.5 w-3.5 text-rose-400" fill="currentColor" />
                  <span>Full Letter</span>
                </div>

                {visibleLines < LETTER_LINES.length && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setVisibleLines(LETTER_LINES.length);
                    }}
                    className="relative z-30 touch-manipulation text-[11px] text-pink-200/80 hover:text-white cursor-pointer"
                  >
                    Show all
                  </button>
                )}
              </div>

              <h1 className="text-2xl md:text-3xl font-semibold text-white mb-5">
                Hey Lisha,
              </h1>

              <div className="space-y-4 text-[15px] leading-relaxed">
                {LETTER_LINES.slice(0, visibleLines).map((line, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, ease: "easeOut" }}
                    className={
                      i === LETTER_LINES.length - 1
                        ? "rounded-2xl border border-pink-300/40 bg-gradient-to-r from-rose-500/25 via-pink-500/20 to-rose-400/15 p-4 text-white font-medium shadow-inner"
                        : "text-pink-50/95"
                    }
                  >
                    {line}
                  </motion.p>
                ))}
              </div>

              {visibleLines >= LETTER_LINES.length && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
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
                      animate={{ scale: [1, 1.22, 1] }}
                      transition={{ duration: 1.9, repeat: Infinity }}
                      className="text-rose-400"
                    >
                      <Heart className="h-6 w-6" fill="currentColor" />
                    </motion.div>
                  </div>

                  <button
                    type="button"
                    onClick={handleToFinale}
                    className="relative z-30 pointer-events-auto touch-manipulation w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-rose-400 py-3.5 text-sm font-medium text-white shadow-[0_12px_34px_rgba(244,63,94,0.52)] active:scale-95 transition cursor-pointer"
                  >
                    <Sparkles className="h-4 w-4" />
                    <span>One Last Surprise</span>
                  </button>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* STAGE 4: GRAND FIREWORKS FINALE */}
          {stage === "finale" && (
            <motion.div
              key="finale"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="relative overflow-hidden rounded-[2.4rem] border border-pink-200/35 bg-white/[0.08] backdrop-blur-2xl p-9 md:p-11 text-center shadow-[0_30px_110px_rgba(244,63,94,0.45)]"
            >
              <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-pink-200/80 to-transparent" />

              <div className="inline-flex items-center gap-1.5 rounded-full border border-pink-200/30 bg-pink-500/15 px-3.5 py-1 text-[11px] uppercase tracking-[0.2em] text-pink-200 mb-6">
                <Star className="h-3 w-3 text-amber-200" fill="currentColor" />
                <span>Made just for you</span>
              </div>

              <button
                type="button"
                onClick={handlePopHeart}
                aria-label="Pop heart fireworks"
                className="relative z-30 pointer-events-auto touch-manipulation mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-tr from-rose-600 via-pink-500 to-rose-300 shadow-[0_0_50px_rgba(244,63,94,0.75)] border-2 border-pink-100/60 active:scale-90 transition cursor-pointer"
              >
                <motion.div
                  animate={{ scale: [1, 1.18, 1] }}
                  transition={{ duration: 1.4, repeat: Infinity }}
                >
                  <Heart className="h-11 w-11 text-white" fill="currentColor" />
                </motion.div>
              </button>

              <h2 className="text-2xl md:text-3xl font-semibold text-white mb-2">
                Thank you for reading ✨
              </h2>
              <p className="text-sm text-pink-100/85 leading-relaxed max-w-xs mx-auto mb-5">
                Truly means a lot that you opened this. No rush at all—whenever
                you feel like it.
              </p>

              <p className="text-xs text-pink-200/85 mb-8">
                {heartCount === 0
                  ? "Tap the heart (or anywhere) for more fireworks"
                  : `${heartCount} ${
                      heartCount === 1 ? "burst" : "bursts"
                    } sent 💗`}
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