import { describe, expect, it } from "vitest";

import {
  PRELOADER_SIGNALS,
  SIGNAL_WEIGHTS,
  progressFor,
} from "./preloader-progress";

describe("preloader progress", () => {
  it("starts at zero and reaches exactly 100 when every signal completes", () => {
    expect(progressFor(new Set())).toBe(0);

    const all = new Set(PRELOADER_SIGNALS);
    expect(progressFor(all)).toBe(100);
  });

  it("weights add up to 100 so progress never stalls at 99", () => {
    const total = Object.values(SIGNAL_WEIGHTS).reduce(
      (sum, weight) => sum + weight,
      0,
    );

    expect(total).toBe(100);
  });

  it("only counts completed readiness signals", () => {
    expect(progressFor(new Set(["hydration"]))).toBe(SIGNAL_WEIGHTS.hydration);

    expect(
      progressFor(new Set(["hydration", "fonts", "document"])),
    ).toBe(
      SIGNAL_WEIGHTS.hydration +
        SIGNAL_WEIGHTS.fonts +
        SIGNAL_WEIGHTS.document,
    );
  });
});
