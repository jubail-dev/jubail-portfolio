
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  FolderCode,
} from "lucide-react";

import type { ProjectRecord } from "@/lib/types";

export default function FeaturedProjects({
  projects,
}: {
  projects: ProjectRecord[];
}) {
  // Homepage requirement: show a maximum of 3 projects.
  const featured = projects.slice(0, 3);

  return (
    <section
      id="projects"
      className="relative scroll-mt-20 overflow-hidden border-b border-line bg-surface px-5 py-24 sm:px-8 lg:px-10 lg:py-36"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-16 flex flex-col justify-between gap-8 border-b border-line pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-8 bg-accent" />

              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-accent-bright">
                Selected Work
              </p>
            </div>

            <h2 className="text-4xl font-semibold leading-[1.08] tracking-[-0.055em] text-charcoal sm:text-5xl lg:text-6xl">
              Ideas brought
              <br />
              <span className="font-serif font-normal italic text-accent-bright">
                to life.
              </span>
            </h2>

            <p className="mt-6 max-w-lg text-sm leading-7 text-muted sm:text-base">
              A selection of projects where thoughtful design meets
              functional development, turning ideas into meaningful
              digital experiences.
            </p>
          </div>

          <Link
            href="/projects"
            className="group inline-flex w-fit items-center gap-3 border-b border-accent/40 pb-2 text-sm font-semibold text-charcoal transition-colors hover:border-accent hover:text-accent-bright"
          >
            Explore all projects

            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* Featured Projects */}
        {featured.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-line bg-ink px-6 py-16 text-center">
            <FolderCode
              size={34}
              strokeWidth={1.4}
              className="mx-auto text-accent-bright"
            />

            <h3 className="mt-5 text-lg font-semibold text-charcoal">
              Projects coming soon
            </h3>

            <p className="mt-2 text-sm leading-7 text-muted">
              Featured projects will appear here once published.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-x-7 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((project, index) => (
              <article
                key={project._id}
                className="group min-w-0"
              >
                {/* Project Image */}
                <Link
                  href={`/projects/${project.slug}`}
                  aria-label={`View ${project.title} project details`}
                  className="relative block aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-ink"
                >
                  {project.coverImage ? (
                    <Image
                      src={project.coverImage}
                      alt={`${project.title} preview`}
                      fill
                      unoptimized
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-accent/5">
                      <FolderCode
                        size={42}
                        strokeWidth={1.2}
                        className="text-accent/60"
                      />
                    </div>
                  )}

                  {/* Project Number */}
                  <span className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-charcoal/70 font-mono text-xs font-semibold text-white backdrop-blur-md">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  {/* View Indicator */}
                  <span className="absolute bottom-4 right-4 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-accent text-white opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRight size={19} />
                  </span>
                </Link>

                {/* Project Information */}
                <div className="pt-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-xl font-semibold tracking-tight text-charcoal transition-colors duration-200 group-hover:text-accent sm:text-2xl">
                      {project.title}
                    </h3>

                    <span className="shrink-0 pt-1 font-mono text-[10px] tracking-wider text-muted">
                      PROJECT {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <p className="mt-3 line-clamp-3 text-sm leading-7 text-muted">
                    {project.shortDescription}
                  </p>

                  {/* Technologies */}
                  {project.technologies.length > 0 ? (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.technologies.slice(0, 5).map((technology) => (
                        <span
                          key={technology}
                          className="rounded-lg border border-line bg-ink px-3 py-1.5 text-[11px] font-medium text-muted transition-colors duration-200 group-hover:border-accent/20"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  ) : null}

                  {/* Details Link */}
                  <Link
                    href={`/projects/${project.slug}`}
                    className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-accent-bright"
                  >
                    View project details

                    <ArrowRight
                      size={16}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-line pt-8 sm:flex-row sm:items-center">
          <div>
            <p className="text-lg font-semibold tracking-tight text-charcoal">
              Interested in seeing more?
            </p>

            <p className="mt-1 text-sm text-muted">
              Explore the complete collection of my work and experiments.
            </p>
          </div>

          <Link
            href="/projects"
            className="group inline-flex items-center gap-3 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-accent-bright hover:shadow-lg hover:shadow-accent/15"
          >
            View All Projects

            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
