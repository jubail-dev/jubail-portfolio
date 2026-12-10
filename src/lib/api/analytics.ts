import type { AdminAnalytics } from "@/lib/types";
import { apiRequest } from "./client";

/**
 * Analytics are best-effort. Owner exclusion is decided by the backend after
 * the BFF attaches the verified session token — no client flag is sent.
 */
export function trackVisit(): Promise<unknown> {
  return apiRequest("/api/analytics/visit", { method: "POST" });
}

export function trackProjectView(projectId: string): Promise<unknown> {
  return apiRequest("/api/analytics/project-view", {
    method: "POST",
    body: { projectId },
  });
}

export function trackResumeDownload(): Promise<unknown> {
  return apiRequest("/api/analytics/resume-download", { method: "POST" });
}

export function getAdminAnalytics(token: string): Promise<AdminAnalytics> {
  return apiRequest<AdminAnalytics>("/api/admin/analytics", { token });
}
