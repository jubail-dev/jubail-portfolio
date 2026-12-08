import { ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, FolderCode } from "lucide-react";

import type { ProjectRecord } from "@/lib/types";
import {
  AnimatedText,
  ImageReveal,
  Reveal,
  Stagger,
  StaggerItem,
} from "@/components/motion";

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
      className="relative scroll-mt-20 overflow-hidden border-b border-border bg-surface px-5 py-24 sm:px-8 lg:px-10 lg:py-36"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-16 flex flex-col justify-between gap-8 border-b border-border pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-8 bg-primary" />
              <p className="eyebrow">Selected Work</p>
            </div>

            <h2 className="display-heading text-4xl text-foreground sm:text-5xl lg:text-6xl">
              <AnimatedText text="Ideas brought" />
              <br />
              <AnimatedText
                text="to life."
                delay={0.1}
                className="font-serif font-normal italic text-primary"
              />
            </h2>

            <p className="text-pretty mt-6 max-w-lg text-sm leading-7 text-foreground-muted sm:text-base">
              A selection of projects where thoughtful design meets
              functional development, turning ideas into meaningful
              digital experiences.
            </p>
          </div>

          <Link
            href="/projects"
            data-cursor-label="All work"
            className="group inline-flex w-fit items-center gap-3 border-b border-accent/40 pb-2 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:text-primary-strong"
          >
            Explore all projects
            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>
        </Reveal>

        {featured.length === 0 ? (
          <div className="rounded-card border border-dashed border-border bg-background px-6 py-16 text-center">
            <FolderCode
              size={34}
              strokeWidth={1.4}
              className="mx-auto text-primary"
            />
            <h3 className="mt-5 text-lg font-semibold text-foreground">
              Projects coming soon
            </h3>
            <p className="mt-2 text-sm leading-7 text-foreground-muted">
              Featured projects will appear here once published.
            </p>
          </div>
        ) : (
          <Stagger className="grid grid-cols-1 gap-x-7 gap-y-14 md:grid-cols-2">
            {featured.map((project, index) => {
              const isLead = index === 0;

              return (
                <StaggerItem
                  key={project._id}
                  className={isLead ? "md:col-span-2" : ""}
                >
                  <article
                    className={`group min-w-0 ${
                      isLead
                        ? "grid gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:items-end lg:gap-12"
                        : ""
                    }`}
                  >
                    <Link
                      href={`/projects/${project.slug}`}
                      aria-label={`View ${project.title} project details`}
                      data-cursor-label="View project"
                      className="relative block overflow-hidden rounded-card border border-border bg-background"
                    >
                      <ImageReveal>
                        <ViewTransition name={`project-image-${project.slug}`}>
                          <div
                            className={`relative w-full overflow-hidden ${
                              isLead ? "aspect-[16/9]" : "aspect-[4/3]"
                            }`}
                          >
                            {project.coverImage ? (
                              <Image
                                src={project.coverImage}
                                alt={`${project.title} preview`}
                                fill
                                unoptimized
                                sizes={
                                  isLead
                                    ? "(max-width: 768px) 100vw, 75vw"
                                    : "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                }
                                className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                              />
                            ) : (
                              <div className="flex h-full w-full items-center justify-center bg-accent-soft">
                                <FolderCode
                                  size={42}
                                  strokeWidth={1.2}
                                  className="text-primary"
                                />
                              </div>
                            )}
                          </div>
                        </ViewTransition>
                      </ImageReveal>

                      <span className="absolute top-4 left-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-charcoal/70 font-mono text-xs font-semibold text-white backdrop-blur-md">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="absolute right-4 bottom-4 flex h-11 w-11 translate-y-3 items-center justify-center rounded-full bg-primary text-white opacity-0 shadow-lg transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                        <ArrowUpRight size={19} />
                      </span>
                    </Link>

                    <div className="pt-6">
                      <div className="flex items-start justify-between gap-3">
                        <h3
                          className={`font-semibold tracking-tight text-foreground transition-colors duration-300 group-hover:text-primary-strong ${
                            isLead
                              ? "text-2xl sm:text-3xl lg:text-4xl"
                              : "text-xl sm:text-2xl"
                          }`}
                        >
                          {project.title}
                        </h3>
                        <span className="shrink-0 pt-1 font-mono text-[10px] tracking-wider text-foreground-muted">
                          PROJECT {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>

                      <p className="mt-3 line-clamp-3 text-sm leading-7 text-foreground-muted">
                        {project.shortDescription}
                      </p>

                      {project.technologies.length > 0 ? (
                        <div className="mt-5 flex flex-wrap gap-2">
                          {project.technologies.slice(0, 5).map((technology) => (
                            <span
                              key={technology}
                              className="rounded-field border border-border bg-background px-3 py-1.5 text-[11px] font-medium text-foreground-muted transition-colors duration-300 group-hover:border-accent/30 group-hover:text-primary-strong"
                            >
                              {technology}
                            </span>
                          ))}
                        </div>
                      ) : null}

                      <Link
                        href={`/projects/${project.slug}`}
                        className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary-strong"
                      >
                        View project details
                        <ArrowRight
                          size={16}
                          className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                      </Link>
                    </div>
                  </article>
                </StaggerItem>
              );
            })}
          </Stagger>
        )}

        <Reveal className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-border pt-8 sm:flex-row sm:items-center">
          <div>
            <p className="text-lg font-semibold tracking-tight text-foreground">
              Interested in seeing more?
            </p>
            <p className="mt-1 text-sm text-foreground-muted">
              Explore the complete collection of my work and experiments.
            </p>
          </div>

          <Link
            href="/projects"
            data-cursor-label="Browse"
            className="group inline-flex items-center gap-3 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary-strong hover:shadow-lift"
          >
            View All Projects
            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
