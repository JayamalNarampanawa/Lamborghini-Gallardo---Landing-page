"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const images = [
  { src: "https://images.unsplash.com/photo-1627454819213-f59f30b91565?q=80&w=1200&auto=format&fit=crop", alt: "Lamborghini Front", span: "col-span-12 md:col-span-8" },
  { src: "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?q=80&w=800&auto=format&fit=crop", alt: "Lamborghini Detail", span: "col-span-12 md:col-span-4" },
  { src: "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?q=80&w=800&auto=format&fit=crop", alt: "Lamborghini Interior", span: "col-span-12 md:col-span-4" },
  { src: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=1200&auto=format&fit=crop", alt: "Lamborghini Rear", span: "col-span-12 md:col-span-8" },
];

export default function Gallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 100]);

  return (
    <section ref={containerRef} id="gallery" className="relative w-full bg-[#050505] py-32 px-6 lg:px-12 z-20 overflow-hidden">
      <div className="max-w-screen-2xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <h2 className="font-display text-4xl md:text-6xl font-bold uppercase tracking-tighter text-white">
            Editorial <span className="text-[var(--color-lambo-green)]">Gallery</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-12 gap-6">
          {images.map((image, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <motion.div 
                key={idx}
                style={{ y: isEven ? y1 : y2 }}
                className={`${image.span} relative h-[50vh] md:h-[70vh] rounded-2xl overflow-hidden group`}
              >
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src={image.src} 
                  alt={image.alt}
                  className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-700 ease-out"
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
