
"use client";

import { useEffect, type ReactNode } from "react";
import {
  trackProjectView,
  trackResumeDownload,
  trackVisit,
} from "@/lib/api/analytics";

const inFlight = new Set<string>();
const pending = new Map<string, () => Promise<unknown>>();
let retryListenerInstalled = false;

function hasMarker(key: string): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  try {
    return window.sessionStorage.getItem(key) !== null;
  } catch {
    return false;
  }
}

function setMarker(key: string): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.sessionStorage.setItem(key, "1");
  } catch {
    // Storage can be unavailable; deduplication is best-effort in that case.
  }
}

function installRetryListener(): void {
  if (retryListenerInstalled || typeof window === "undefined") {
    return;
  }

  retryListenerInstalled = true;

  const retry = () => {
    if (document.hidden) {
      return;
    }

    for (const [key, task] of Array.from(pending.entries())) {
      void trackOnce(key, task);
    }
  };

  window.addEventListener("focus", retry);
  document.addEventListener("visibilitychange", retry);
}

/**
 * Sends a tracking event at most once per tab per target. The marker is only
 * written after a successful request, so a failed request can be retried on
 * the next mount or when the tab regains focus.
 */
async function trackOnce(
  key: string,
  task: () => Promise<unknown>,
): Promise<void> {
  if (typeof window === "undefined" || hasMarker(key) || inFlight.has(key)) {
    return;
  }

  inFlight.add(key);

  try {
    await task();
    setMarker(key);
    pending.delete(key);
  } catch {
    pending.set(key, task);
    installRetryListener();
  } finally {
    inFlight.delete(key);
  }
}

export function VisitTracker() {
  useEffect(() => {
    void trackOnce("jubail_visit_tracked", trackVisit);
  }, []);

  return null;
}

export function ProjectViewTracker({
  projectId,
}: {
  projectId: string;
}) {
  useEffect(() => {
    void trackOnce(`jubail_project_view_${projectId}`, () =>
      trackProjectView(projectId),
    );
  }, [projectId]);

  return null;
}

export function ResumeLink({
  href,
  children,
  className,
  download = false,
  cursorLabel,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  download?: boolean;
  cursorLabel?: string;
}) {
  const downloadHref = download
    ? href.replace(
  "/raw/upload/",
  "/raw/upload/fl_attachment:Jubail-Resume/",
)
    : href;

  function handleClick() {
    if (!download) {
      return;
    }

    void trackOnce("jubail_resume_tracked", trackResumeDownload);
  }

  return (
    <a
      href={downloadHref}
      onClick={handleClick}
      target={download ? undefined : "_blank"}
      rel="noopener noreferrer"
      data-cursor-label={cursorLabel}
      className={className}
    >
      {children}
    </a>
  );
}
