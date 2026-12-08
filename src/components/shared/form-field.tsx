
import {
  cloneElement,
  isValidElement,
  type ReactElement,
  type ReactNode,
} from "react";

import { SelectInput, TextareaInput, TextInput } from "./fields";

interface FormFieldProps {
  label: string;
  htmlFor?: string;
  hint?: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
}

type ElementProps = Record<string, unknown>;

const controlTypes = new Set<unknown>([
  "input",
  "textarea",
  "select",
  TextInput,
  TextareaInput,
  SelectInput,
]);

function associateControl(
  node: ReactNode,
  describedBy: string | undefined,
  invalid: boolean,
  htmlFor: string | undefined,
): ReactNode {
  if (!isValidElement(node)) return node;

  const element = node as ReactElement<ElementProps>;
  const props = element.props;

  if (controlTypes.has(element.type)) {
    const existing =
      typeof props["aria-describedby"] === "string"
        ? props["aria-describedby"]
        : "";

    return cloneElement(element, {
      ...props,
      id: props.id ?? htmlFor,
      "aria-describedby":
        [existing, describedBy].filter(Boolean).join(" ") || undefined,
      "aria-invalid": invalid ? true : props["aria-invalid"],
    });
  }

  if (props.children !== undefined) {
    return cloneElement(element, {
      ...props,
      children: associateControl(
        props.children as ReactNode,
        describedBy,
        invalid,
        htmlFor,
      ),
    });
  }

  return element;
}

export function FormField({
  label,
  htmlFor,
  hint,
  error,
  required = false,
  children,
}: FormFieldProps) {
  const hintId = htmlFor ? `${htmlFor}-hint` : undefined;
  const errorId = htmlFor ? `${htmlFor}-error` : undefined;
  const describedBy =
    [hint && !error ? hintId : null, error ? errorId : null]
      .filter(Boolean)
      .join(" ") || undefined;

  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={htmlFor}
        className="text-sm font-medium text-foreground"
      >
        {label}
        {required ? <span className="ml-1 text-primary">*</span> : null}
      </label>

      {associateControl(children, describedBy, Boolean(error), htmlFor)}

      {hint && !error ? (
        <p id={hintId} className="text-xs text-foreground-muted">
          {hint}
        </p>
      ) : null}

      {error ? (
        <p id={errorId} role="alert" className="text-xs text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}
