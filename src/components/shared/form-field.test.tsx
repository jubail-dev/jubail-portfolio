import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { FormField } from "./form-field";
import { TextInput } from "./fields";

describe("FormField", () => {
  it("associates hint and error text with the input", () => {
    render(
      <FormField
        label="Email"
        htmlFor="email"
        hint="We never share it."
        error="Email is required."
      >
        <TextInput id="email" />
      </FormField>,
    );

    const input = screen.getByLabelText(/email/i);
    const describedBy = input.getAttribute("aria-describedby") ?? "";

    expect(describedBy).toBe("email-error");
    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(screen.getByRole("alert").textContent).toBe("Email is required.");
  });

  it("associates hint text when there is no error", () => {
    render(
      <FormField label="Email" htmlFor="email" hint="We never share it.">
        <TextInput id="email" />
      </FormField>,
    );

    expect(screen.getByLabelText(/email/i).getAttribute("aria-describedby")).toBe(
      "email-hint",
    );
  });

  it("reaches inputs nested inside wrapper elements", () => {
    render(
      <FormField label="Name" htmlFor="name" error="Name is required.">
        <div>
          <TextInput id="name" />
        </div>
      </FormField>,
    );

    expect(
      screen.getByLabelText(/name/i).getAttribute("aria-describedby"),
    ).toBe("name-error");
  });
});
