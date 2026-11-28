
import Link from "next/link";
import { ArrowUpRight, TrendingUp } from "lucide-react";
import { EmptyState } from "@/components/shared/state-view";
import type { MostViewedProject } from "@/lib/types";

export function MostViewedProjects({
  projects,
}: {
  projects: MostViewedProject[];
}) {
  if (projects.length === 0) {
    return (
      <EmptyState
        title="No project views recorded"
        description="View counts will appear here once visitors open project pages."
      />
    );
  }

  const maxViews = Math.max(...projects.map((project) => project.totalViews));

  return (
    <div className="flex flex-col gap-5">
      {projects.map((project, index) => {
        const width =
          maxViews > 0 ? (project.totalViews / maxViews) * 100 : 0;

        return (
          <Link
            key={project._id}
            href={`/projects/${project.slug}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group block"
          >
            <div className="mb-2 flex items-center justify-between gap-3">
              <span className="flex min-w-0 items-center gap-2 text-sm text-charcoal transition-colors group-hover:text-accent">
                <span className="text-xs text-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="truncate">{project.title}</span>
              </span>

              <span className="flex shrink-0 items-center gap-2 text-xs text-muted">
                {project.totalViews}
                <ArrowUpRight size={14} />
              </span>
            </div>

            <div className="h-1.5 overflow-hidden rounded-full bg-line">
              <div
                className="h-full rounded-full bg-accent"
                style={{ width: `${width}%` }}
              />
            </div>
          </Link>
        );
      })}

      <p className="flex items-center gap-2 text-[11px] text-muted">
        <TrendingUp size={14} className="text-accent" />
        Tracked from real project view events.
      </p>
    </div>
  );
}
