/**
 * Readiness model for the entry experience.
 *
 * Progress is derived only from real browser signals. The weights always add
 * up to exactly 100, so a completed lifecycle can never stall at 99%.
 */

export const PRELOADER_SIGNALS = [
  "hydration",
  "fonts",
  "document",
  "criticalImage",
] as const;

export type PreloaderSignal = (typeof PRELOADER_SIGNALS)[number];

export const SIGNAL_WEIGHTS: Record<PreloaderSignal, number> = {
  hydration: 18,
  fonts: 16,
  document: 20,
  criticalImage: 46,
};

export const PRELOADER_MIN_MS = 1100;
export const PRELOADER_REDUCED_MIN_MS = 220;
export const PRELOADER_HARD_TIMEOUT_MS = 6000;
export const PRELOADER_NO_IMAGE_GRACE_MS = 900;
export const PRELOADER_IMAGE_TIMEOUT_MS = 2500;

/** Critical above-the-fold imagery only — never project thumbnails below the fold. */
export const CRITICAL_IMAGE_SELECTOR =
  "[data-preloader-critical], img[fetchpriority='high']";

export function progressFor(
  completed: ReadonlySet<PreloaderSignal>,
): number {
  let total = 0;

  for (const signal of PRELOADER_SIGNALS) {
    if (completed.has(signal)) total += SIGNAL_WEIGHTS[signal];
  }

  return Math.min(100, Math.round(total));
}
