
"use client";

import { AlertCircle, Inbox, LoaderCircle } from "lucide-react";
import { Button } from "./button";

export function LoadingState({ label = "Loading..." }: { label?: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-52 flex-col items-center justify-center gap-4 text-foreground-muted"
    >
      <LoaderCircle size={28} className="animate-spin text-primary" />
      <p className="text-sm">{label}</p>
    </div>
  );
}

export function EmptyState({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="flex min-h-52 flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-border px-6 text-center">
      <Inbox size={32} className="text-primary" />

      <p className="text-base font-semibold text-foreground">{title}</p>

      {description ? (
        <p className="max-w-md text-sm text-foreground-muted">{description}</p>
      ) : null}
    </div>
  );
}

export function ErrorState({
  message,
  onRetry,
}: {
  message: string;
  onRetry?: () => void;
}) {
  return (
    <div
      role="alert"
      className="flex min-h-52 flex-col items-center justify-center gap-4 rounded-xl border border-destructive/25 bg-destructive-soft px-6 text-center"
    >
      <AlertCircle size={32} className="text-destructive" />

      <p className="max-w-md text-sm text-destructive">{message}</p>

      {onRetry ? (
        <Button variant="secondary" size="sm" onClick={onRetry}>
          Try Again
        </Button>
      ) : null}
    </div>
  );
}
