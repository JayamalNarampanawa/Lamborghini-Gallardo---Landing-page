"use client";

import { motion } from "framer-motion";

export default function DesignReveal() {
  return (
    <section id="design" className="relative w-full min-h-[150vh] flex items-center justify-start px-6 lg:px-24">
      <motion.div
        initial={{ opacity: 0, x: -100 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: false, margin: "-20%" }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="max-w-2xl"
      >
        <h2 className="font-display text-4xl md:text-7xl font-bold uppercase tracking-tighter text-white mb-6">
          Designed By <br />
          <span className="text-[var(--color-lambo-titanium)]">Obsession</span>
        </h2>
        
        <div className="space-y-6 text-xl font-sans text-white/60 font-light">
          <p>Every line cuts through the air.</p>
          <p>Every surface serves a purpose.</p>
          <p className="text-white/90 font-medium">A sculpture shaped by pure performance.</p>
        </div>
      </motion.div>
    </section>
  );
}
