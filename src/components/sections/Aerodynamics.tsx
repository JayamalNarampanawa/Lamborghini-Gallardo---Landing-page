"use client";

import { motion, Variants } from "framer-motion";

export default function Aerodynamics() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section id="performance" className="relative w-full min-h-[150vh] flex items-center justify-end px-6 lg:px-24">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, margin: "-20%" }}
        className="max-w-xl text-right"
      >
        <motion.h2 variants={itemVariants} className="font-display text-4xl md:text-6xl font-bold uppercase tracking-tighter text-white mb-10">
          Air Becomes <br />
          <span className="text-[var(--color-lambo-green)] drop-shadow-[0_0_15px_rgba(166,255,0,0.5)]">Performance</span>
        </motion.h2>
        
        <div className="space-y-8">
          {[
            "Active Aerodynamics",
            "Intelligent Air Management",
            "Maximum Downforce",
            "Minimal Drag"
          ].map((feature, idx) => (
            <motion.div key={idx} variants={itemVariants} className="flex items-center justify-end gap-4">
              <span className="font-sans text-xl tracking-wider text-white/80 uppercase">{feature}</span>
              <div className="w-12 h-[2px] bg-[var(--color-lambo-green)] shadow-[0_0_10px_var(--color-lambo-green)]" />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
