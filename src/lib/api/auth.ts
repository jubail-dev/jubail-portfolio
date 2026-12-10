import { markAuthenticated, markAnonymous } from "@/lib/auth";
import { apiRequest } from "./client";

interface LoginResult {
  authenticated: boolean;
  expiresAt: number | null;
  epoch?: string;
}

/** Authenticates against the same-origin BFF, which sets the HttpOnly cookie. */
export async function login(
  email: string,
  password: string,
): Promise<LoginResult> {
  const result = await apiRequest<LoginResult>("/api/auth/login", {
    method: "POST",
    body: { email, password },
  });

  markAuthenticated(result.expiresAt);

  return result;
}

/** Revokes the session server-side before clearing the local auth state. */
export async function logout(): Promise<void> {
  try {
    await apiRequest("/api/auth/logout", { method: "POST" });
  } catch {
    // Local state is cleared regardless of a transient backend failure.
  }

  markAnonymous();
}
