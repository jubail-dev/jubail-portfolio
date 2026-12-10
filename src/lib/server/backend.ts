export const BACKEND_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

export const SESSION_COOKIE_NAME = "jubail_admin_session";
export const CSRF_COOKIE_NAME = "jubail_admin_csrf";

export const isProduction = process.env.NODE_ENV === "production";

/** Host-only cookie options: no Domain attribute, so any Vercel host works. */
export function cookieOptions(maxAge: number, httpOnly: boolean) {
  return {
    httpOnly,
    secure: isProduction,
    sameSite: "lax" as const,
    path: "/",
    maxAge,
    priority: "high" as const,
  };
}
