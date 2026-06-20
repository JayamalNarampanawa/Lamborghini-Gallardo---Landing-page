"use client";

import { useRef, useState } from "react";
import { HTMLMotionProps, motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ButtonProps extends HTMLMotionProps<"button"> {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
}

export default function Button({ children, variant = "primary", className, ...props }: ButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e: React.MouseEvent<HTMLButtonElement>) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current!.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({ x: middleX * 0.15, y: middleY * 0.15 });
  };

  const reset = () => {
    setPosition({ x: 0, y: 0 });
  };

  const baseStyles = "relative overflow-hidden px-8 py-3 rounded-full font-display uppercase tracking-wider text-sm transition-all duration-300 backdrop-blur-md border group";
  
  const variants = {
    primary: "border-[var(--color-lambo-green)] text-white hover:text-black shadow-[0_0_10px_rgba(166,255,0,0.1)]",
    secondary: "border-white/20 text-white hover:border-white hover:text-black",
    ghost: "border-transparent text-white/70 hover:text-white"
  };

  const sweepColors = {
    primary: "bg-[var(--color-lambo-green)]",
    secondary: "bg-white",
    ghost: "bg-white/10"
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      className={cn(baseStyles, variants[variant], className)}
      {...props}
    >
      <div className={cn("absolute inset-0 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]", sweepColors[variant])} />
      <span className="relative z-10 block mix-blend-difference text-white group-hover:text-black">{children}</span>
    </motion.button>
  );
}
