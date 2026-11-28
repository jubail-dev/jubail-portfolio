import type { SiteSettingsInput, SiteSettingsRecord } from "@/lib/types";
import { apiRequest } from "./client";

/** Public settings can be null before the owner saves anything. */
export function getPublicSettings(): Promise<SiteSettingsRecord | null> {
  return apiRequest<SiteSettingsRecord | null>("/api/settings");
}

export function getAdminSettings(token: string): Promise<SiteSettingsRecord> {
  return apiRequest<SiteSettingsRecord>("/api/admin/settings", { token });
}

export function updateSettings(
  input: SiteSettingsInput,
  token: string,
): Promise<SiteSettingsRecord> {
  return apiRequest<SiteSettingsRecord>("/api/admin/settings", {
    method: "PUT",
    body: input,
    token,
  });
}
