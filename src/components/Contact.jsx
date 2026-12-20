 import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Send, ArrowUpRight, CheckCircle2, Clock, ShieldCheck, AlertCircle } from "lucide-react";
import { FaGithub, FaWhatsapp, FaLinkedinIn } from "react-icons/fa";
import { PROFILE } from "../data/profile";

export default function Contact() {
  const [status, setStatus] = useState(""); // "", "sending", "success", "error"

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    const formData = new FormData(e.target);
    formData.append("access_key", "5558cca5-8530-41c4-a784-d084bea7b26a");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setStatus("success");
        e.target.reset();
        setTimeout(() => setStatus(""), 4000);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-24 px-4 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55 }}
        className="relative overflow-hidden rounded-[2rem] bg-zinc-950 text-white p-8 sm:p-12 lg:p-16 shadow-2xl border border-zinc-800"
      >
        <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-orange-500/20 blur-[100px] pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-rose-500/15 blur-[100px] pointer-events-none" />

        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Pitch */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs font-semibold">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Available for new projects
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.1]">
              Let&apos;s build something{" "}
              <span className="bg-gradient-to-r from-orange-400 to-rose-400 bg-clip-text text-transparent">
                remarkable.
              </span>
            </h2>

            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
              Apne business ke liye ek fast, modern website chahiye? Message bhejein — main jaldi reply karke aapko best quote dunga.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3 text-sm text-zinc-300">
                <Clock size={18} className="text-orange-400 shrink-0" />
                <span>Fast reply — typically within 2–3 hours</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-zinc-300">
                <ShieldCheck size={18} className="text-orange-400 shrink-0" />
                <span>Clean code &amp; mobile-first responsive UI</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-zinc-300">
                <CheckCircle2 size={18} className="text-orange-400 shrink-0" />
                <span>Friendly support after launch</span>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={`https://wa.me/${PROFILE.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-sm transition-all shadow-lg shadow-emerald-500/20 active:scale-95"
              >
                <FaWhatsapp size={20} />
                Chat Directly on WhatsApp
                <ArrowUpRight size={17} />
              </a>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-white/[0.04] backdrop-blur-md border border-white/10 p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-zinc-400 mb-1.5">Your Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Hemanth Jangid"
                      className="w-full px-4 py-3 rounded-xl border border-white/10 bg-zinc-900/80 text-white placeholder-zinc-500 text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-zinc-400 mb-1.5">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="rahul@company.com"
                      className="w-full px-4 py-3 rounded-xl border border-white/10 bg-zinc-900/80 text-white placeholder-zinc-500 text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1.5">Project Details</label>
                  <textarea
                    name="message"
                    rows="4"
                    required
                    placeholder="Tell me about your website, timeline, or goals..."
                    className="w-full px-4 py-3 rounded-xl border border-white/10 bg-zinc-900/80 text-white placeholder-zinc-500 text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition resize-none"
                  />
                </div>
                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-400 hover:to-rose-400 text-white font-semibold text-sm shadow-lg shadow-orange-500/25 transition disabled:opacity-60"
                >
                  {status === "sending" ? "Sending..." : "Send Project Inquiry"}
                  <Send size={16} />
                </motion.button>
              </form>

              <AnimatePresence>
                {status === "success" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-4 p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-sm text-center font-medium flex items-center justify-center gap-2"
                  >
                    <CheckCircle2 size={16} />
                    Message sent! Main jaldi hi aapko reply karunga.
                  </motion.div>
                )}

                {status === "error" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-4 p-3.5 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-sm text-center font-medium flex items-center justify-center gap-2"
                  >
                    <AlertCircle size={16} />
                    Kuch galat ho gaya, please dobara try karein ya WhatsApp karein.
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Footer Bar */}
        <div className="relative mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="text-xs text-zinc-400">
            © {new Date().getFullYear()} <span className="text-white font-semibold">{PROFILE.name}</span> • Built with React &amp; Tailwind CSS
          </p>

          <div className="flex items-center gap-2.5">
            <a href={`https://wa.me/${PROFILE.whatsapp}`} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="h-10 w-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-zinc-300 hover:bg-emerald-500 hover:text-zinc-950 hover:border-emerald-500 transition-all">
              <FaWhatsapp size={18} />
            </a>
            <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="h-10 w-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-zinc-300 hover:bg-white hover:text-zinc-950 hover:border-white transition-all">
              <FaGithub size={18} />
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="h-10 w-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-zinc-300 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all">
              <FaLinkedinIn size={17} />
            </a>
            <a href={`mailto:${PROFILE.email}`} aria-label="Email" className="h-10 w-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-zinc-300 hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all">
              <Mail size={17} />
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}   