import type { AchievementInput, AchievementRecord } from "@/lib/types";
import { apiRequest, publicReadOptions } from "./client";

export function getPublicAchievements(): Promise<AchievementRecord[]> {
  return apiRequest<AchievementRecord[]>("/api/achievements", publicReadOptions);
}

export function getAdminAchievements(token: string): Promise<AchievementRecord[]> {
  return apiRequest<AchievementRecord[]>("/api/admin/achievements", { token });
}

export function createAchievement(
  input: AchievementInput,
  token: string,
): Promise<AchievementRecord> {
  return apiRequest<AchievementRecord>("/api/admin/achievements", {
    method: "POST",
    body: input,
    token,
  });
}

export function updateAchievement(
  id: string,
  input: AchievementInput,
  token: string,
): Promise<AchievementRecord> {
  return apiRequest<AchievementRecord>(
    `/api/admin/achievements/${encodeURIComponent(id)}`,
    { method: "PUT", body: input, token },
  );
}

export function deleteAchievement(id: string, token: string): Promise<null> {
  return apiRequest<null>(`/api/admin/achievements/${encodeURIComponent(id)}`, {
    method: "DELETE",
    token,
  });
}
