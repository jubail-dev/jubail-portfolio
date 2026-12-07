"use client";

import { motion, useReducedMotion } from "motion/react";
import { EASE_EXPO } from "./variants";

type AnimatedTextProps = {
  text: string;
  className?: string;
  mode?: "words" | "characters";
  delay?: number;
};

/** Masked word/character reveal — the string stays in the DOM for SEO and a11y. */
export function AnimatedText({
  text,
  className,
  mode = "words",
  delay = 0,
}: AnimatedTextProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <span className={className}>{text}</span>;
  }

  const units =
    mode === "characters" ? Array.from(text) : text.split(" ");

  return (
    <span className={className}>
      {units.map((unit, index) => (
        <span
          key={`${unit}-${index}`}
          className="inline-block overflow-hidden align-bottom"
        >
          <motion.span
            className="inline-block"
            initial={{ y: "115%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{
              duration: 0.9,
              ease: EASE_EXPO,
              delay: delay + index * (mode === "characters" ? 0.028 : 0.065),
            }}
          >
            {unit === " " ? "\u00a0" : unit}
            {mode === "words" && index < units.length - 1 ? "\u00a0" : null}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
