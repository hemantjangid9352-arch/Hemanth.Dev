import { motion } from "framer-motion";
import { Code2, Layout, Wrench } from "lucide-react";
import { SERVICES } from "../data/profile";

const ICONS = [Layout, Code2, Wrench];

export default function Services() {
  return (
    <section id="services" className="py-20 px-4 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <p className="text-xs font-bold text-orange-600 uppercase tracking-widest">Services</p>
        <h2 className="text-3xl sm:text-5xl font-extrabold mt-2 text-zinc-950 tracking-tight">
          What I can build for you
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {SERVICES.map((service, idx) => {
          const Icon = ICONS[idx];
          return (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className="group p-7 rounded-3xl border border-zinc-200 bg-white shadow-sm hover:shadow-xl hover:border-orange-300 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="h-12 w-12 rounded-2xl bg-zinc-950 group-hover:bg-gradient-to-br group-hover:from-orange-500 group-hover:to-rose-500 text-white flex items-center justify-center transition-all shadow-sm">
                    <Icon size={22} />
                  </div>
                  <span className="text-3xl font-extrabold text-zinc-200 group-hover:text-orange-200 transition-colors">
                    {service.step}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-zinc-950">{service.title}</h3>
                <p className="text-sm text-zinc-600 mt-2.5 leading-relaxed">{service.desc}</p>
              </div>
              <p className="text-sm font-bold text-orange-600 mt-6 pt-4 border-t border-zinc-100">
                {service.price}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}