import type { SkillInput, SkillRecord } from "@/lib/types";
import { apiRequest, publicReadOptions } from "./client";

export function getPublicSkills(): Promise<SkillRecord[]> {
  return apiRequest<SkillRecord[]>("/api/skills", publicReadOptions);
}

export function getAdminSkills(token: string): Promise<SkillRecord[]> {
  return apiRequest<SkillRecord[]>("/api/admin/skills", { token });
}

export function createSkill(
  input: SkillInput,
  token: string,
): Promise<SkillRecord> {
  return apiRequest<SkillRecord>("/api/admin/skills", {
    method: "POST",
    body: input,
    token,
  });
}

export function updateSkill(
  id: string,
  input: SkillInput,
  token: string,
): Promise<SkillRecord> {
  return apiRequest<SkillRecord>(
    `/api/admin/skills/${encodeURIComponent(id)}`,
    { method: "PUT", body: input, token },
  );
}

export function deleteSkill(id: string, token: string): Promise<null> {
  return apiRequest<null>(`/api/admin/skills/${encodeURIComponent(id)}`, {
    method: "DELETE",
    token,
  });
}
