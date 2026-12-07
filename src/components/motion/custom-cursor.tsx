"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";

const CURSOR_TARGET = "[data-cursor-label]";

/**
 * Desktop-only contextual cursor. It never handles clicks, never blocks
 * pointer events, and leaves form fields on the native caret.
 */
export function CustomCursor() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);

  const x = useMotionValue(-120);
  const y = useMotionValue(-120);
  const springX = useSpring(x, { stiffness: 900, damping: 46, mass: 0.35 });
  const springY = useSpring(y, { stiffness: 900, damping: 46, mass: 0.35 });

  useEffect(() => {
    const pointer = window.matchMedia("(pointer: fine)");
    const sync = () =>
      setEnabled(
        pointer.matches && !reduceMotion && !pathname.startsWith("/admin"),
      );

    sync();
    pointer.addEventListener("change", sync);
    return () => pointer.removeEventListener("change", sync);
  }, [reduceMotion, pathname]);

  useEffect(() => {
    if (!enabled) return;

    document.documentElement.classList.add("has-custom-cursor");

    function handleMove(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;

      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);

      const target = (event.target as Element | null)?.closest?.(CURSOR_TARGET);
      const nextLabel = target?.getAttribute("data-cursor-label") ?? null;

      setLabel((current) => (current === nextLabel ? current : nextLabel));
    }

    function handleLeave() {
      setVisible(false);
    }

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("pointerleave", handleLeave);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("pointerleave", handleLeave);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[200]"
      style={{ x: springX, y: springY }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.2 }}
    >
      <motion.div
        className="relative flex -translate-x-1/2 -translate-y-1/2 items-center justify-center"
        animate={{ scale: label ? 1 : 0.55 }}
        transition={{ type: "spring", stiffness: 380, damping: 28 }}
      >
        <span
          className={`absolute rounded-full transition-[background-color,border-color,width,height] duration-300 ${
            label
              ? "h-20 w-20 border-0 bg-accent"
              : "h-11 w-11 border border-accent/60 bg-accent/5 backdrop-blur-[2px]"
          }`}
        />

        <AnimatePresence mode="wait">
          {label ? (
            <motion.span
              key={label}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="relative z-10 max-w-[74px] text-center font-mono text-[9px] leading-tight font-semibold tracking-wide text-white uppercase"
            >
              {label}
            </motion.span>
          ) : null}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
