"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import Button from "./Button";

export default function Navigation() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    
    if (latest > 50) {
      setHasScrolled(true);
    } else {
      setHasScrolled(false);
    }

    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  return (
    <motion.nav
      variants={{
        visible: { y: 0, opacity: 1 },
        hidden: { y: "-100%", opacity: 0 }
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        hasScrolled ? "bg-black/40 backdrop-blur-md border-b border-white/5" : "bg-transparent"
      }`}
    >
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-12 h-24 flex items-center justify-between">
        {/* Logo */}
        <div className="flex-1">
          <a href="#" className="font-display font-bold text-xl tracking-[0.2em] uppercase flex items-center gap-2">
            <span className="text-[var(--color-lambo-green)]">L</span>
            <span>Lamborghini</span>
          </a>
        </div>

        {/* Links */}
        <ul className="hidden lg:flex items-center gap-10 font-sans text-sm tracking-widest uppercase text-white/70">
          {["Overview", "Design", "Performance", "Technology", "Interior"].map((item) => (
            <li key={item}>
              <a href={`#${item.toLowerCase()}`} className="hover:text-white transition-colors hover:text-shadow-sm">
                {item}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="flex-1 flex justify-end">
          <Button variant="primary">Build Yours</Button>
        </div>
      </div>
    </motion.nav>
  );
}
