"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";

import { EASE_EXPO, EASE_SOFT, springSnappy } from "@/components/motion/variants";
import {
  CRITICAL_IMAGE_SELECTOR,
  PRELOADER_HARD_TIMEOUT_MS,
  PRELOADER_IMAGE_TIMEOUT_MS,
  PRELOADER_MIN_MS,
  PRELOADER_NO_IMAGE_GRACE_MS,
  PRELOADER_REDUCED_MIN_MS,
  PRELOADER_SIGNALS,
  progressFor,
  type PreloaderSignal,
} from "@/lib/preloader-progress";

const MONOGRAM_PATH =
  "M20 28 H168 M96 28 V198 C96 248 128 274 166 274 C206 274 230 244 230 202";

/** Guards against duplicate drivers under React Strict Mode's remount pass. */
let activeRun = 0;

/** Per-character mask reveal used by the editorial headline. */
function MaskedLine({
  text,
  className,
  delay = 0,
  step = 0.045,
  reduced = false,
}: {
  text: string;
  className?: string;
  delay?: number;
  step?: number;
  reduced?: boolean;
}) {
  return (
    <span className={`block overflow-hidden pb-[0.06em] ${className ?? ""}`}>
      <span className="block">
        {Array.from(text).map((char, index) => (
          <motion.span
            key={`${char}-${index}`}
            className="inline-block"
            initial={{ y: "115%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={
              reduced
                ? { duration: 0.2 }
                : {
                    duration: 1,
                    ease: EASE_EXPO,
                    delay: delay + index * step,
                  }
            }
          >
            {char === " " ? "\u00a0" : char}
          </motion.span>
        ))}
      </span>
    </span>
  );
}

/** The signature monogram: a ghosted J assembled by a progress-driven emerald stroke. */
function Monogram({
  progressValue,
  className,
  ghostDelay = 0.45,
}: {
  progressValue: MotionValue<number>;
  className?: string;
  ghostDelay?: number;
}) {
  return (
    <svg viewBox="0 0 250 300" fill="none" className={className} aria-hidden="true">
      <motion.path
        d={MONOGRAM_PATH}
        stroke="var(--pl-bright)"
        strokeOpacity={0.14}
        strokeWidth={1.5}
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.25, ease: EASE_EXPO, delay: ghostDelay }}
      />
      <motion.path
        d={MONOGRAM_PATH}
        stroke="var(--pl-bright)"
        strokeWidth={2.5}
        strokeLinecap="round"
        style={{ pathLength: progressValue }}
      />
      <path
        d="M20 20 V44 M8 28 H32 M230 190 V214 M218 202 H242"
        stroke="var(--pl-bright)"
        strokeOpacity={0.4}
        strokeWidth={1.25}
      />
    </svg>
  );
}

/**
 * Cinematic first-entry experience. Rendered as a sibling of PageTransition so
 * it runs once per document load and never replays on client-side navigation.
 */
export function Preloader() {
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);
  const [ready, setReady] = useState(false);
  const [display, setDisplay] = useState(0);

  const progress = useMotionValue(0);
  const smooth = useSpring(progress, {
    stiffness: 130,
    damping: 24,
    mass: 0.8,
  });
  const fill = useTransform(smooth, (value) => value / 100);

  useMotionValueEvent(smooth, "change", (value) => {
    const next = Math.max(0, Math.min(100, Math.round(value)));
    setDisplay((current) => (current === next ? current : next));
  });

  useEffect(() => {
    const run = ++activeRun;
    let active = true;
    const startedAt = performance.now();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const minimum = reduce ? PRELOADER_REDUCED_MIN_MS : PRELOADER_MIN_MS;

    const completed = new Set<PreloaderSignal>();
    const timers = new Set<ReturnType<typeof setTimeout>>();
    let loadHandler: (() => void) | undefined;
    let observer: MutationObserver | undefined;
    let frame = 0;
    let revealAt = 0;
    let finished = false;

    // Lock scroll while the reserved gutter keeps the page width identical.
    const root = document.documentElement;
    const gutter = Math.max(0, window.innerWidth - root.clientWidth);
    root.style.setProperty("--preloader-gutter", `${gutter}px`);
    root.classList.add("preloader-active");

    const unlock = () => {
      root.classList.remove("preloader-active");
      root.style.removeProperty("--preloader-gutter");
    };

    const reveal = () => {
      cancelAnimationFrame(frame);
      unlock();
      setExiting(true);
      schedule(() => {
        if (active && activeRun === run) setVisible(false);
      }, reduce ? 60 : 200);
    };

    // Let the spring actually arrive at 100 before the curtain starts moving.
    const awaitBar = () => {
      if (!active || activeRun !== run || !finished) return;
      if (smooth.get() >= 99.5 || performance.now() - revealAt > 900) {
        if (smooth.get() < 99.5) setDisplay(100);
        reveal();
        return;
      }
      frame = requestAnimationFrame(awaitBar);
    };

    const schedule = (callback: () => void, delay: number) => {
      const id = setTimeout(() => {
        timers.delete(id);
        if (active && activeRun === run) callback();
      }, delay);
      timers.add(id);
    };

    const complete = () => {
      if (finished || completed.size < PRELOADER_SIGNALS.length) return;

      const remaining = minimum - (performance.now() - startedAt);
      if (remaining > 0) {
        schedule(complete, remaining);
        return;
      }

      finished = true;
      setReady(true);
      progress.set(100);
      // Reduced motion skips the spring catch-up and reveals immediately.
      if (reduce) smooth.jump(100);
      revealAt = performance.now();
      awaitBar();
    };

    const mark = (signal: PreloaderSignal) => {
      if (!active || finished || completed.has(signal)) return;
      completed.add(signal);
      progress.set(progressFor(completed));
      complete();
    };

    // 1. Hydration — the preloader itself is interactive.
    mark("hydration");

    // 2. Web fonts actually used by the initial viewport.
    if (document.fonts?.ready) {
      void document.fonts.ready.then(
        () => mark("fonts"),
        () => mark("fonts"),
      );
    } else {
      mark("fonts");
    }

    // 3. Document readiness. `load` may have fired before hydration.
    if (document.readyState === "complete") {
      mark("document");
    } else {
      loadHandler = () => mark("document");
      window.addEventListener("load", loadHandler, { once: true });
    }

    // 4. Critical above-the-fold image: wait for decode, but never hang on it.
    const watchImage = () => {
      const image = document.querySelector<HTMLImageElement>(
        CRITICAL_IMAGE_SELECTOR,
      );
      if (!image) return false;

      let settled = false;
      const resolve = () => {
        if (settled) return;
        settled = true;
        mark("criticalImage");
      };

      schedule(resolve, PRELOADER_IMAGE_TIMEOUT_MS);

      if (image.complete) {
        if (image.naturalWidth > 0 && typeof image.decode === "function") {
          void image.decode().then(resolve, resolve);
        } else {
          resolve();
        }
      } else {
        image.addEventListener("load", resolve, { once: true });
        image.addEventListener("error", resolve, { once: true });
      }

      return true;
    };

    if (!watchImage()) {
      // Streamed content may still be on its way (Suspense). Watch for it, but
      // treat routes without a critical image as ready after a short grace.
      observer = new MutationObserver(() => {
        if (watchImage()) observer?.disconnect();
      });
      observer.observe(document.body, { childList: true, subtree: true });

      schedule(() => {
        if (completed.has("criticalImage")) return;
        if (!document.querySelector(CRITICAL_IMAGE_SELECTOR)) {
          mark("criticalImage");
        }
      }, PRELOADER_NO_IMAGE_GRACE_MS);
    }

    // Absolute ceiling: a stalled resource must never trap the experience.
    schedule(() => {
      for (const signal of PRELOADER_SIGNALS) completed.add(signal);
      progress.set(100);
      complete();
    }, PRELOADER_HARD_TIMEOUT_MS);

    return () => {
      active = false;
      if (activeRun === run) activeRun = 0;
      cancelAnimationFrame(frame);
      unlock();
      timers.forEach(clearTimeout);
      if (loadHandler) window.removeEventListener("load", loadHandler);
      observer?.disconnect();
    };
  }, [progress, smooth]);

  const announced = ready
    ? 100
    : Math.min(100, Math.floor(display / 25) * 25);

  const phase = ready
    ? "EXPERIENCE READY"
    : display >= 75
      ? "DECODING VISUALS"
      : display >= 45
        ? "RESOLVING TYPEFACES"
        : display >= 18
          ? "LOADING INTERFACE"
          : "INITIALIZING";

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {visible ? (
          <motion.div
            key="jubail-preloader"
            className="preloader-root fixed inset-0 z-[300] flex touch-none flex-col overflow-hidden bg-[var(--pl-bg)] text-[var(--pl-text)]"
            initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={
              reduceMotion
                ? { opacity: 0 }
                : { clipPath: "inset(0% 0% 100% 0%)" }
            }
            transition={
              reduceMotion
                ? { duration: 0.18, ease: "linear" }
                : { duration: 0.95, ease: EASE_EXPO }
            }
          >
            <p
              className="sr-only"
              role="status"
              aria-live="polite"
              aria-atomic="true"
            >
              {ready
                ? "Portfolio ready"
                : `Loading portfolio, ${announced} percent`}
            </p>

            {/* Restrained atmospheric wash — the only gradient in the frame. */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(145deg, var(--pl-surface) 0%, var(--pl-bg) 62%)",
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={
                reduceMotion
                  ? { opacity: 0 }
                  : {
                      clipPath: "inset(0% 0% 100% 0%)",
                      transition: { duration: 0.7, ease: EASE_EXPO },
                    }
              }
              transition={{ duration: 0.8, ease: EASE_SOFT }}
            />

            <motion.div
              className="relative z-10 flex h-full flex-col"
              aria-hidden="true"
              animate={{ opacity: exiting ? 0 : 1, y: exiting ? -18 : 0 }}
              transition={{ duration: 0.35, ease: EASE_SOFT }}
            >
              {/* A — identity bar */}
              <motion.header
                className="flex items-start justify-between gap-4 border-b border-[var(--pl-line)] px-6 py-5 sm:px-10 sm:py-6 lg:px-16"
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.75,
                  ease: EASE_SOFT,
                  delay: reduceMotion ? 0 : 0.08,
                }}
              >
                <div className="flex items-start gap-3">
                  <motion.span
                    className="mt-[5px] block h-2 w-2 shrink-0 bg-[var(--pl-bright)]"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ ...springSnappy, delay: reduceMotion ? 0 : 0.16 }}
                  />
                  <div>
                    <p className="font-mono text-[11px] font-semibold tracking-[0.34em] sm:text-xs">
                      JUBAIL.DEV
                    </p>
                    <p className="mt-1.5 font-mono text-[9px] tracking-[0.22em] text-[var(--pl-secondary)] sm:text-[10px]">
                      FULL-STACK DEVELOPER
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="font-mono text-[9px] tracking-[0.2em] text-[var(--pl-muted)] sm:text-[10px]">
                    SESSION / 001
                  </p>
                  <div className="mt-2 flex items-center justify-end gap-2">
                    <motion.span
                      className="block h-1.5 w-1.5 rounded-full bg-[var(--pl-bright)]"
                      animate={{ opacity: ready ? 1 : 0.4 }}
                      transition={{ duration: 0.4 }}
                    />
                    <p className="font-mono text-[9px] tracking-[0.14em] text-[var(--pl-secondary)] sm:text-[10px]">
                      {ready ? "READY" : phase}
                    </p>
                  </div>
                </div>
              </motion.header>

              {/* B — asymmetric editorial statement + signature monogram */}
              <div className="relative flex flex-1 flex-col justify-center px-6 py-10 sm:px-10 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(260px,0.42fr)] lg:items-center lg:gap-14 lg:px-16 lg:py-12">
                {/* Mobile: the monogram is a quiet watermark behind the type. */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-6 top-[6%] h-[300px] w-[240px] opacity-[0.09] lg:hidden"
                >
                  <Monogram
                    progressValue={fill}
                    className="h-full w-full"
                    ghostDelay={reduceMotion ? 0 : 0.55}
                  />
                </div>

                <div className="relative z-10">
                  <motion.div
                    className="mb-6 flex items-center gap-3"
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.7,
                      ease: EASE_SOFT,
                      delay: reduceMotion ? 0 : 0.2,
                    }}
                  >
                    <span className="h-px w-8 bg-[var(--pl-bright)]" />
                    <span className="font-mono text-[9px] tracking-[0.28em] text-[var(--pl-secondary)] sm:text-[10px]">
                      01 / STATEMENT
                    </span>
                  </motion.div>

                  <h2 className="font-sans leading-[0.98] tracking-[-0.065em] text-[clamp(2.6rem,10.5vw,3.4rem)] sm:text-[clamp(3rem,7.2vw,4.6rem)] lg:text-[clamp(3.2rem,6.4vw,6rem)]">
                    <MaskedLine
                      text="BUILDING"
                      className="font-semibold text-[var(--pl-text)]"
                      delay={0.18}
                      reduced={Boolean(reduceMotion)}
                    />
                    <MaskedLine
                      text="DIGITAL"
                      className="font-light text-[var(--pl-secondary)] sm:pl-8 lg:pl-12"
                      delay={0.3}
                      step={0.045}
                      reduced={Boolean(reduceMotion)}
                    />
                    <span className="flex items-baseline">
                      <MaskedLine
                        text="EXPERIENCES"
                        className="font-semibold text-[var(--pl-text)]"
                        delay={0.42}
                        step={0.032}
                        reduced={Boolean(reduceMotion)}
                      />
                      <motion.span
                        className="text-[var(--pl-bright)]"
                        initial={{ opacity: 0, scale: 0.2 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ ...springSnappy, delay: reduceMotion ? 0 : 0.9 }}
                      >
                        .
                      </motion.span>
                    </span>
                  </h2>

                  <motion.div
                    className="relative mt-8 h-px w-[min(30rem,88%)] origin-left bg-[var(--pl-bright)] sm:mt-10"
                    initial={{ scaleX: 0, opacity: 0 }}
                    animate={{ scaleX: 1, opacity: 1 }}
                    transition={
                      reduceMotion
                        ? { duration: 0.2 }
                        : { duration: 1.05, ease: EASE_EXPO, delay: 0.75 }
                    }
                  >
                    <span className="absolute -top-[2px] right-0 h-[5px] w-[5px] bg-[var(--pl-bright)]" />
                  </motion.div>

                  <motion.p
                    className="mt-7 font-mono text-[9px] tracking-[0.2em] text-[var(--pl-muted)] sm:text-[10px] lg:hidden"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: reduceMotion ? 0 : 0.7 }}
                  >
                    DESIGNED WITH PURPOSE
                  </motion.p>
                </div>

                {/* Desktop: the monogram owns the right side of the frame. */}
                <div className="relative hidden flex-col items-end lg:flex">
                  <div className="relative h-[min(30vw,300px)] w-[min(24vw,240px)]">
                    <Monogram
                      progressValue={fill}
                      className="h-full w-full"
                      ghostDelay={reduceMotion ? 0 : 0.5}
                    />
                    <span className="absolute -left-4 top-0 font-mono text-[9px] tracking-[0.18em] text-[var(--pl-muted)]">
                      00
                    </span>
                    <span className="absolute -right-1 bottom-0 font-mono text-[9px] tracking-[0.18em] text-[var(--pl-muted)]">
                      100
                    </span>
                  </div>

                  <div className="mt-8 w-full border-t border-[var(--pl-line)] pt-5 text-right">
                    <p className="font-mono text-[9px] tracking-[0.24em] text-[var(--pl-secondary)] sm:text-[10px]">
                      INITIALIZING EXPERIENCE
                    </p>
                    <p className="mt-2 font-mono text-[clamp(2.75rem,4.6vw,4.5rem)] leading-none font-medium tracking-[-0.07em] tabular-nums">
                      {String(display).padStart(2, "0")}
                      <span className="ml-1 text-lg text-[var(--pl-bright)]">
                        %
                      </span>
                    </p>
                  </div>
                </div>

                {/* Mobile: progress stays legible without the desktop column. */}
                <div className="mt-8 flex items-end justify-between gap-4 lg:hidden">
                  <div>
                    <p className="font-mono text-[9px] tracking-[0.2em] text-[var(--pl-secondary)]">
                      INITIALIZING EXPERIENCE
                    </p>
                    <p className="mt-1.5 font-mono text-[9px] tracking-[0.16em] text-[var(--pl-muted)]">
                      {phase}
                    </p>
                  </div>
                  <p className="shrink-0 font-mono text-[clamp(2.5rem,10vw,3.5rem)] leading-none font-medium tracking-[-0.07em] tabular-nums">
                    {String(display).padStart(2, "0")}
                    <span className="ml-1 text-base text-[var(--pl-bright)]">
                      %
                    </span>
                  </p>
                </div>
              </div>

              {/* E — restrained editorial footer with the precise progress rule */}
              <motion.footer
                className="relative z-10 border-t border-[var(--pl-line)] px-6 py-5 sm:px-10 lg:px-16"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.7,
                  ease: EASE_SOFT,
                  delay: reduceMotion ? 0 : 0.35,
                }}
              >
                <div className="flex items-center gap-4 sm:gap-8">
                  <p className="shrink-0 font-mono text-[8px] tracking-[0.14em] text-[var(--pl-muted)] sm:text-[10px] sm:tracking-[0.22em]">
                    CRAFTING DIGITAL EXPERIENCES
                  </p>

                  <div className="relative h-px flex-1 bg-[var(--pl-line)]">
                    <motion.div
                      className="h-full origin-left bg-[var(--pl-bright)]"
                      style={{ scaleX: fill }}
                    />
                    {[25, 50, 75].map((position) => (
                      <span
                        key={position}
                        className="absolute -top-[3px] h-2 w-px bg-[var(--pl-elevated)]"
                        style={{ left: `${position}%` }}
                      />
                    ))}
                  </div>

                  <p className="hidden shrink-0 font-mono text-[10px] tracking-[0.22em] text-[var(--pl-muted)] sm:block">
                    ENGINEERED FOR THE WEB
                  </p>
                </div>
              </motion.footer>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </MotionConfig>
  );
}
