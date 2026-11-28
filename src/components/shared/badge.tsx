import type { ReactNode } from "react";

type BadgeTone = "neutral" | "success" | "warning" | "danger" | "accent";

const tones: Record<BadgeTone, string> = {
  neutral: "border-line bg-surface text-muted",
  success: "border-green-500/30 bg-green-500/10 text-green-700",
  warning: "border-amber-500/30 bg-amber-500/10 text-amber-700",
  danger: "border-red-500/30 bg-red-500/10 text-red-700",
  accent: "border-accent/30 bg-accent/10 text-accent-bright",
};

export function Badge({
  tone = "neutral",
  children,
}: {
  tone?: BadgeTone;
  children: ReactNode;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${tones[tone]}`}
    >
      {children}
    </span>
  );
}
