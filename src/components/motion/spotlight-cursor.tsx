"use client";

import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";

const INTERACTIVE =
  "a, button, [role='button'], [data-cursor-label], input, textarea, select, [contenteditable='true']";

/**
 * The single global cursor: a precise charcoal dot inside a soft, warm glow.
 * One pointer listener, no pointer events of its own, and native cursor
 * behaviour is restored whenever the effect is disabled.
 */
export function SpotlightCursor() {
  const [enabled, setEnabled] = useState(false);
  const [active, setActive] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const glowX = useSpring(x, { stiffness: 170, damping: 24, mass: 0.6 });
  const glowY = useSpring(y, { stiffness: 170, damping: 24, mass: 0.6 });
  const coreX = useSpring(x, { stiffness: 320, damping: 30, mass: 0.4 });
  const coreY = useSpring(y, { stiffness: 320, damping: 30, mass: 0.4 });

  const intensity = useMotionValue(0);
  const glowScale = useTransform(intensity, [0, 1], [1, 1.14]);
  const glowOpacity = useTransform(intensity, [0, 1], [0.9, 1]);
  const dotScale = useTransform(intensity, [0, 1], [1, 0.7]);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setEnabled(fine.matches && !reduced.matches);

    sync();
    fine.addEventListener("change", sync);
    reduced.addEventListener("change", sync);

    return () => {
      fine.removeEventListener("change", sync);
      reduced.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (!enabled) {
      root.classList.remove("has-custom-cursor");
      return;
    }

    root.classList.add("has-custom-cursor");

    let positioned = false;

    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;

      x.set(event.clientX);
      y.set(event.clientY);
      setActive(true);

      if (!positioned) {
        positioned = true;
        glowX.jump(event.clientX);
        glowY.jump(event.clientY);
        coreX.jump(event.clientX);
        coreY.jump(event.clientY);
      }

      const target = event.target as Element | null;
      const interactive = Boolean(target?.closest?.(INTERACTIVE));
      if ((intensity.get() > 0.5) !== interactive) {
        intensity.set(interactive ? 1 : 0);
      }
    };

    const enter = () => setActive(true);
    const leave = () => {
      setActive(false);
      intensity.set(0);
    };
    const out = (event: MouseEvent) => {
      if (!event.relatedTarget) leave();
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerenter", enter, { passive: true });
    document.addEventListener("pointerleave", leave, { passive: true });
    document.addEventListener("mouseout", out, { passive: true });
    window.addEventListener("blur", leave);

    return () => {
      root.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerenter", enter);
      document.removeEventListener("pointerleave", leave);
      document.removeEventListener("mouseout", out);
      window.removeEventListener("blur", leave);
    };
  }, [enabled, x, y, glowX, glowY, coreX, coreY, intensity]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[250]"
      animate={{ opacity: active ? 1 : 0 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
    >
      <motion.div
        className="absolute left-0 top-0"
        style={{ x: glowX, y: glowY, scale: glowScale, opacity: glowOpacity }}
      >
        <div
          className="h-[190px] w-[190px] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(255,211,115,0.58) 0%, rgba(255,228,155,0.30) 32%, rgba(255,239,198,0) 70%)",
          }}
        />
      </motion.div>

      <motion.div className="absolute left-0 top-0" style={{ x: coreX, y: coreY }}>
        <div
          className="h-[92px] w-[92px] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(255,224,140,0.36) 0%, rgba(255,235,180,0.14) 45%, rgba(255,242,210,0) 72%)",
          }}
        />
      </motion.div>

      <motion.div
        className="absolute left-0 top-0"
        style={{ x, y, scale: dotScale }}
      >
        <div className="h-[10px] w-[10px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-charcoal shadow-[0_2px_12px_rgba(23,26,24,0.28)] ring-1 ring-white/40" />
      </motion.div>
    </motion.div>
  );
}
