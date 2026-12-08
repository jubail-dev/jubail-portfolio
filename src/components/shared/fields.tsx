import type { ComponentProps } from "react";

const controlBase =
  "w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-foreground caret-primary placeholder:text-foreground-muted transition-colors focus:border-primary focus:ring-2 focus:ring-focus-ring aria-[invalid=true]:border-destructive";

type TextInputProps = ComponentProps<"input"> & {
  invalid?: boolean;
};

export function TextInput({
  invalid = false,
  className = "",
  ...props
}: TextInputProps) {
  return (
    <input
      aria-invalid={invalid || undefined}
      className={`${controlBase} ${className}`}
      {...props}
    />
  );
}

type TextareaInputProps = ComponentProps<"textarea"> & {
  invalid?: boolean;
};

export function TextareaInput({
  invalid = false,
  className = "",
  rows = 5,
  ...props
}: TextareaInputProps) {
  return (
    <textarea
      rows={rows}
      aria-invalid={invalid || undefined}
      className={`${controlBase} resize-y ${className}`}
      {...props}
    />
  );
}

type SelectInputProps = ComponentProps<"select"> & {
  invalid?: boolean;
};

export function SelectInput({
  invalid = false,
  className = "",
  children,
  ...props
}: SelectInputProps) {
  return (
    <select
      aria-invalid={invalid || undefined}
      className={`${controlBase} ${className}`}
      {...props}
    >
      {children}
    </select>
  );
}