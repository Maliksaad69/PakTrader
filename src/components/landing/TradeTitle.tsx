"use client";

import { motion, useReducedMotion } from "motion/react";

// Adapted from React Bits BlurText (David Haz). See REACT-BITS-LICENSE.txt.
export function TradeTitle() {
  const reducedMotion = useReducedMotion();

  return (
    <h1 id="landing-title" aria-label="Find your next export market.">
      {["Find your next", "export market."].map((line, index) => (
        <motion.span
          key={line}
          aria-hidden="true"
          initial={false}
          animate={reducedMotion ? { opacity: 1, y: 0 } : { filter: ["blur(4px)", "blur(0px)"], opacity: [0.78, 1], y: [9, 0] }}
          transition={{ duration: reducedMotion ? 0 : 0.65, delay: reducedMotion ? 0 : index * 0.095, ease: [0.22, 1, 0.36, 1] }}
        >
          {line}
        </motion.span>
      ))}
    </h1>
  );
}
