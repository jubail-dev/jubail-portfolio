
import type { AdminAnalytics } from "@/lib/types";
import { getValidToken } from "@/lib/auth";
import { apiRequest } from "./client";

/** Analytics are best-effort: callers should swallow failures. */
export function trackVisit(): Promise<unknown> {
  return apiRequest("/api/analytics/visit", {
    method: "POST",
    token: getValidToken(),
  });
}

export function trackProjectView(projectId: string): Promise<unknown> {
  return apiRequest("/api/analytics/project-view", {
    method: "POST",
    body: { projectId },
    token: getValidToken(),
  });
}

export function trackResumeDownload(): Promise<unknown> {
  return apiRequest("/api/analytics/resume-download", {
    method: "POST",
    token: getValidToken(),
  });
}

export function getAdminAnalytics(token: string): Promise<AdminAnalytics> {
  return apiRequest<AdminAnalytics>("/api/admin/analytics", { token });
}
