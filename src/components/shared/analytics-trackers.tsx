
"use client";

import { useEffect, type ReactNode } from "react";
import {
  trackProjectView,
  trackResumeDownload,
  trackVisit,
} from "@/lib/api/analytics";

function markOnce(key: string): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  if (window.sessionStorage.getItem(key)) {
    return false;
  }

  window.sessionStorage.setItem(key, "1");

  return true;
}

export function VisitTracker() {
  useEffect(() => {
    if (!markOnce("jubail_visit_tracked")) {
      return;
    }

    void trackVisit().catch(() => undefined);
  }, []);

  return null;
}

export function ProjectViewTracker({
  projectId,
}: {
  projectId: string;
}) {
  useEffect(() => {
    if (!markOnce(`jubail_project_view_${projectId}`)) {
      return;
    }

    void trackProjectView(projectId).catch(() => undefined);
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
    if (!download || !markOnce("jubail_resume_tracked")) {
      return;
    }

    void trackResumeDownload().catch(() => undefined);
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

