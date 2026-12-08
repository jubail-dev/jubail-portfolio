"use client";

import { motion, useScroll, useSpring, useReducedMotion } from "motion/react";

/** A hairline reading-progress indicator pinned to the top of the viewport. */
export function ScrollProgress() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  });

  if (reduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[120] h-[2px] origin-left bg-primary"
      style={{ scaleX }}
    />
  );
}
