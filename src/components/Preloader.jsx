import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { PROFILE } from "../data/profile";

const PANELS = [0, 1, 2, 3, 4];

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsDone(true), 250);
          setTimeout(() => onComplete(), 1100);
          return 100;
        }
        const jump = Math.floor(Math.random() * 9) + 5;
        return Math.min(prev + jump, 100);
      });
    }, 65);

    return () => clearInterval(interval);
  }, [onComplete]);

  const letters = PROFILE.brand.split("");

  return (
    <div className="fixed inset-0 z-[100] pointer-events-none">
      {/* 5-Panel Staggered Split Curtain */}
      <div className="absolute inset-0 grid grid-cols-5">
        {PANELS.map((i) => (
          <motion.div
            key={i}
            initial={{ y: 0 }}
            animate={{ y: isDone ? "-100%" : 0 }}
            transition={{
              duration: 0.75,
              delay: i * 0.07,
              ease: [0.76, 0, 0.24, 1],
            }}
            className="h-full w-full bg-[#0A0A0C] border-r border-white/[0.04] last:border-r-0"
          />
        ))}
      </div>

      {/* Center Content — Fades out cleanly before panels lift */}
      <motion.div
        animate={{
          opacity: isDone ? 0 : 1,
          y: isDone ? -24 : 0,
        }}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className="relative z-10 h-full w-full flex flex-col justify-between p-6 sm:p-10"
      >
        {/* Top Minimal Label */}
        <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.28em] text-zinc-500 font-medium">
          <span>Portfolio &apos;26</span>
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-orange-500 animate-pulse" />
            Loading Experience
          </span>
        </div>

        {/* Center Staggered Letter Mask Reveal */}
        <div className="flex flex-col items-center justify-center text-center">
          <div className="overflow-hidden flex">
            {letters.map((char, idx) => (
              <motion.span
                key={idx}
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.045,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`text-4xl sm:text-7xl font-extrabold tracking-tight ${
                  idx >= PROFILE.brand.indexOf(".")
                    ? "text-orange-500"
                    : "text-white"
                }`}
              >
                {char}
              </motion.span>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="mt-3 text-xs sm:text-sm text-zinc-500 tracking-[0.3em] uppercase"
          >
            Frontend &amp; React.js Developer
          </motion.p>
        </div>

        {/* Bottom Architectural Counter + Hairline Bar */}
        <div className="space-y-4">
          <div className="flex items-end justify-between">
            <span className="text-xs text-zinc-500 uppercase tracking-[0.2em]">
              Initializing UI
            </span>
            <span className="text-5xl sm:text-7xl font-light tracking-tighter text-white tabular-nums leading-none">
              {String(progress).padStart(2, "0")}
              <span className="text-orange-500 text-2xl sm:text-3xl ml-1">%</span>
            </span>
          </div>

          {/* Ultra-thin Hairline Progress */}
          <div className="w-full h-[1.5px] bg-white/10 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-orange-500 via-rose-500 to-amber-400"
              initial={{ width: "0%" }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.12, ease: "linear" }}
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}