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
  Music,
} from "lucide-react";

const LETTER_LINES = [
  "I won't keep messaging you again and again or disturb you with requests I promise Just please talk to me as a good friend.",
  "Just accept my Insta request as a friend if you're okay with it. I promise I won't message you again and again after that.",
  "And once again, really sorry for everything.",
  "One small request from my side—please accept my Insta request as a friend I don't message you repeatedly.",
];

const TRACKS = [
  {
    name: "Soft Rain",
    tempo: 560,
    notes: [
      261.63, 329.63, 392.0, 493.88, 523.25, 493.88, 392.0, 329.63,
      293.66, 349.23, 440.0, 523.25, 587.33, 523.25, 440.0, 349.23,
      220.0, 261.63, 329.63, 392.0, 440.0, 392.0, 329.63, 261.63,
      174.61, 220.0, 261.63, 329.63, 349.23, 329.63, 261.63, 220.0,
    ],
  },
  {
    name: "Rose Waltz",
    tempo: 460,
    notes: [
      392.0, 493.88, 587.33, 523.25, 493.88, 440.0,
      329.63, 392.0, 493.88, 440.0, 392.0, 329.63,
      293.66, 369.99, 440.0, 587.33, 523.25, 440.0,
      392.0, 493.88, 587.33, 659.25, 587.33, 493.88,
    ],
  },
  {
    name: "Midnight Glow",
    tempo: 680,
    notes: [
      220.0, 261.63, 329.63, 440.0,
      196.0, 246.94, 293.66, 392.0,
      174.61, 220.0, 261.63, 349.23,
      164.81, 207.65, 246.94, 329.63,
    ],
  },
];

function getAudioCtx() {
  if (typeof window === "undefined") return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!window.__lishaRomanticCtx) {
    window.__lishaRomanticCtx = new AudioCtx();
  }
  const ctx = window.__lishaRomanticCtx;
  if (ctx.state === "suspended") ctx.resume().catch(() => {});
  return ctx;
}

function playPianoNote(freq, duration = 1.5, volume = 0.042) {
  try {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();
    const subGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc1.type = "sine";
    osc1.frequency.setValueAtTime(freq, now);
    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(freq * 2, now);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1400, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.035);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    subGain.gain.setValueAtTime(0.2, now);

    osc1.connect(filter);
    osc2.connect(subGain);
    subGain.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + duration + 0.05);
    osc2.stop(now + duration + 0.05);
  } catch {
    // ignore audio block
  }
}

export default function FinalSurprisePage() {
  const [stage, setStage] = useState("envelope"); // envelope | catch | scratch | letter | finale
  const [opening, setOpening] = useState(false);

  // Music auto-on state
  const [musicPlaying, setMusicPlaying] = useState(true);
  const [userMuted, setUserMuted] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);
  const noteStepRef = useRef(0);
  const musicTimerRef = useRef(null);

  const [caught, setCaught] = useState([false, false, false]);

  // Scratch card refs
  const scratchCanvasRef = useRef(null);
  const scratchWrapRef = useRef(null);
  const [scratchDone, setScratchDone] = useState(false);
  const [scratchPercent, setScratchPercent] = useState(0);

  const [visibleLines, setVisibleLines] = useState(1);
  const [heartCount, setHeartCount] = useState(0);

  // Background canvas refs
  const bgCanvasRef = useRef(null);
  const particlesRef = useRef([]);
  const ambientRef = useRef([]);
  const starsRef = useRef([]);
  const rafRef = useRef(null);
  const fwTimerRef = useRef(null);

  // Hidden from search engines
  useEffect(() => {
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
    return () => {
      if (document.head.contains(meta)) document.head.removeChild(meta);
    };
  }, []);

  // Auto-unlock audio on the very first touch/click anywhere on screen
  useEffect(() => {
    const unlockAudio = () => {
      if (userMuted) return;
      getAudioCtx();
      setMusicPlaying(true);
      window.removeEventListener("touchstart", unlockAudio);
      window.removeEventListener("pointerdown", unlockAudio);
      window.removeEventListener("click", unlockAudio);
    };
    window.addEventListener("touchstart", unlockAudio, { passive: true });
    window.addEventListener("pointerdown", unlockAudio, { passive: true });
    window.addEventListener("click", unlockAudio, { passive: true });
    return () => {
      window.removeEventListener("touchstart", unlockAudio);
      window.removeEventListener("pointerdown", unlockAudio);
      window.removeEventListener("click", unlockAudio);
    };
  }, [userMuted]);

  // Music loop
  useEffect(() => {
    if (!musicPlaying || userMuted) {
      if (musicTimerRef.current) clearInterval(musicTimerRef.current);
      return;
    }
    const track = TRACKS[trackIndex];
    noteStepRef.current = 0;

    const tick = () => {
      const freq = track.notes[noteStepRef.current % track.notes.length];
      playPianoNote(freq, track.tempo / 1000 + 1.1, 0.04);
      if (noteStepRef.current % 4 === 0) {
        playPianoNote(freq / 2, 2.2, 0.022);
      }
      noteStepRef.current += 1;
    };

    tick();
    musicTimerRef.current = setInterval(tick, track.tempo);
    return () => {
      if (musicTimerRef.current) clearInterval(musicTimerRef.current);
    };
  }, [musicPlaying, userMuted, trackIndex]);

  const playChord = useCallback(
    (notes = [523.25, 659.25, 783.99]) => {
      if (userMuted) return;
      notes.forEach((n, i) => {
        setTimeout(() => playPianoNote(n, 1.4, 0.038), i * 100);
      });
    },
    [userMuted]
  );

  // Lightweight particle burst
  const spawnBurst = useCallback((x, y, count = 20) => {
    if (particlesRef.current.length > 90) return;
    const colors = ["#ff4d8d", "#ff7aa2", "#ffb3c6", "#ffe0e9", "#fde68a"];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const speed = 1.6 + Math.random() * 5;
      particlesRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.8,
        size: 3 + Math.random() * 4.5,
        life: 1,
        decay: 0.015 + Math.random() * 0.015,
        color: colors[Math.floor(Math.random() * colors.length)],
        isHeart: Math.random() > 0.4,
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

  // Optimized 60fps background canvas
  useEffect(() => {
    const canvas = bgCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    ambientRef.current = Array.from({ length: 24 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vy: -0.25 - Math.random() * 0.5,
      vx: (Math.random() - 0.5) * 0.25,
      size: 2.5 + Math.random() * 4,
      alpha: 0.16 + Math.random() * 0.38,
      isHeart: Math.random() > 0.55,
      color: Math.random() > 0.5 ? "#ff8fab" : "#ffb3c6",
      wobble: Math.random() * Math.PI * 2,
    }));

    const starInterval = setInterval(() => {
      if (starsRef.current.length < 2) {
        starsRef.current.push({
          x: Math.random() * window.innerWidth * 0.7,
          y: Math.random() * window.innerHeight * 0.35,
          vx: 7 + Math.random() * 3,
          vy: 3 + Math.random() * 2,
          life: 1,
        });
      }
    }, 3600);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const p of ambientRef.current) {
        p.wobble += 0.015;
        p.x += p.vx + Math.sin(p.wobble) * 0.2;
        p.y += p.vy;
        if (p.y < -20) {
          p.y = canvas.height + 20;
          p.x = Math.random() * canvas.width;
        }
        if (p.isHeart) {
          drawHeart(ctx, p.x, p.y, p.size * 1.4, p.color, p.alpha);
        } else {
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.55, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;

      const activeStars = [];
      for (const s of starsRef.current) {
        s.x += s.vx;
        s.y += s.vy;
        s.life -= 0.025;
        if (s.life > 0) {
          ctx.save();
          ctx.globalAlpha = s.life * 0.75;
          ctx.strokeStyle = "#ffe4ec";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(s.x - s.vx * 6, s.y - s.vy * 6);
          ctx.stroke();
          ctx.restore();
          activeStars.push(s);
        }
      }
      starsRef.current = activeStars;

      const alive = [];
      for (const b of particlesRef.current) {
        b.x += b.vx;
        b.y += b.vy;
        b.vy += 0.09;
        b.vx *= 0.98;
        b.life -= b.decay;
        if (b.life > 0) {
          if (b.isHeart) {
            drawHeart(ctx, b.x, b.y, b.size * 1.5, b.color, b.life);
          } else {
            ctx.globalAlpha = b.life;
            ctx.fillStyle = b.color;
            ctx.beginPath();
            ctx.arc(b.x, b.y, b.size * 0.6, 0, Math.PI * 2);
            ctx.fill();
          }
          alive.push(b);
        }
      }
      ctx.globalAlpha = 1;
      particlesRef.current = alive;

      rafRef.current = requestAnimationFrame(animate);
    };

    animate();
    return () => {
      cancelAnimationFrame(rafRef.current);
      clearInterval(starInterval);
      window.removeEventListener("resize", resize);
    };
  }, []);

  // NATIVE, 100% SMOOTH SCRATCH CARD ENGINE (Fixed for AnimatePresence)
  useEffect(() => {
    if (stage !== "scratch" || scratchDone) return;
    let cleanup = () => {};

    const setupTimer = setTimeout(() => {
      const canvas = scratchCanvasRef.current;
      const wrap = scratchWrapRef.current;
      if (!canvas || !wrap) return;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const rect = wrap.getBoundingClientRect();
      const w = Math.max(280, Math.round(rect.width));
      const h = Math.max(168, Math.round(rect.height));
      canvas.width = w;
      canvas.height = h;

      // Paint solid pink foil
      ctx.globalCompositeOperation = "source-over";
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, "#e11d48");
      grad.addColorStop(0.5, "#f472b6");
      grad.addColorStop(1, "#be123c");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = "rgba(255,255,255,0.32)";
      for (let i = 0; i < 32; i++) {
        ctx.beginPath();
        ctx.arc(
          Math.random() * w,
          Math.random() * h,
          1.2 + Math.random() * 2,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }

      ctx.fillStyle = "#ffffff";
      ctx.font = "600 15px system-ui, -apple-system, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("Scratch here with your finger ✨", w / 2, h / 2 + 5);

      let isDown = false;
      let lastX = null;
      let lastY = null;
      let lastCheck = 0;

      const getPos = (e) => {
        const r = canvas.getBoundingClientRect();
        const pt = e.touches && e.touches[0] ? e.touches[0] : e;
        return {
          x: ((pt.clientX - r.left) / r.width) * canvas.width,
          y: ((pt.clientY - r.top) / r.height) * canvas.height,
        };
      };

      const checkPct = () => {
        const now = Date.now();
        if (now - lastCheck < 150) return;
        lastCheck = now;
        try {
          const img = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
          let cleared = 0;
          let total = 0;
          for (let i = 3; i < img.length; i += 64) {
            total++;
            if (img[i] === 0) cleared++;
          }
          const pct = Math.min(100, Math.round((cleared / total) * 100));
          setScratchPercent(pct);
          if (pct >= 30) {
            setScratchDone(true);
            playChord([523.25, 659.25, 783.99, 1046.5]);
            spawnBurst(window.innerWidth / 2, window.innerHeight / 2, 30);
          }
        } catch {}
      };

      const scratch = (e) => {
        if (!isDown) return;
        e.preventDefault();
        e.stopPropagation();
        const { x, y } = getPos(e);
        ctx.globalCompositeOperation = "destination-out";
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.lineWidth = 48;

        if (lastX !== null && lastY !== null) {
          ctx.beginPath();
          ctx.moveTo(lastX, lastY);
          ctx.lineTo(x, y);
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(x, y, 25, 0, Math.PI * 2);
          ctx.fill();
        }
        lastX = x;
        lastY = y;
        checkPct();
      };

      const onStart = (e) => {
        e.preventDefault();
        e.stopPropagation();
        isDown = true;
        const { x, y } = getPos(e);
        lastX = x;
        lastY = y;
        scratch(e);
      };

      const onEnd = () => {
        isDown = false;
        lastX = null;
        lastY = null;
      };

      canvas.addEventListener("touchstart", onStart, { passive: false });
      canvas.addEventListener("touchmove", scratch, { passive: false });
      canvas.addEventListener("touchend", onEnd);
      canvas.addEventListener("mousedown", onStart);
      canvas.addEventListener("mousemove", scratch);
      window.addEventListener("mouseup", onEnd);

      cleanup = () => {
        canvas.removeEventListener("touchstart", onStart);
        canvas.removeEventListener("touchmove", scratch);
        canvas.removeEventListener("touchend", onEnd);
        canvas.removeEventListener("mousedown", onStart);
        canvas.removeEventListener("mousemove", scratch);
        window.removeEventListener("mouseup", onEnd);
      };
    }, 450);

    return () => {
      clearTimeout(setupTimer);
      cleanup();
    };
  }, [stage, scratchDone, playChord, spawnBurst]);

  // Auto fireworks on finale
  useEffect(() => {
    if (stage !== "finale") return;
    const fire = () => {
      const x = window.innerWidth * (0.18 + Math.random() * 0.64);
      const y = window.innerHeight * (0.18 + Math.random() * 0.4);
      spawnBurst(x, y, 22);
    };
    fire();
    fwTimerRef.current = setInterval(fire, 1450);
    return () => clearInterval(fwTimerRef.current);
  }, [stage, spawnBurst]);

  // Progressive letter reveal
  useEffect(() => {
    if (stage !== "letter" || visibleLines >= LETTER_LINES.length) return;
    const t = setTimeout(() => setVisibleLines((v) => v + 1), 1050);
    return () => clearTimeout(t);
  }, [stage, visibleLines]);

  const handleOpenEnvelope = (e) => {
    e.stopPropagation();
    if (opening) return;
    setOpening(true);
    if (!userMuted) {
      getAudioCtx();
      setMusicPlaying(true);
    }
    playChord([440, 554.37, 659.25]);
    spawnBurst(window.innerWidth / 2, window.innerHeight / 2, 32);
    setTimeout(() => setStage("catch"), 620);
  };

  const handleCatchHeart = (idx, e) => {
    e.stopPropagation();
    if (caught[idx]) return;
    const notes = [523.25, 659.25, 783.99];
    if (!userMuted) playPianoNote(notes[idx], 1.2, 0.055);
    const rect = e.currentTarget.getBoundingClientRect();
    spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 20);

    setCaught((prev) => {
      const next = [...prev];
      next[idx] = true;
      if (next.every(Boolean)) {
        setTimeout(() => {
          playChord([523.25, 659.25, 783.99, 1046.5]);
          setStage("scratch");
        }, 550);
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
      onClick={(e) =>
        spawnBurst(
          e.clientX ?? window.innerWidth / 2,
          e.clientY ?? window.innerHeight / 2,
          7
        )
      }
      className="relative min-h-[100dvh] w-full overflow-x-hidden bg-[#140209] text-rose-50 flex items-center justify-center px-4 py-10"
    >
      {/* Lightweight Static Velvet Gradient */}
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(236,72,153,0.34),transparent_48%),radial-gradient(circle_at_82%_78%,rgba(244,63,94,0.36),transparent_52%),radial-gradient(circle_at_50%_50%,rgba(88,12,42,0.88),#140209_88%)] z-0" />

      {/* Fast 60FPS Canvas */}
      <canvas
        ref={bgCanvasRef}
        className="pointer-events-none fixed inset-0 z-10 h-full w-full"
      />

      {/* Mini Music Player */}
      <div className="fixed top-4 right-4 z-40 flex items-center gap-2">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setTrackIndex((i) => (i + 1) % TRACKS.length);
            setUserMuted(false);
            setMusicPlaying(true);
            getAudioCtx();
          }}
          className="touch-manipulation flex items-center gap-1.5 rounded-full border border-pink-200/30 bg-white/10 backdrop-blur-md px-3 py-1.5 text-[11px] text-pink-100 active:scale-95 transition cursor-pointer"
        >
          <Music className="h-3 w-3 text-pink-300" />
          <span>{TRACKS[trackIndex].name}</span>
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setUserMuted((prev) => {
              const next = !prev;
              if (!next) {
                getAudioCtx();
                setMusicPlaying(true);
              }
              return next;
            });
          }}
          aria-label="Toggle music"
          className="touch-manipulation flex h-8 w-8 items-center justify-center rounded-full border border-pink-200/30 bg-white/10 backdrop-blur-md text-pink-100 active:scale-95 transition cursor-pointer"
        >
          {!userMuted ? (
            <Volume2 className="h-3.5 w-3.5" />
          ) : (
            <VolumeX className="h-3.5 w-3.5" />
          )}
        </button>
      </div>

      {/* Main Container */}
      <div className="relative z-20 w-full max-w-lg">
        <AnimatePresence mode="wait">
          {/* STAGE 1: ENVELOPE */}
          {stage === "envelope" && (
            <motion.div
              key="envelope"
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -18 }}
              transition={{ duration: 0.45 }}
              className="relative overflow-hidden rounded-[2.2rem] border border-pink-200/30 bg-white/[0.09] backdrop-blur-xl p-8 md:p-11 text-center shadow-2xl"
            >
              <p className="text-[11px] uppercase tracking-[0.3em] text-pink-200/90 mb-7">
                For Lisha
              </p>

              <div className="relative mx-auto mb-8 w-60 h-40 flex items-center justify-center">
                <div className="relative w-60 h-40 rounded-2xl bg-gradient-to-br from-rose-500/45 via-pink-500/30 to-rose-900/60 border border-pink-200/40 shadow-xl overflow-hidden">
                  <motion.div
                    animate={
                      opening ? { y: -38, opacity: 1 } : { y: 12, opacity: 0.9 }
                    }
                    transition={{ duration: 0.45 }}
                    className="pointer-events-none mx-auto mt-6 w-48 h-24 rounded-xl bg-rose-50 shadow-md flex flex-col items-center justify-center text-rose-600 px-3"
                  >
                    <Sparkles className="h-4 w-4 mb-1 text-rose-500" />
                    <span className="text-[11px] font-semibold">
                      Tap to open
                    </span>
                  </motion.div>

                  <motion.div
                    animate={
                      opening ? { y: -55, opacity: 0 } : { y: 0, opacity: 1 }
                    }
                    transition={{ duration: 0.4 }}
                    className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-pink-400/60 to-rose-600/45 border-b border-pink-100/40"
                  />

                  <button
                    type="button"
                    onClick={handleOpenEnvelope}
                    aria-label="Open envelope"
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 touch-manipulation flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-tr from-rose-600 via-pink-500 to-rose-300 border-2 border-pink-100/80 shadow-lg active:scale-90 transition cursor-pointer"
                  >
                    <Heart className="h-7 w-7 text-white" fill="currentColor" />
                  </button>
                </div>
              </div>

              <h1 className="text-3xl md:text-4xl font-semibold text-white mb-2.5">
                Hey Lisha
              </h1>
              <p className="text-sm text-pink-100/85 max-w-xs mx-auto mb-8 leading-relaxed">
                Tap below to open this little interactive surprise.
              </p>

              <button
                type="button"
                onClick={handleOpenEnvelope}
                className="relative z-30 touch-manipulation inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-rose-400 px-10 py-4 text-sm font-medium text-white shadow-lg active:scale-95 transition cursor-pointer"
              >
                <MailOpen className="h-4 w-4" />
                <span>Start Surprise</span>
              </button>
            </motion.div>
          )}

          {/* STAGE 2: CATCH 3 HEARTS */}
          {stage === "catch" && (
            <motion.div
              key="catch"
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -18 }}
              transition={{ duration: 0.4 }}
              className="relative overflow-hidden rounded-[2.2rem] border border-pink-200/30 bg-white/[0.09] backdrop-blur-xl p-8 md:p-10 text-center shadow-2xl"
            >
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
                          ? { scale: 1.06, y: 0 }
                          : { y: [0, -12 - idx * 3, 0] }
                      }
                      transition={{
                        duration: 2 + idx * 0.35,
                        repeat: isCaught ? 0 : Infinity,
                        ease: "easeInOut",
                      }}
                      className={`relative z-30 touch-manipulation flex h-20 w-20 items-center justify-center rounded-full border-2 transition cursor-pointer ${
                        isCaught
                          ? "border-emerald-200/80 bg-gradient-to-tr from-emerald-400 to-teal-300 shadow-lg"
                          : "border-pink-100/70 bg-gradient-to-tr from-rose-500 via-pink-500 to-rose-300 shadow-lg active:scale-90"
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

          {/* STAGE 3: NATIVE SMOOTH SCRATCH CARD */}
          {stage === "scratch" && (
            <motion.div
              key="scratch"
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -18 }}
              transition={{ duration: 0.4 }}
              className="relative overflow-hidden rounded-[2.2rem] border border-pink-200/30 bg-white/[0.09] backdrop-blur-xl p-7 md:p-10 text-center shadow-2xl"
            >
              <p className="text-[11px] uppercase tracking-[0.28em] text-pink-200/90 mb-2 flex items-center justify-center gap-1.5">
                <Hand className="h-3.5 w-3.5" /> Secret Scratch Card
              </p>
              <h2 className="text-2xl md:text-3xl font-semibold text-white mb-5">
                Reveal my promise
              </h2>

              <div
                ref={scratchWrapRef}
                className="relative mx-auto w-full max-w-sm h-44 rounded-2xl overflow-hidden border border-pink-200/40 bg-gradient-to-br from-rose-950/90 via-pink-900/70 to-rose-950/90 flex items-center justify-center p-5 select-none"
              >
                <div className="text-center pointer-events-none">
                  <Heart
                    className="h-6 w-6 text-pink-300 mx-auto mb-2"
                    fill="currentColor"
                  />
                  <p className="text-sm md:text-[15px] leading-relaxed text-white font-medium">
                    I promise I won&apos;t message you again and again—just be a
                    good friend.
                  </p>
                </div>

                {!scratchDone && (
                  <canvas
                    ref={scratchCanvasRef}
                    width={360}
                    height={176}
                    style={{ touchAction: "none" }}
                    className="absolute inset-0 z-30 h-full w-full cursor-crosshair"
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
                    spawnBurst(
                      window.innerWidth / 2,
                      window.innerHeight / 2,
                      26
                    );
                  }}
                  className="relative z-30 touch-manipulation inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-rose-400 px-7 py-3 text-sm font-medium text-white shadow-lg active:scale-95 transition cursor-pointer"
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
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -18, scale: 0.96 }}
              transition={{ duration: 0.45 }}
              className="relative overflow-hidden rounded-[2.2rem] border border-pink-200/30 bg-white/[0.09] backdrop-blur-xl p-7 md:p-10 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-pink-200 text-xs uppercase tracking-[0.22em]">
                  <Heart
                    className="h-3.5 w-3.5 text-rose-400"
                    fill="currentColor"
                  />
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
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className={
                      i === LETTER_LINES.length - 1
                        ? "rounded-2xl border border-pink-300/40 bg-gradient-to-r from-rose-500/25 via-pink-500/20 to-rose-400/15 p-4 text-white font-medium"
                        : "text-pink-50/95"
                    }
                  >
                    {line}
                  </motion.p>
                ))}
              </div>

              {visibleLines >= LETTER_LINES.length && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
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
                    <Heart
                      className="h-6 w-6 text-rose-400"
                      fill="currentColor"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setStage("finale");
                      playChord([523.25, 659.25, 783.99, 1046.5]);
                      spawnBurst(
                        window.innerWidth / 2,
                        window.innerHeight / 2,
                        36
                      );
                    }}
                    className="relative z-30 touch-manipulation w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-rose-400 py-3.5 text-sm font-medium text-white shadow-lg active:scale-95 transition cursor-pointer"
                  >
                    <Sparkles className="h-4 w-4" />
                    <span>See Finale Fireworks</span>
                  </button>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* STAGE 5: FINALE */}
          {stage === "finale" && (
            <motion.div
              key="finale"
              initial={{ opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="relative overflow-hidden rounded-[2.2rem] border border-pink-200/35 bg-white/[0.09] backdrop-blur-xl p-9 md:p-11 text-center shadow-2xl"
            >
              <div className="inline-flex items-center gap-1.5 rounded-full border border-pink-200/30 bg-pink-500/15 px-3.5 py-1 text-[11px] uppercase tracking-[0.2em] text-pink-200 mb-6">
                <Star className="h-3 w-3 text-amber-200" fill="currentColor" />
                <span>Made just for you</span>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setHeartCount((c) => c + 1);
                  if (!userMuted) {
                    playPianoNote(523.25 + (heartCount % 5) * 90, 1.2, 0.055);
                  }
                  const rect = e.currentTarget.getBoundingClientRect();
                  spawnBurst(
                    rect.left + rect.width / 2,
                    rect.top + rect.height / 2,
                    30
                  );
                }}
                aria-label="Pop fireworks"
                className="relative z-30 touch-manipulation mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-tr from-rose-600 via-pink-500 to-rose-300 border-2 border-pink-100/60 shadow-xl active:scale-90 transition cursor-pointer"
              >
                <Heart className="h-11 w-11 text-white" fill="currentColor" />
              </button>

              <h2 className="text-2xl md:text-3xl font-semibold text-white mb-2">
                Thank you for reading ✨
              </h2>
              <p className="text-sm text-pink-100/85 max-w-xs mx-auto mb-5 leading-relaxed">
                Truly means a lot that you opened this. No rush at all—whenever
                you feel like it.
              </p>

              <p className="text-xs text-pink-200/85 mb-8">
                {heartCount === 0
                  ? "Tap the heart for musical fireworks"
                  : `${heartCount} ${
                      heartCount === 1 ? "burst" : "bursts"
                    } sent 💗`}
              </p>

              <button
                type="button"
                onClick={handleReplay}
                className="relative z-30 touch-manipulation inline-flex items-center gap-2 rounded-full border border-pink-200/35 bg-white/10 px-6 py-2.5 text-xs font-medium text-pink-100 active:scale-95 transition cursor-pointer"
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