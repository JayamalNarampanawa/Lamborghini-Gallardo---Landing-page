"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";

export default function Reassembly() {
  return (
    <section className="relative w-full min-h-[150vh] flex flex-col items-center justify-center text-center px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: false, margin: "-20%" }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <h2 className="font-display text-6xl md:text-9xl font-bold uppercase tracking-tighter text-white mb-4 drop-shadow-2xl">
          Pure <br /> Lamborghini
        </h2>
        
        <p className="font-sans text-xl md:text-2xl text-[var(--color-lambo-titanium)] uppercase tracking-widest font-light mb-12">
          Uncompromising. Unforgettable.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <Button variant="primary" className="w-full sm:w-auto px-12 py-4 text-lg">
            Build Yours
          </Button>
          <Button variant="ghost" className="w-full sm:w-auto px-12 py-4 text-lg">
            Explore Specifications
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
