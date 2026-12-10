import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const { replaceMock } = vi.hoisted(() => ({ replaceMock: vi.fn() }));

let currentPath = "/admin/dashboard";
let snapshot: {
  status: "loading" | "authenticated" | "anonymous";
  expiresAt: number | null;
} = { status: "loading", expiresAt: null };

vi.mock("next/navigation", () => ({
  usePathname: () => currentPath,
  useRouter: () => ({ replace: replaceMock }),
}));

vi.mock("@/lib/auth", () => ({
  subscribeToAuth: (callback: () => void) => {
    void callback;
    return () => undefined;
  },
  getAuthSnapshot: () => snapshot,
  getAuthServerSnapshot: () => ({ status: "loading", expiresAt: null }),
}));

vi.mock("@/components/shared/toast", () => ({
  notify: { error: vi.fn(), success: vi.fn() },
}));

import { AdminGuard } from "./admin-guard";

describe("AdminGuard", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    currentPath = "/admin/dashboard";
    snapshot = { status: "loading", expiresAt: null };
  });

  it("waits for the server-verified session before rendering admin UI", () => {
    render(
      <AdminGuard>
        <div>admin content</div>
      </AdminGuard>,
    );

    expect(screen.getByText(/checking your session/i)).toBeTruthy();
    expect(screen.queryByText("admin content")).toBeNull();
    expect(replaceMock).not.toHaveBeenCalled();
  });

  it("renders protected content for an authenticated session", () => {
    snapshot = { status: "authenticated", expiresAt: 12345 };

    render(
      <AdminGuard>
        <div>admin content</div>
      </AdminGuard>,
    );

    expect(screen.getByText("admin content")).toBeTruthy();
    expect(replaceMock).not.toHaveBeenCalled();
  });

  it("redirects an unauthenticated tab to the login page", async () => {
    snapshot = { status: "anonymous", expiresAt: null };

    render(
      <AdminGuard>
        <div>admin content</div>
      </AdminGuard>,
    );

    await vi.waitFor(() =>
      expect(replaceMock).toHaveBeenCalledWith("/admin/login"),
    );
  });
});
