"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="overview" className="relative w-full min-h-[150vh] flex flex-col items-center justify-start pt-[30vh]">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
        className="text-center"
      >
        <h1 className="font-display text-5xl md:text-8xl lg:text-[10rem] font-bold uppercase tracking-tighter text-white leading-none mix-blend-overlay">
          Dare To Be <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-lambo-green)] to-[var(--color-lambo-lime)] mix-blend-normal">
            Extraordinary
          </span>
        </h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 1.5 }}
          className="mt-8 text-xl md:text-3xl font-sans text-white/70 tracking-widest uppercase font-light"
        >
          The future of Lamborghini performance.
        </motion.p>
      </motion.div>
    </section>
  );
}
