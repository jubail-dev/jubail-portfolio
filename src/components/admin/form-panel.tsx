
"use client";

import type { FormEventHandler, ReactNode } from "react";
import { Button } from "@/components/shared/button";

export function FormPanel({
  title,
  description,
  onSubmit,
  onCancel,
  submitLabel = "Save",
  busy = false,
  wide = false,
  children,
}: {
  title: string;
  description?: string;
  onSubmit: FormEventHandler<HTMLFormElement>;
  onCancel: () => void;
  submitLabel?: string;
  busy?: boolean;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      className={`mb-8 rounded-xl border border-line bg-surface p-6 sm:p-8 ${wide ? "max-w-none" : "max-w-3xl"}`}
    >
      <div className="mb-7">
        <h2 className="text-xl font-semibold text-charcoal">{title}</h2>
        {description ? (
          <p className="mt-2 text-sm text-muted">{description}</p>
        ) : null}
      </div>

      <form noValidate onSubmit={onSubmit} className="flex flex-col gap-6">
        {children}

        <div className="flex flex-wrap gap-3 border-t border-line pt-6">
          <Button type="submit" disabled={busy}>
            {busy ? "Saving..." : submitLabel}
          </Button>

          <Button
            type="button"
            variant="secondary"
            onClick={onCancel}
            disabled={busy}
          >
            Cancel
          </Button>
        </div>
      </form>
    </section>
  );
}
