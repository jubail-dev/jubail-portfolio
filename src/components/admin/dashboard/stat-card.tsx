
import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  label: string;
  value: number | string;
  icon: LucideIcon;
  tone?: "accent" | "neutral";
}

export function StatCard({
  label,
  value,
  icon: Icon,
  tone = "neutral",
}: StatCardProps) {
  return (
    <article className="rounded-xl border border-line bg-surface p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.15em] text-muted">
            {label}
          </p>

          <p className="mt-3 text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
            {value}
          </p>
        </div>

        <span
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${
            tone === "accent"
              ? "border-accent/30 bg-accent/10 text-accent-bright"
              : "border-line bg-surface-raised text-muted"
          }`}
        >
          <Icon size={19} />
        </span>
      </div>
    </article>
  );
}
