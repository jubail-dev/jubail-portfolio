"use client";

import { useRef, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { clipIn } from "./variants";

type ImageRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

/** Editorial curtain reveal for images and project previews. */
export function ImageReveal({
  children,
  className,
  delay = 0,
}: ImageRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <div ref={ref} className={className}>
      {reduceMotion ? (
        children
      ) : (
        <motion.div
          className="h-full w-full"
          variants={clipIn}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          transition={{ delay }}
        >
          {children}
        </motion.div>
      )}
    </div>
  );
}
