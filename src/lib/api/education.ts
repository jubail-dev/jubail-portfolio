import type { EducationInput, EducationRecord } from "@/lib/types";
import { apiRequest, publicReadOptions } from "./client";

export function getPublicEducation(): Promise<EducationRecord[]> {
  return apiRequest<EducationRecord[]>("/api/education", publicReadOptions);
}

export function getAdminEducation(token: string): Promise<EducationRecord[]> {
  return apiRequest<EducationRecord[]>("/api/admin/education", { token });
}

export function createEducation(
  input: EducationInput,
  token: string,
): Promise<EducationRecord> {
  return apiRequest<EducationRecord>("/api/admin/education", {
    method: "POST",
    body: input,
    token,
  });
}

export function updateEducation(
  id: string,
  input: EducationInput,
  token: string,
): Promise<EducationRecord> {
  return apiRequest<EducationRecord>(
    `/api/admin/education/${encodeURIComponent(id)}`,
    { method: "PUT", body: input, token },
  );
}

export function deleteEducation(id: string, token: string): Promise<null> {
  return apiRequest<null>(`/api/admin/education/${encodeURIComponent(id)}`, {
    method: "DELETE",
    token,
  });
}
