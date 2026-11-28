
"use client";

import { AlertCircle, Inbox, LoaderCircle } from "lucide-react";
import { Button } from "./button";

export function LoadingState({ label = "Loading..." }: { label?: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-52 flex-col items-center justify-center gap-4 text-muted"
    >
      <LoaderCircle size={28} className="animate-spin text-accent" />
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
    <div className="flex min-h-52 flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-line px-6 text-center">
      <Inbox size={32} className="text-accent" />

      <p className="text-base font-semibold text-charcoal">{title}</p>

      {description ? (
        <p className="max-w-md text-sm text-muted">{description}</p>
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
      className="flex min-h-52 flex-col items-center justify-center gap-4 rounded-xl border border-red-200 bg-red-50 px-6 text-center"
    >
      <AlertCircle size={32} className="text-red-600" />

      <p className="max-w-md text-sm text-red-800">{message}</p>

      {onRetry ? (
        <Button variant="secondary" size="sm" onClick={onRetry}>
          Try Again
        </Button>
      ) : null}
    </div>
  );
}
