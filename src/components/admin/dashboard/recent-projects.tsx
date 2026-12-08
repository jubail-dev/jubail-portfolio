
import Link from "next/link";
import { ArrowUpRight, FolderOpen } from "lucide-react";
import { Badge } from "@/components/shared/badge";
import { EmptyState } from "@/components/shared/state-view";
import type { ProjectRecord } from "@/lib/types";

export function RecentProjects({ projects }: { projects: ProjectRecord[] }) {
  if (projects.length === 0) {
    return (
      <EmptyState
        title="No projects yet"
        description="Create your first project to see it here."
      />
    );
  }

  return (
    <div className="flex flex-col divide-y divide-line">
      {projects.slice(0, 5).map((project) => (
        <Link
          key={project._id}
          href={`/admin/projects/${project._id}/edit`}
          className="group flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0"
        >
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-elevated text-foreground-muted">
              <FolderOpen size={17} />
            </span>

            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-foreground transition-colors group-hover:text-primary-strong">
                {project.title}
              </p>

              <p className="truncate text-xs text-foreground-muted">
                {project.category}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <Badge tone={project.status === "published" ? "success" : "warning"}>
              {project.status}
            </Badge>

            <ArrowUpRight
              size={16}
              className="text-foreground-muted transition-colors group-hover:text-primary-strong"
            />
          </div>
        </Link>
      ))}
    </div>
  );
}
