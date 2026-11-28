import { apiRequest } from "./client";

interface LoginResponse {
  token: string;
}

/** Authenticates the single owner account against the JWT login endpoint. */
export async function login(email: string, password: string): Promise<string> {
  const result = await apiRequest<LoginResponse>("/api/auth/login", {
    method: "POST",
    body: { email, password },
  });

  return result.token;
}
