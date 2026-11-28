import type {
  FeaturedProjectInput,
  ProjectInput,
  ProjectRecord,
} from "@/lib/types";
import { apiRequest, publicReadOptions } from "./client";

export function getPublishedProjects(): Promise<ProjectRecord[]> {
  return apiRequest<ProjectRecord[]>("/api/projects", publicReadOptions);
}

export function getPublishedProjectBySlug(slug: string): Promise<ProjectRecord> {
  return apiRequest<ProjectRecord>(
    `/api/projects/${encodeURIComponent(slug)}`,
    publicReadOptions,
  );
}

export function getFeaturedProjects(): Promise<ProjectRecord[]> {
  return apiRequest<ProjectRecord[]>("/api/featured-projects", publicReadOptions);
}

export function getAdminProjects(token: string): Promise<ProjectRecord[]> {
  return apiRequest<ProjectRecord[]>("/api/admin/projects", { token });
}

export function getAdminProjectById(
  id: string,
  token: string,
): Promise<ProjectRecord> {
  return apiRequest<ProjectRecord>(
    `/api/admin/projects/${encodeURIComponent(id)}`,
    { token },
  );
}

export function createProject(
  input: ProjectInput,
  token: string,
): Promise<ProjectRecord> {
  return apiRequest<ProjectRecord>("/api/projects", {
    method: "POST",
    body: input,
    token,
  });
}

export function updateProject(
  id: string,
  input: ProjectInput,
  token: string,
): Promise<ProjectRecord> {
  return apiRequest<ProjectRecord>(
    `/api/admin/projects/${encodeURIComponent(id)}`,
    { method: "PUT", body: input, token },
  );
}

export function deleteProject(id: string, token: string): Promise<null> {
  return apiRequest<null>(
    `/api/admin/projects/${encodeURIComponent(id)}`,
    { method: "DELETE", token },
  );
}

export function updateFeaturedProject(
  id: string,
  input: FeaturedProjectInput,
  token: string,
): Promise<ProjectRecord> {
  return apiRequest<ProjectRecord>(
    `/api/admin/projects/${encodeURIComponent(id)}/featured`,
    { method: "PATCH", body: input, token },
  );
}
