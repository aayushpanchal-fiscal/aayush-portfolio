"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  Sparkles,
  MailOpen,
  RotateCcw,
  Star,
  ArrowRight,
  Volume2,
  VolumeX,
  Hand,
  CheckCircle2,
} from "lucide-react";

const LETTER_LINES = [
  "I won't keep messaging you again and again or disturb you with requests I promise Just please talk to me as a good friend.",
  "Just accept my Insta request as a friend if you're okay with it. I promise I won't message you again and again after that.",
  "And once again, really sorry for everything.",
  "One small request from my side—please accept my Insta request as a friend I don't message you repeatedly.",
];

// Soft dream-like Web Audio chime generator (no external MP3 required)
function playTone(freq, duration = 0.7, volume = 0.06, type = "sine") {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!window.__lishaAudioCtx) {
      window.__lishaAudioCtx = new AudioCtx();
    }
    const ctx = window.__lishaAudioCtx;
    if (ctx.state === "suspended") ctx.resume();

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(volume, ctx.currentTime + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration + 0.05);
  } catch {
    // ignore audio block errors
  }
}

export default function InteractiveSurprisePage() {
  // Stages: "envelope" -> "catch" -> "scratch" -> "letter" -> "finale"
  const [stage, setStage] = useState("envelope");
  const [opening, setOpening] = useState(false);
  const [soundOn, setSoundOn] = useState(true);

  // Stage 2: Catch 3 hearts mini-game
  const [caught, setCaught] = useState([false, false, false]);

  // Stage 3: Real scratch card
  const scratchCanvasRef = useRef(null);
  const isDrawingRef = useRef(false);
  const [scratchDone, setScratchDone] = useState(false);
  const [scratchPercent, setScratchPercent] = useState(0);

  // Stage 4: Letter
  const [visibleLines, setVisibleLines] = useState(1);

  // Stage 5: Finale
  const [heartCount, setHeartCount] = useState(0);

  // Background particle canvas
  const bgCanvasRef = useRef(null);
  const particlesRef = useRef([]);
  const ambientRef = useRef([]);
  const rafRef = useRef(null);
  const fwTimerRef = useRef(null);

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

  const chime = useCallback(
    (freq = 523.25) => {
      if (soundOn) playTone(freq, 0.85, 0.055, "sine");
    },
    [soundOn]
  );

  // Soft ambient chord on stage change
  const playChord = useCallback(
    (notes = [523.25, 659.25, 783.99]) => {
      if (!soundOn) return;
      notes.forEach((n, i) => {
        setTimeout(() => playTone(n, 1.2, 0.04, "triangle"), i * 110);
      });
    },
    [soundOn]
  );

  // Spawn canvas explosion particles
  const spawnBurst = useCallback((x, y, count = 28) => {
    const colors = [
      "#ff4d8d",
      "#ff7aa2",
      "#ffb3c6",
      "#ffd6e0",
      "#fb7185",
      "#fde68a",
    ];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
      const speed = 1.6 + Math.random() * 5.6;
      particlesRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.9,
        size: 3 + Math.random() * 5.5,
        life: 1,
        decay: 0.011 + Math.random() * 0.015,
        color: colors[Math.floor(Math.random() * colors.length)],
        isHeart: Math.random() > 0.38,
      });
    }
  }, []);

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

  // 60FPS Background Canvas Engine
  useEffect(() => {
    const canvas = bgCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    ambientRef.current = Array.from({ length: 46 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vy: -0.25 - Math.random() * 0.6,
      vx: (Math.random() - 0.5) * 0.3,
      size: 2 + Math.random() * 4.5,
      alpha: 0.14 + Math.random() * 0.42,
      isHeart: Math.random() > 0.62,
      color: Math.random() > 0.5 ? "#ff8fab" : "#ffb3c6",
      wobble: Math.random() * Math.PI * 2,
    }));

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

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

      const alive = [];
      for (const b of particlesRef.current) {
        b.x += b.vx;
        b.y += b.vy;
        b.vy += 0.085;
        b.vx *= 0.984;
        b.life -= b.decay;

        if (b.life > 0) {
          if (b.isHeart) {
            drawHeart(ctx, b.x, b.y, b.size * 1.65, b.color, b.life);
          } else {
            ctx.save();
            ctx.globalAlpha = b.life;
            ctx.fillStyle = b.color;
            ctx.shadowBlur = 12;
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

  // Setup Scratch Card Foil when stage === "scratch"
  useEffect(() => {
    if (stage !== "scratch") return;
    const canvas = scratchCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const w = canvas.offsetWidth || 320;
    const h = canvas.offsetHeight || 170;
    canvas.width = w;
    canvas.height = h;

    // Rose-gold shimmer foil gradient
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#fb7185");
    grad.addColorStop(0.35, "#f9a8d4");
    grad.addColorStop(0.65, "#fda4af");
    grad.addColorStop(1, "#e11d48");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle sparkle dots on foil
    for (let i = 0; i < 45; i++) {
      ctx.fillStyle = "rgba(255,255,255,0.35)";
      ctx.beginPath();
      ctx.arc(Math.random() * w, Math.random() * h, 1 + Math.random() * 2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Center prompt text on foil
    ctx.fillStyle = "rgba(255,255,255,0.95)";
    ctx.font = "600 15px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Scratch here with your finger ✨", w / 2, h / 2 + 5);
  }, [stage]);

  const checkScratchProgress = () => {
    const canvas = scratchCanvasRef.current;
    if (!canvas || scratchDone) return;
    const ctx = canvas.getContext("2d");
    const img = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let cleared = 0;
    const total = img.length / 4;
    for (let i = 3; i < img.length; i += 16) {
      if (img[i] === 0) cleared++;
    }
    const pct = Math.min(100, Math.round((cleared / (total / 4)) * 100));
    setScratchPercent(pct);
    if (pct >= 42) {
      setScratchDone(true);
      playChord([523.25, 659.25, 783.99, 1046.5]);
      spawnBurst(window.innerWidth / 2, window.innerHeight / 2, 42);
    }
  };

  const scratchAt = (clientX, clientY) => {
    const canvas = scratchCanvasRef.current;
    if (!canvas || scratchDone) return;
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const ctx = canvas.getContext("2d");
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();
    spawnBurst(clientX, clientY, 2);
    checkScratchProgress();
  };

  // Auto-fireworks in Finale
  useEffect(() => {
    if (stage !== "finale") return;
    const fire = () => {
      const x = window.innerWidth * (0.16 + Math.random() * 0.68);
      const y = window.innerHeight * (0.16 + Math.random() * 0.42);
      spawnBurst(x, y, 24);
    };
    fire();
    fwTimerRef.current = setInterval(fire, 1300);
    return () => clearInterval(fwTimerRef.current);
  }, [stage, spawnBurst]);

  // Progressive letter line reveal
  useEffect(() => {
    if (stage !== "letter" || visibleLines >= LETTER_LINES.length) return;
    const t = setTimeout(() => setVisibleLines((v) => v + 1), 1150);
    return () => clearTimeout(t);
  }, [stage, visibleLines]);

  const handleGlobalTap = (e) => {
    spawnBurst(e.clientX ?? window.innerWidth / 2, e.clientY ?? window.innerHeight / 2, 10);
  };

  const handleOpenEnvelope = (e) => {
    e.stopPropagation();
    if (opening) return;
    setOpening(true);
    playChord([440, 554.37, 659.25]);
    spawnBurst(window.innerWidth / 2, window.innerHeight / 2, 44);
    setTimeout(() => setStage("catch"), 720);
  };

  const handleCatchHeart = (idx, e) => {
    e.stopPropagation();
    if (caught[idx]) return;
    const notes = [523.25, 659.25, 783.99];
    chime(notes[idx]);
    const rect = e.currentTarget.getBoundingClientRect();
    spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 26);

    setCaught((prev) => {
      const next = [...prev];
      next[idx] = true;
      if (next.every(Boolean)) {
        setTimeout(() => {
          playChord([523.25, 659.25, 783.99, 1046.5]);
          setStage("scratch");
        }, 650);
      }
      return next;
    });
  };

  const handleReplay = (e) => {
    e.stopPropagation();
    setStage("envelope");
    setOpening(false);
    setCaught([false, false, false]);
    setScratchDone(false);
    setScratchPercent(0);
    setVisibleLines(1);
    setHeartCount(0);
  };

  const caughtCount = caught.filter(Boolean).length;

  return (
    <main
      onClick={handleGlobalTap}
      className="relative min-h-[100dvh] w-full overflow-x-hidden bg-[#130208] text-rose-50 flex items-center justify-center px-4 py-10"
    >
      {/* Velvet Gradient Base */}
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(236,72,153,0.34),transparent_48%),radial-gradient(circle_at_80%_75%,rgba(244,63,94,0.34),transparent_50%),radial-gradient(circle_at_50%_50%,rgba(88,12,42,0.88),#130208_85%)] z-0" />

      {/* Live Aurora Orbs */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <motion.div
          animate={{ x: [0, 50, -20, 0], y: [0, -30, 30, 0], scale: [1, 1.25, 1.05, 1] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-24 -left-24 h-80 w-80 md:h-[28rem] md:w-[28rem] rounded-full bg-pink-500/35 blur-[120px]"
        />
        <motion.div
          animate={{ x: [0, -45, 25, 0], y: [0, 40, -25, 0], scale: [1, 1.3, 1.1, 1] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-24 -right-24 h-80 w-80 md:h-[30rem] md:w-[30rem] rounded-full bg-rose-500/35 blur-[130px]"
        />
      </div>

      {/* 60FPS Particle Canvas */}
      <canvas ref={bgCanvasRef} className="pointer-events-none fixed inset-0 z-10 h-full w-full" />

      {/* Sound Toggle */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setSoundOn((s) => !s);
        }}
        aria-label="Toggle sound"
        className="fixed top-4 right-4 z-40 touch-manipulation flex items-center gap-1.5 rounded-full border border-pink-200/30 bg-white/10 backdrop-blur-md px-3 py-1.5 text-[11px] text-pink-100 hover:bg-white/15 active:scale-95 transition cursor-pointer"
      >
        {soundOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
        <span>{soundOn ? "Sound On" : "Muted"}</span>
      </button>

      {/* Main Stage Container */}
      <div className="relative z-20 w-full max-w-lg">
        <AnimatePresence mode="wait">
          {/* STAGE 1: ENVELOPE */}
          {stage === "envelope" && (
            <motion.div
              key="envelope"
              initial={{ opacity: 0, scale: 0.9, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: -24 }}
              transition={{ duration: 0.55 }}
              className="relative overflow-hidden rounded-[2.4rem] border border-pink-200/30 bg-white/[0.08] backdrop-blur-2xl p-8 md:p-11 text-center shadow-[0_30px_100px_rgba(244,63,94,0.38)]"
            >
              <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-pink-200/80 to-transparent" />

              <p className="text-[11px] uppercase tracking-[0.32em] text-pink-200/90 mb-7">
                Interactive Surprise · For Lisha
              </p>

              {/* Envelope Visual */}
              <div className="relative mx-auto mb-8 w-64 h-44 flex items-center justify-center">
                <motion.div
                  animate={{ scale: [0.9, 1.4], opacity: [0.5, 0] }}
                  transition={{ duration: 2.3, repeat: Infinity }}
                  className="pointer-events-none absolute h-32 w-32 rounded-full border border-pink-300/50"
                />
                <div className="relative w-60 h-40 rounded-2xl bg-gradient-to-br from-rose-500/45 via-pink-500/30 to-rose-900/60 border border-pink-200/40 shadow-[0_20px_50px_rgba(244,63,94,0.4)] overflow-hidden">
                  <motion.div
                    animate={opening ? { y: -42, opacity: 1 } : { y: 12, opacity: 0.9 }}
                    transition={{ duration: 0.55 }}
                    className="pointer-events-none mx-auto mt-6 w-48 h-24 rounded-xl bg-gradient-to-b from-rose-50 to-pink-100 shadow-lg flex flex-col items-center justify-center text-rose-600 px-3"
                  >
                    <Sparkles className="h-4 w-4 mb-1 text-rose-500" />
                    <span className="text-[11px] font-semibold">Tap to play & unlock</span>
                  </motion.div>

                  <motion.div
                    animate={opening ? { y: -55, opacity: 0 } : { y: 0, opacity: 1 }}
                    transition={{ duration: 0.45 }}
                    className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-pink-400/55 to-rose-600/45 border-b border-pink-100/40"
                  />

                  <button
                    type="button"
                    onClick={handleOpenEnvelope}
                    aria-label="Open envelope"
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-auto touch-manipulation flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-tr from-rose-600 via-pink-500 to-rose-300 border-2 border-pink-100/75 shadow-[0_0_35px_rgba(244,63,94,0.85)] active:scale-90 transition cursor-pointer"
                  >
                    <Heart className="h-7 w-7 text-white" fill="currentColor" />
                  </button>
                </div>
              </div>

              <h1 className="text-3xl md:text-4xl font-semibold text-white mb-2.5">
                Hey Lisha
              </h1>
              <p className="text-sm text-pink-100/85 max-w-xs mx-auto mb-8 leading-relaxed">
                This isn&apos;t just a message—it&apos;s a tiny interactive surprise made just for you.
              </p>

              <button
                type="button"
                onClick={handleOpenEnvelope}
                className="relative z-30 pointer-events-auto touch-manipulation inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-rose-400 px-10 py-4 text-sm font-medium text-white shadow-[0_14px_38px_rgba(244,63,94,0.55)] active:scale-95 transition cursor-pointer"
              >
                <MailOpen className="h-4 w-4" />
                <span>Start Surprise</span>
              </button>
            </motion.div>
          )}

          {/* STAGE 2: CATCH 3 HEARTS MINI-GAME */}
          {stage === "catch" && (
            <motion.div
              key="catch"
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ duration: 0.5 }}
              className="relative overflow-hidden rounded-[2.4rem] border border-pink-200/30 bg-white/[0.08] backdrop-blur-2xl p-8 md:p-10 text-center shadow-[0_30px_100px_rgba(244,63,94,0.38)]"
            >
              <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-pink-200/80 to-transparent" />

              <p className="text-[11px] uppercase tracking-[0.28em] text-pink-200/90 mb-2">
                Mini Game · {caughtCount} / 3
              </p>
              <h2 className="text-2xl md:text-3xl font-semibold text-white mb-2">
                Tap all 3 glowing hearts
              </h2>
              <p className="text-xs text-pink-100/80 mb-8">
                Each heart plays a note and unlocks the next secret ✨
              </p>

              <div className="flex items-center justify-center gap-5 py-6">
                {[0, 1, 2].map((idx) => {
                  const isCaught = caught[idx];
                  return (
                    <motion.button
                      key={idx}
                      type="button"
                      onClick={(e) => handleCatchHeart(idx, e)}
                      animate={
                        isCaught
                          ? { scale: 1.08, y: 0 }
                          : { y: [0, -14 - idx * 4, 0], scale: [1, 1.08, 1] }
                      }
                      transition={{
                        duration: 2 + idx * 0.4,
                        repeat: isCaught ? 0 : Infinity,
                        ease: "easeInOut",
                      }}
                      className={`relative z-30 pointer-events-auto touch-manipulation flex h-20 w-20 items-center justify-center rounded-full border-2 transition cursor-pointer ${
                        isCaught
                          ? "border-emerald-200/80 bg-gradient-to-tr from-emerald-400 to-teal-300 shadow-[0_0_28px_rgba(52,211,153,0.6)]"
                          : "border-pink-100/70 bg-gradient-to-tr from-rose-500 via-pink-500 to-rose-300 shadow-[0_0_32px_rgba(244,63,94,0.7)] active:scale-90"
                      }`}
                    >
                      {isCaught ? (
                        <CheckCircle2 className="h-9 w-9 text-white" />
                      ) : (
                        <Heart className="h-9 w-9 text-white" fill="currentColor" />
                      )}
                    </motion.button>
                  );
                })}
              </div>

              <p className="text-xs text-pink-200/75 mt-4">
                {caughtCount === 3
                  ? "Unlocked! Opening scratch card..."
                  : "Tap every glowing heart above"}
              </p>
            </motion.div>
          )}

          {/* STAGE 3: REAL FINGER SCRATCH CARD */}
          {stage === "scratch" && (
            <motion.div
              key="scratch"
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ duration: 0.5 }}
              className="relative overflow-hidden rounded-[2.4rem] border border-pink-200/30 bg-white/[0.08] backdrop-blur-2xl p-7 md:p-10 text-center shadow-[0_30px_100px_rgba(244,63,94,0.38)]"
            >
              <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-pink-200/80 to-transparent" />

              <p className="text-[11px] uppercase tracking-[0.28em] text-pink-200/90 mb-2 flex items-center justify-center gap-1.5">
                <Hand className="h-3.5 w-3.5" /> Secret Scratch Card
              </p>
              <h2 className="text-2xl md:text-3xl font-semibold text-white mb-5">
                Reveal my promise
              </h2>

              {/* Scratch Box */}
              <div className="relative mx-auto w-full max-w-sm h-44 rounded-2xl overflow-hidden border border-pink-200/40 bg-gradient-to-br from-rose-950/90 via-pink-900/70 to-rose-950/90 shadow-inner flex items-center justify-center p-5">
                {/* Hidden Message Underneath */}
                <div className="text-center">
                  <Heart className="h-6 w-6 text-pink-300 mx-auto mb-2" fill="currentColor" />
                  <p className="text-sm md:text-[15px] leading-relaxed text-white font-medium">
                    I promise I won&apos;t message you again and again—just be a good friend.
                  </p>
                </div>

                {/* Real Scratchable Foil Canvas */}
                {!scratchDone && (
                  <canvas
                    ref={scratchCanvasRef}
                    onPointerDown={(e) => {
                      e.stopPropagation();
                      isDrawingRef.current = true;
                      scratchAt(e.clientX, e.clientY);
                    }}
                    onPointerMove={(e) => {
                      if (!isDrawingRef.current) return;
                      e.stopPropagation();
                      scratchAt(e.clientX, e.clientY);
                    }}
                    onPointerUp={() => {
                      isDrawingRef.current = false;
                    }}
                    onPointerLeave={() => {
                      isDrawingRef.current = false;
                    }}
                    className="absolute inset-0 z-30 h-full w-full touch-none cursor-crosshair"
                  />
                )}
              </div>

              <p className="text-xs text-pink-200/80 mt-4 mb-6">
                {scratchDone
                  ? "Revealed! Ready for the full note ✨"
                  : `Rub the pink card (${scratchPercent}% revealed)`}
              </p>

              <div className="flex items-center justify-center gap-4">
                {!scratchDone && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setScratchDone(true);
                      playChord([523.25, 659.25, 783.99]);
                    }}
                    className="relative z-30 touch-manipulation text-xs text-pink-200/75 hover:text-white cursor-pointer"
                  >
                    Skip scratch
                  </button>
                )}

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setStage("letter");
                    setVisibleLines(1);
                    playChord([440, 554.37, 659.25]);
                    spawnBurst(window.innerWidth / 2, window.innerHeight / 2, 34);
                  }}
                  className="relative z-30 pointer-events-auto touch-manipulation inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-rose-400 px-7 py-3 text-sm font-medium text-white shadow-[0_10px_28px_rgba(244,63,94,0.48)] active:scale-95 transition cursor-pointer"
                >
                  <span>Read Full Note</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          )}

          {/* STAGE 4: FULL LETTER */}
          {stage === "letter" && (
            <motion.div
              key="letter"
              initial={{ opacity: 0, y: 24, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.96 }}
              transition={{ duration: 0.5 }}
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
                    transition={{ duration: 0.5 }}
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
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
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
                    onClick={(e) => {
                      e.stopPropagation();
                      setStage("finale");
                      playChord([523.25, 659.25, 783.99, 1046.5]);
                      spawnBurst(window.innerWidth / 2, window.innerHeight / 2, 54);
                    }}
                    className="relative z-30 pointer-events-auto touch-manipulation w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-rose-400 py-3.5 text-sm font-medium text-white shadow-[0_12px_34px_rgba(244,63,94,0.52)] active:scale-95 transition cursor-pointer"
                  >
                    <Sparkles className="h-4 w-4" />
                    <span>See Finale Fireworks</span>
                  </button>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* STAGE 5: GRAND FIREWORKS FINALE */}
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
                onClick={(e) => {
                  e.stopPropagation();
                  setHeartCount((c) => c + 1);
                  chime(523.25 + (heartCount % 5) * 90);
                  const rect = e.currentTarget.getBoundingClientRect();
                  spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 42);
                }}
                aria-label="Pop fireworks"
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
              <p className="text-sm text-pink-100/85 max-w-xs mx-auto mb-5 leading-relaxed">
                Truly means a lot that you opened this. No rush at all—whenever you feel like it.
              </p>

              <p className="text-xs text-pink-200/85 mb-8">
                {heartCount === 0
                  ? "Tap the heart (or anywhere) for musical fireworks"
                  : `${heartCount} ${heartCount === 1 ? "burst" : "bursts"} sent 💗`}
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