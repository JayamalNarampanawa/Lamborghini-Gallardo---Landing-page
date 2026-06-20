"use client";

import { motion } from "framer-motion";

const stats = [
  { label: "0-100 km/h", value: "2.5", unit: "s" },
  { label: "Top Speed", value: ">350", unit: "km/h" },
  { label: "Max Power", value: "1015", unit: "CV" },
  { label: "Max Torque", value: "725", unit: "Nm" }
];

export default function Performance() {
  return (
    <section className="relative w-full bg-[#050505] py-32 px-6 lg:px-24 border-t border-white/10 z-20">
      <div className="max-w-screen-2xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-6"
        >
          {stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col items-center md:items-start text-center md:text-left">
              <span className="font-sans text-sm uppercase tracking-widest text-[var(--color-lambo-titanium)] mb-4">
                {stat.label}
              </span>
              <div className="font-display font-bold text-white flex items-baseline gap-2">
                <span className="text-6xl md:text-8xl tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-white/50">
                  {stat.value}
                </span>
                <span className="text-xl md:text-3xl text-[var(--color-lambo-green)]">
                  {stat.unit}
                </span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
