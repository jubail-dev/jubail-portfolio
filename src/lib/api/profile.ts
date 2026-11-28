import type { ProfileInput, PublicProfile } from "@/lib/types";
import { apiRequest } from "./client";

/** Public profile may legitimately be null before the owner creates one. */
export function getProfile(): Promise<PublicProfile | null> {
  return apiRequest<PublicProfile | null>("/api/profile");
}

export function updateProfile(
  input: ProfileInput,
  token: string,
): Promise<PublicProfile> {
  return apiRequest<PublicProfile>("/api/admin/profile", {
    method: "PUT",
    body: input,
    token,
  });
}
