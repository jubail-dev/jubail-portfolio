"use client";

import { useEffect } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";

/**
 * Drafting-plane background: a single architectural guide system with one
 * orbital path and a few modular masses. No particles, no blur, no canvas.
 * Parallax is pointer-driven on fine-pointer devices only.
 */
export function ArchitecturalField() {
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const x = useSpring(pointerX, { stiffness: 55, damping: 22, mass: 0.7 });
  const y = useSpring(pointerY, { stiffness: 55, damping: 22, mass: 0.7 });

  const guidesX = useTransform(x, (value) => value * 4);
  const guidesY = useTransform(y, (value) => value * 4);
  const modulesX = useTransform(x, (value) => value * 11);
  const modulesY = useTransform(y, (value) => value * 9);
  const orbitX = useTransform(x, (value) => value * 17);
  const orbitY = useTransform(y, (value) => value * 13);

  useEffect(() => {
    if (reduceMotion || !window.matchMedia("(pointer: fine)").matches) return;

    const handleMove = (event: PointerEvent) => {
      pointerX.set((event.clientX / window.innerWidth - 0.5) * 2);
      pointerY.set((event.clientY / window.innerHeight - 0.5) * 2);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, [reduceMotion, pointerX, pointerY]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Layer 01 — fixed measurement guides and their intersections */}
      <motion.div
        className="absolute inset-0"
        style={{ x: guidesX, y: guidesY }}
      >
        <span className="absolute left-[6%] top-0 h-full w-px bg-border/70" />
        <span className="absolute left-[34%] top-0 hidden h-full w-px bg-border/50 sm:block" />
        <span className="absolute right-[9%] top-0 hidden h-full w-px bg-border/60 lg:block" />

        <span className="absolute left-0 top-[18%] h-px w-full bg-border/60" />
        <span className="absolute left-0 bottom-[14%] hidden h-px w-full bg-border/50 sm:block" />

        <span className="absolute left-[6%] top-[18%] h-[5px] w-[5px] -translate-x-1/2 -translate-y-1/2 bg-primary/50" />
        <span className="absolute right-[9%] bottom-[14%] hidden h-[5px] w-[5px] translate-x-1/2 translate-y-1/2 bg-primary/35 lg:block" />

        <span className="absolute left-[6%] top-[30%] hidden h-10 w-px bg-primary/25 lg:block" />
        <span className="absolute left-[6%] top-[30%] hidden h-px w-6 bg-primary/25 lg:block" />
      </motion.div>

      {/* Layer 02 — one slow orbital arc with a travelling emerald node */}
      <motion.div
        className="absolute right-[-8%] top-[4%] hidden h-[62vw] w-[62vw] max-w-[720px] lg:block"
        style={{ x: orbitX, y: orbitY }}
      >
        <motion.span
          className="absolute inset-0 rounded-full border border-border/70 border-b-transparent border-l-transparent"
          animate={reduceMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
        />
        <span className="absolute right-[9%] top-[10%] h-2 w-2 rounded-full bg-primary/45" />
        <span className="absolute bottom-[9%] left-[16%] h-1.5 w-1.5 bg-primary/25" />
      </motion.div>

      {/* Layer 03 — modular masses drifting on individual slow cycles */}
      <motion.div
        className="absolute inset-0"
        style={{ x: modulesX, y: modulesY }}
      >
        <motion.span
          className="absolute left-[9%] top-[26%] h-14 w-14 border border-border/70"
          animate={reduceMotion ? undefined : { y: [0, -12, 0] }}
          transition={{ duration: 17, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.span
          className="absolute right-[14%] top-[58%] hidden h-20 w-10 border border-accent/20 sm:block"
          animate={reduceMotion ? undefined : { y: [0, 9, 0] }}
          transition={{ duration: 21, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.span
          className="absolute bottom-[18%] left-[52%] hidden h-9 w-9 border border-border/60 lg:block"
          animate={reduceMotion ? undefined : { y: [0, -7, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </div>
  );
}
