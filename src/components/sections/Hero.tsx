"use client";

import { motion } from "framer-motion";
import TextReveal from "@/components/animations/TextReveal";

export default function Hero() {
  return (
    <section id="overview" className="relative w-full min-h-[150vh] flex flex-col items-center justify-start pt-[30vh]">
      <div className="text-center">
        <TextReveal className="font-display text-5xl md:text-8xl lg:text-[10rem] font-bold uppercase tracking-tighter text-white leading-[0.9] mix-blend-overlay justify-center">
          Dare To Be
        </TextReveal>
        <TextReveal delay={0.5} className="font-display text-5xl md:text-8xl lg:text-[10rem] font-bold uppercase tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-lambo-green)] to-[var(--color-lambo-lime)] mix-blend-normal justify-center mt-2">
          Extraordinary
        </TextReveal>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 text-xl md:text-3xl font-sans text-white/70 tracking-widest uppercase font-light"
        >
          The future of Lamborghini performance.
        </motion.p>
      </div>
    </section>
  );
}
