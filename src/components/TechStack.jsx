import { motion } from "framer-motion";
import { TECH_STACK } from "../data/profile";

export default function TechStack() {
  return (
    <section className="py-6 px-4 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
        className="rounded-2xl border border-zinc-200 bg-white p-5 flex flex-wrap items-center justify-center gap-2.5 shadow-sm"
      >
        {TECH_STACK.map((item) => (
          <motion.span
            key={item}
            whileHover={{ y: -2, scale: 1.04 }}
            className="px-4 py-2 rounded-xl text-sm font-semibold bg-zinc-950 text-white hover:bg-gradient-to-r hover:from-orange-500 hover:to-rose-500 transition-all cursor-default shadow-sm"
          >
            {item}
          </motion.span>
        ))}
      </motion.div>
    </section>
  );
}