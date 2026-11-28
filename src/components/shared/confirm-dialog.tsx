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
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4"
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
        className="w-full max-w-md rounded-2xl border border-line bg-surface p-7 shadow-2xl"
      >
        <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full border border-red-500/30 bg-red-500/10 text-red-700">
          <AlertTriangle size={20} />
        </div>

        <h2 id="confirm-dialog-title" className="text-xl font-semibold text-charcoal">
          {title}
        </h2>

        <p id="confirm-dialog-description" className="mt-3 text-sm leading-6 text-muted">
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
