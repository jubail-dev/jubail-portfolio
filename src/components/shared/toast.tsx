"use client";

import { Toaster, toast } from "sonner";

export const notify = toast;

export function AppToaster() {
  return (
    <Toaster
      theme="light"
      position="top-right"
      richColors
      closeButton
      duration={4000}
      toastOptions={{
        classNames: {
          toast:
            "!bg-surface !border !border-border !text-foreground !shadow-lg",
          title: "!text-foreground !font-semibold",
          description: "!text-foreground-muted",
          closeButton:
            "!bg-surface-elevated !border-border !text-foreground",
        },
      }}
    />
  );
}