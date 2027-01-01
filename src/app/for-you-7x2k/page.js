"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";

const floatingItems = [
  { id: 1, left: "8%", delay: 0, duration: 12, size: 16 },
  { id: 2, left: "22%", delay: 2, duration: 15, size: 12 },
  { id: 3, left: "38%", delay: 4, duration: 13, size: 18 },
  { id: 4, left: "55%", delay: 1, duration: 16, size: 14 },
  { id: 5, left: "72%", delay: 3, duration: 14, size: 20 },
  { id: 6, left: "86%", delay: 5, duration: 11, size: 15 },
];

export default function SecretNotePage() {
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
    return () => {
      document.head.removeChild(meta);
    };
  }, []);

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#2a0815] via-[#4a0e25] to-[#1a050d] text-rose-50 flex items-center justify-center px-5 py-12">
      {/* Soft Animated Background Glows */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.35, 0.55, 0.35] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-pink-500/40 blur-[100px]"
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-rose-500/40 blur-[110px]"
      />

      {/* Floating Hearts Animation */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {floatingItems.map((item) => (
          <motion.div
            key={item.id}
            initial={{ y: "105vh", opacity: 0 }}
            animate={{
              y: "-10vh",
              opacity: [0, 0.55, 0.55, 0],
              x: [0, 18, -18, 0],
            }}
            transition={{
              duration: item.duration,
              delay: item.delay,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{ left: item.left }}
            className="absolute text-pink-300/60"
          >
            <Heart size={item.size} fill="currentColor" />
          </motion.div>
        ))}
      </div>

      {/* Main Card */}
      <div className="relative z-10 w-full max-w-lg">
        {!opened ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl border border-pink-300/25 bg-white/10 backdrop-blur-xl p-10 text-center shadow-[0_20px_60px_rgba(244,63,94,0.25)]"
          >
            <motion.div
              animate={{ scale: [1, 1.12, 1] }}
              transition={{ duration: 1.8, repeat: Infinity }}
              className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-tr from-rose-500 to-pink-400 shadow-lg shadow-rose-500/40"
            >
              <Heart className="h-8 w-8 text-white" fill="currentColor" />
            </motion.div>

            <h1 className="text-2xl md:text-3xl font-semibold text-white mb-2">
              Hey Lisha
            </h1>
            <p className="text-sm text-pink-100/80 mb-8">
              Just one small note for you. No pressure at all.
            </p>

            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setOpened(true)}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-rose-400 px-8 py-3 text-sm font-medium text-white shadow-lg shadow-rose-500/40 transition hover:brightness-110 cursor-pointer"
            >
              <Sparkles className="h-4 w-4" />
              Open Note
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="rounded-3xl border border-pink-300/25 bg-white/10 backdrop-blur-xl p-8 md:p-10 shadow-[0_20px_60px_rgba(244,63,94,0.28)]"
          >
            <div className="flex items-center gap-2 text-pink-300 text-xs uppercase tracking-[0.2em] mb-4">
              <Heart className="h-3.5 w-3.5" fill="currentColor" />
              <span>A Quick Note</span>
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="text-3xl font-semibold text-white mb-6"
            >
              Hey Lisha,
            </motion.h1>

            <div className="space-y-4 text-[15px] leading-relaxed text-pink-50/90">
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                I won&apos;t keep messaging you again and again or disturb you
                with requests I promise Just please talk to me as a good friend.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                Just accept my Insta request as a friend if you&apos;re okay
                with it. I promise I won&apos;t message you again and again
                after that.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
              >
                And once again, really sorry for everything.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
                className="rounded-2xl bg-pink-500/15 border border-pink-300/20 p-4 text-white font-medium"
              >
                One small request from my side—please accept my Insta request as
                a friend I don&apos;t message you repeatedly.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.15 }}
              className="mt-8 pt-6 border-t border-pink-200/20 flex items-end justify-between"
            >
              <div>
                <p className="text-sm text-pink-200/80">Stay in touch</p>
                <p className="text-lg font-semibold text-white mt-0.5">
                  Aayush Panchal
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
            </motion.div>
          </motion.div>
        )}
      </div>
    </main>
  );
}