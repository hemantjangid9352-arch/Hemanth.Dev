import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { PROFILE, STATS } from "../data/profile";

const WORDS = ["premium", "blazing fast", "high-converting", "modern"];

export default function Hero() {
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % WORDS.length);
    }, 2400);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="relative pt-36 pb-16 px-4 overflow-hidden">
      {/* Warm Ambient Background Glow */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[560px] h-[300px] bg-gradient-to-r from-orange-200/50 via-rose-100/40 to-amber-100/50 blur-[100px] rounded-full pointer-events-none" />

      <div className="relative max-w-4xl mx-auto text-center">
        {/* 1. Rotating Gradient Border Badge */}
        <div className="relative inline-flex p-[1.5px] rounded-full overflow-hidden mb-7 shadow-md shadow-orange-500/10">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            className="absolute inset-[-100%] bg-[conic-gradient(from_0deg,#f97316,#f43f5e,#10b981,#f97316)]"
          />
          <div className="relative inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white text-zinc-900 text-xs font-bold">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping absolute" />
            <span className="h-2 w-2 rounded-full bg-emerald-500 relative" />
            {PROFILE.availability}
          </div>
        </div>

        {/* 2. Headline with Smooth Changing Word */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] text-zinc-950"
        >
          Websites that look{" "}
          <span className="inline-block relative h-[1.15em] align-bottom overflow-hidden min-w-[210px] sm:min-w-[340px]">
            <AnimatePresence mode="wait">
              <motion.span
                key={WORDS[wordIndex]}
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -40, opacity: 0 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="block bg-gradient-to-r from-orange-600 via-rose-500 to-amber-500 bg-clip-text text-transparent"
              >
                {WORDS[wordIndex]}
              </motion.span>
            </AnimatePresence>
          </span>{" "}
          <br className="hidden sm:block" />
          and bring clients.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-6 text-base sm:text-lg text-zinc-600 max-w-2xl mx-auto leading-relaxed"
        >
          Hi, I&apos;m <strong className="text-zinc-900">{PROFILE.name}</strong> — a {PROFILE.role} crafting fast, modern, mobile-friendly landing pages for businesses &amp; startups.
        </motion.p>

        {/* 3. CTA Buttons with Shine Hover */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5"
        >
          <a
            href="#work"
            className="group relative overflow-hidden w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-semibold bg-zinc-950 text-white shadow-xl shadow-zinc-950/20 transition active:scale-95"
          >
            <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
            <span className="relative">View My Work</span>
            <ArrowDownRight size={18} className="relative group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
          </a>

          <a
            href={`https://wa.me/${PROFILE.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-semibold bg-white border border-zinc-300 hover:border-emerald-500 hover:bg-emerald-50/50 text-zinc-900 shadow-sm transition active:scale-95"
          >
            <FaWhatsapp size={19} className="text-emerald-600" />
            Chat on WhatsApp
          </a>
        </motion.div>

        {/* Mini Trust Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-14 grid grid-cols-3 gap-4 max-w-xl mx-auto pt-8 border-t border-zinc-200/80"
        >
          {STATS.map((item) => (
            <div key={item.label}>
              <p className="text-lg sm:text-2xl font-extrabold text-zinc-950">{item.value}</p>
              <p className="text-xs sm:text-sm text-zinc-500 mt-0.5">{item.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}