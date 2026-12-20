import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Code2, X, ArrowUpRight } from "lucide-react";
import { PROJECTS } from "../data/profile";

export default function Projects() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="work" className="py-24 px-4 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
      >
        <div>
          <p className="text-xs font-bold text-orange-600 uppercase tracking-widest">Selected Work</p>
          <h2 className="text-3xl sm:text-5xl font-extrabold mt-2 text-zinc-950 tracking-tight">
            Featured Projects
          </h2>
        </div>
        <p className="text-sm text-zinc-500 max-w-xs">
          Click on any card to preview details, tech stack, and live links.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {PROJECTS.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: index * 0.1 }}
            whileHover={{ y: -6 }}
            onClick={() => setSelected(project)}
            className="group cursor-pointer rounded-3xl p-5 border border-zinc-200 bg-white shadow-sm hover:shadow-2xl hover:shadow-zinc-900/10 hover:border-orange-300 transition-all flex flex-col justify-between"
          >
            <div>
              {/* Upgraded Mini Browser Mockup */}
              <div className="h-40 rounded-2xl bg-zinc-950 p-4 flex flex-col justify-between mb-5 overflow-hidden relative">
                <div className="flex items-center justify-between">
                  <div className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-500/90" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
                  </div>
                  <ArrowUpRight
                    size={16}
                    className="text-zinc-500 group-hover:text-orange-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                  />
                </div>

                <div className="space-y-2.5">
                  <div className={`h-2.5 w-12 rounded-full ${project.mockupAccent}`} />
                  <div className="h-3.5 w-3/4 rounded bg-white/90" />
                  <div className="h-2 w-full rounded bg-white/25" />
                  <div className="h-2 w-2/3 rounded bg-white/15" />
                </div>
              </div>

              <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold border mb-3 ${project.badge}`}>
                {project.category}
              </span>
              <h3 className="text-xl font-bold text-zinc-950 group-hover:text-orange-600 transition-colors">
                {project.title}
              </h3>
              <p className="text-sm text-zinc-600 mt-2 leading-relaxed">{project.summary}</p>
            </div>

            <div className="flex flex-wrap gap-2 mt-5 pt-4 border-t border-zinc-100">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="text-xs px-2.5 py-1 rounded-lg bg-zinc-100 text-zinc-700 font-medium"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Animated Preview Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-zinc-950/60 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 15 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl bg-white border border-zinc-200 p-7 shadow-2xl"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold border ${selected.badge}`}>
                    {selected.category}
                  </span>
                  <h3 className="text-2xl font-extrabold mt-3 text-zinc-950">{selected.title}</h3>
                </div>
                <button
                  onClick={() => setSelected(null)}
                  className="p-2 rounded-xl text-zinc-500 hover:bg-zinc-100 transition"
                >
                  <X size={20} />
                </button>
              </div>
              <p className="text-sm text-zinc-600 mt-3 leading-relaxed">{selected.summary}</p>
              <div className="flex gap-3 mt-7">
                <a
                  href={selected.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-zinc-950 hover:bg-orange-600 text-white text-sm font-semibold transition"
                >
                  Live Demo <ExternalLink size={16} />
                </a>
                <a
                  href={selected.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 rounded-xl border border-zinc-300 text-zinc-900 hover:bg-zinc-50 text-sm font-semibold transition"
                >
                  GitHub <Code2 size={16} />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}