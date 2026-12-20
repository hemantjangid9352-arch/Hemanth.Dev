import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { PROFILE } from "../data/profile";

const NAV_LINKS = [
  { name: "Home", href: "#home" },
  { name: "Work", href: "#work" },
  { name: "Services", href: "#services" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Brand name ko "." se split karke ".dev" ko orange color dene ke liye
  const [brandName, brandExt] = PROFILE.brand.split(".");

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 inset-x-0 z-50 px-4 pt-3"
    >
      <div className="max-w-6xl mx-auto rounded-2xl border border-zinc-200/80 bg-[#FAF9F6]/85 backdrop-blur-lg shadow-sm">
        <div className="px-5 h-16 flex items-center justify-between">
          {/* Logo - Hemanth.dev Orange Style */}
          <a
            href="#home"
            className="text-lg font-extrabold tracking-tight text-zinc-950"
          >
            {brandName}
            {brandExt && <span className="text-orange-500">.{brandExt}</span>}
          </a>

          {/* Desktop Links */}
          <nav className="hidden md:flex items-center gap-1 bg-zinc-100/90 p-1 rounded-xl">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-4 py-1.5 text-sm font-medium text-zinc-600 hover:text-zinc-950 hover:bg-white rounded-lg transition-all"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Action */}
          <div className="flex items-center gap-2">
            <a
              href={`https://wa.me/${PROFILE.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-orange-500 hover:bg-orange-600 text-white shadow-sm shadow-orange-500/20 transition active:scale-95"
            >
              <MessageCircle size={16} />
              Hire Me
            </a>

            {/* Animated Hamburger Button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle Menu"
              className="md:hidden w-10 h-10 rounded-xl border border-zinc-200 flex flex-col items-center justify-center gap-1.5 hover:bg-zinc-100 transition"
            >
              <span
                className={`block h-0.5 w-5 bg-zinc-900 rounded-full transition-all duration-300 ${
                  menuOpen ? "rotate-45 translate-y-2" : ""
                }`}
              />
              <span
                className={`block h-0.5 w-5 bg-zinc-900 rounded-full transition-all duration-300 ${
                  menuOpen ? "opacity-0 scale-x-0" : ""
                }`}
              />
              <span
                className={`block h-0.5 w-5 bg-zinc-900 rounded-full transition-all duration-300 ${
                  menuOpen ? "-rotate-45 -translate-y-2" : ""
                }`}
              />
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="md:hidden overflow-hidden border-t border-zinc-200/80"
            >
              <div className="p-4 flex flex-col gap-1.5">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="px-4 py-2.5 rounded-xl text-sm font-medium text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 transition"
                  >
                    {link.name}
                  </a>
                ))}
                <a
                  href={`https://wa.me/${PROFILE.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="mt-2 flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold bg-orange-500 hover:bg-orange-600 text-white transition"
                >
                  <MessageCircle size={16} />
                  Chat on WhatsApp
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}