"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import Button from "./Button";

function MagneticLink({ children, href }: { children: React.ReactNode; href: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current!.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({ x: middleX * 0.2, y: middleY * 0.2 });
  };

  const reset = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      className="relative hover:text-white transition-colors duration-300 py-2"
    >
      {children}
    </motion.a>
  );
}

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
              <MagneticLink href={`#${item.toLowerCase()}`}>
                {item}
              </MagneticLink>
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
