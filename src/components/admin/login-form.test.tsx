import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: vi.fn() }),
}));

vi.mock("@/lib/api/auth", () => ({
  login: vi.fn(),
}));

vi.mock("@/components/shared/toast", () => ({
  notify: { success: vi.fn(), error: vi.fn() },
}));

import { login } from "@/lib/api/auth";
import { LoginForm } from "./login-form";

describe("LoginForm", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    window.sessionStorage.clear();
  });

  it("submits valid owner credentials", async () => {
    vi.mocked(login).mockResolvedValue({
      authenticated: true,
      expiresAt: Math.floor(Date.now() / 1000) + 3600,
    });

    render(<LoginForm />);

    fireEvent.change(screen.getByLabelText(/email address/i), {
      target: { value: "owner@example.com" },
    });
    fireEvent.change(screen.getByLabelText(/^password/i), {
      target: { value: "a-password" },
    });
    fireEvent.click(screen.getByRole("button", { name: /sign in/i }));

    await waitFor(() => {
      expect(login).toHaveBeenCalledWith("owner@example.com", "a-password");
    });
    // The JWT is held only in an HttpOnly cookie set by the BFF.
    expect(window.sessionStorage.getItem("jubail_admin_token")).toBeNull();
    expect(window.localStorage.getItem("jubail_admin_token")).toBeNull();
  });

  it("does not call the API for an invalid email", async () => {
    render(<LoginForm />);

    fireEvent.change(screen.getByLabelText(/email address/i), {
      target: { value: "not-an-email" },
    });
    fireEvent.change(screen.getByLabelText(/^password/i), {
      target: { value: "a-password" },
    });
    fireEvent.click(screen.getByRole("button", { name: /sign in/i }));

    await waitFor(() => {
      expect(screen.getByText(/valid email/i)).toBeTruthy();
    });
    expect(login).not.toHaveBeenCalled();
  });
});
