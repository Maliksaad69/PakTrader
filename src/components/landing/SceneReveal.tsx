"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef, type ReactNode } from "react";

const movement = {
  left: { x: [-30, 0] },
  right: { x: [30, 0] },
  rise: { y: [24, 0] },
  scale: { scale: [0.96, 1], y: [14, 0] },
};

export function SceneReveal({
  children,
  className,
  from = "rise",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  from?: keyof typeof movement;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const entered = useInView(ref, { once: true, amount: 0.08 });
  const reduced = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={false}
      animate={entered && !reduced ? { ...movement[from], opacity: [0.48, 1] } : undefined}
      transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
