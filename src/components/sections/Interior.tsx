"use client";

import { motion } from "framer-motion";

export default function Interior() {
  return (
    <section id="interior" className="relative w-full min-h-[150vh] flex items-end justify-start px-6 lg:px-24 pb-[30vh]">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, margin: "-20%" }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="max-w-2xl bg-gradient-to-t from-black via-black/80 to-transparent p-12 -ml-12"
      >
        <h2 className="font-display text-4xl md:text-6xl font-bold uppercase tracking-tighter text-white mb-6 leading-tight">
          Designed Around <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-[var(--color-lambo-titanium)]">
            The Driver
          </span>
        </h2>
        
        <div className="space-y-4 text-lg font-sans text-white/60">
          <p>Every control within reach.</p>
          <p>Every detail crafted with purpose.</p>
          <p>The cockpit becomes an extension of you.</p>
        </div>
        
        <div className="mt-10 flex gap-6 text-sm uppercase tracking-widest text-[var(--color-lambo-titanium)]">
          <span>Carbon Fiber</span>
          <span>•</span>
          <span>Alcantara</span>
          <span>•</span>
          <span>Digital Interface</span>
        </div>
      </motion.div>
    </section>
  );
}
