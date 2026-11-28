import type { ExperienceInput, ExperienceRecord } from "@/lib/types";
import { apiRequest, publicReadOptions } from "./client";

export function getPublicExperience(): Promise<ExperienceRecord[]> {
  return apiRequest<ExperienceRecord[]>("/api/experience", publicReadOptions);
}

export function getAdminExperience(token: string): Promise<ExperienceRecord[]> {
  return apiRequest<ExperienceRecord[]>("/api/admin/experience", { token });
}

export function createExperience(
  input: ExperienceInput,
  token: string,
): Promise<ExperienceRecord> {
  return apiRequest<ExperienceRecord>("/api/admin/experience", {
    method: "POST",
    body: input,
    token,
  });
}

export function updateExperience(
  id: string,
  input: ExperienceInput,
  token: string,
): Promise<ExperienceRecord> {
  return apiRequest<ExperienceRecord>(
    `/api/admin/experience/${encodeURIComponent(id)}`,
    { method: "PUT", body: input, token },
  );
}

export function deleteExperience(id: string, token: string): Promise<null> {
  return apiRequest<null>(`/api/admin/experience/${encodeURIComponent(id)}`, {
    method: "DELETE",
    token,
  });
}
