"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import TextReveal from "@/components/animations/TextReveal";

export default function DesignReveal() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const skewY = useTransform(scrollYProgress, [0, 0.5, 1], [5, 0, -5]);

  return (
    <section ref={ref} id="design" className="relative w-full min-h-[100vh] flex items-center justify-center py-20">
      <motion.div 
        style={{ y, skewY }} 
        className="max-w-screen-xl mx-auto px-6 text-center"
      >
        <TextReveal className="font-display text-4xl md:text-7xl font-bold uppercase tracking-widest text-white leading-tight justify-center">
          Obsessive Design
        </TextReveal>
        <TextReveal delay={0.2} className="font-display text-4xl md:text-7xl font-bold uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-white/50 to-white/10 leading-tight justify-center mt-2">
          Uncompromising Form
        </TextReveal>
        
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 max-w-2xl mx-auto"
        >
          <p className="font-sans text-lg md:text-xl text-white/60 font-light leading-relaxed">
            Every line, every angle, every surface of the Revuelto is dictated by a single, unwavering pursuit: absolute aerodynamic efficiency. It is the purest expression of Lamborghini DNA, sculpted by the wind.
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
