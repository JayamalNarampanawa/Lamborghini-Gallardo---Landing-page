"use client";

import { motion } from "framer-motion";

export default function Powertrain() {
  return (
    <section id="technology" className="relative w-full min-h-[150vh] flex flex-col items-center justify-center px-6 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: false, margin: "-20%" }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="max-w-3xl bg-black/40 backdrop-blur-md border border-white/10 p-12 rounded-3xl"
      >
        <h2 className="font-display text-4xl md:text-6xl font-bold uppercase tracking-tighter text-white mb-8">
          Beyond <span className="text-[var(--color-lambo-lime)]">Pure Power</span>
        </h2>
        
        <div className="space-y-4 text-xl font-sans text-white/70 font-light">
          <p>The legendary V12 evolves.</p>
          <p>Hybrid technology unleashes a new era.</p>
          <p className="text-[var(--color-lambo-green)] font-medium mt-6 text-2xl uppercase tracking-widest drop-shadow-[0_0_10px_rgba(166,255,0,0.3)]">
            Instant torque. Unlimited emotion.
          </p>
        </div>
      </motion.div>
    </section>
  );
}
