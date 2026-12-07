"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import type { ReactNode } from "react";
import { riseIn, VIEWPORT } from "./variants";

type RevealProps = {
  children?: ReactNode;
  className?: string;
  delay?: number;
  variants?: Variants;
  amount?: number;
};

/** Viewport-triggered entrance that becomes a no-op for reduced motion. */
export function Reveal({
  children,
  className,
  delay = 0,
  variants = riseIn,
  amount,
}: RevealProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={amount ? { ...VIEWPORT, amount } : VIEWPORT}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}
