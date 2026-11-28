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
            "!bg-[#fffdf8] !border !border-[#d8d5ca] !text-[#1d2924] !shadow-lg",
          title: "!text-[#1d2924] !font-semibold",
          description: "!text-[#68675f]",
          closeButton:
            "!bg-[#eeece5] !border-[#d8d5ca] !text-[#1d2924]",
        },
      }}
    />
  );
}