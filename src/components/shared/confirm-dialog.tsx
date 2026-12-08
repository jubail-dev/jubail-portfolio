"use client";

import { AlertTriangle } from "lucide-react";
import { Button } from "./button";
import { useDialogA11y } from "./use-dialog-a11y";

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  busy?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  busy = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const dialogRef = useDialogA11y<HTMLDivElement>(open, onCancel);

  if (!open) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-overlay p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onCancel();
        }
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-dialog-title"
        aria-describedby="confirm-dialog-description"
        tabIndex={-1}
        className="w-full max-w-md rounded-2xl border border-border bg-surface p-7 shadow-2xl"
      >
        <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full border border-destructive/30 bg-destructive-soft text-destructive">
          <AlertTriangle size={20} />
        </div>

        <h2 id="confirm-dialog-title" className="text-xl font-semibold text-foreground">
          {title}
        </h2>

        <p id="confirm-dialog-description" className="mt-3 text-sm leading-6 text-foreground-muted">
          {description}
        </p>

        <div className="mt-8 flex flex-wrap justify-end gap-3">
          <Button variant="secondary" onClick={onCancel} disabled={busy}>
            {cancelLabel}
          </Button>

          <Button variant="danger" onClick={onConfirm} disabled={busy}>
            {busy ? "Working..." : confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}
