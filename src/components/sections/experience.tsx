import { Briefcase, ArrowUpRight, Sparkles } from "lucide-react";

import type { ExperienceRecord } from "@/lib/types";
import {
  AnimatedText,
  Reveal,
  Stagger,
  StaggerItem,
  clipIn,
} from "@/components/motion";

export default function Experience({
  items,
}: {
  items: ExperienceRecord[];
}) {
  const activeItems = items
    .filter((item) => item.isActive)
    .sort((a, b) => a.displayOrder - b.displayOrder);

  return (
    <section
      id="experience"
      className="relative scroll-mt-20 overflow-hidden border-b border-border bg-background px-5 py-24 sm:px-8 lg:px-10 lg:py-36"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-16 flex flex-col justify-between gap-8 border-b border-border pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-8 bg-primary" />
              <p className="eyebrow">Professional Journey</p>
            </div>

            <h2 className="display-heading max-w-2xl text-4xl text-foreground sm:text-5xl lg:text-6xl">
              <AnimatedText text="Experience that" />
              <br />
              <AnimatedText
                text="shapes my growth."
                delay={0.1}
                className="font-serif font-normal italic text-primary"
              />
            </h2>
          </div>

          <p className="text-pretty max-w-sm text-sm leading-7 text-foreground-muted sm:text-base">
            A look at my professional journey, the responsibilities I have
            taken on, and the technologies I have worked with.
          </p>
        </Reveal>

        {activeItems.length === 0 ? (
          <div className="rounded-card border border-dashed border-border bg-surface/60 px-6 py-16 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-accent/20 bg-accent-soft text-primary">
              <Briefcase size={25} strokeWidth={1.5} />
            </div>
            <h3 className="mt-5 text-lg font-semibold text-foreground">
              Professional journey in progress
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-foreground-muted">
              I am continuously learning, building projects and developing
              practical skills to grow as a developer.
            </p>
          </div>
        ) : (
          <div className="relative">
            <Reveal
              variants={clipIn}
              className="absolute bottom-8 left-[19px] top-8 hidden w-px bg-border sm:block"
            />

            <Stagger className="space-y-6">
              {activeItems.map((item, index) => (
                <StaggerItem key={item._id}>
                  <article className="group relative grid gap-6 sm:grid-cols-[40px_1fr] sm:gap-8">
                    <div className="relative z-10 hidden pt-8 sm:block">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-accent/25 bg-surface text-primary transition-all duration-500 group-hover:scale-110 group-hover:bg-primary-strong group-hover:text-white">
                        <Briefcase size={17} strokeWidth={1.7} />
                      </span>
                    </div>

                    <div className="rounded-card border border-border bg-surface p-6 transition-all duration-500 hover:border-accent/40 hover:shadow-soft sm:p-9">
                      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
                        <div className="flex items-start gap-4">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/20 bg-accent-soft text-primary sm:hidden">
                            <Briefcase size={19} />
                          </div>
                          <div>
                            <p className="mb-3 font-mono text-xs tracking-wider text-primary">
                              EXPERIENCE / {String(index + 1).padStart(2, "0")}
                            </p>
                            <h3 className="text-xl font-semibold leading-snug tracking-tight text-foreground sm:text-2xl">
                              {item.jobTitle}
                            </h3>
                            <p className="mt-2 text-sm font-semibold text-primary sm:text-base">
                              {item.companyName}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2 sm:justify-end">
                          <span className="rounded-field border border-border bg-background px-3 py-2 text-xs font-medium text-foreground-muted">
                            {item.employmentType}
                          </span>
                          <span className="rounded-field border border-accent/20 bg-accent-soft px-3 py-2 text-xs font-semibold text-primary">
                            {item.duration}
                          </span>
                        </div>
                      </div>

                      {item.responsibilities.length > 0 ? (
                        <div className="mt-8 border-t border-border pt-6">
                          <p className="eyebrow mb-4">Responsibilities</p>
                          <ul className="space-y-3">
                            {item.responsibilities.map(
                              (responsibility, responsibilityIndex) => (
                                <li
                                  key={`${responsibility}-${responsibilityIndex}`}
                                  className="flex items-start gap-3 text-sm leading-7 text-foreground-muted"
                                >
                                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                                  <span>{responsibility}</span>
                                </li>
                              ),
                            )}
                          </ul>
                        </div>
                      ) : null}

                      {item.achievements.length > 0 ? (
                        <div className="mt-7 rounded-xl border border-accent/15 bg-accent-soft/60 p-5">
                          <div className="mb-4 flex items-center gap-2">
                            <Sparkles size={15} className="text-primary" />
                            <p className="eyebrow">Key Achievements</p>
                          </div>
                          <ul className="space-y-3">
                            {item.achievements.map(
                              (achievement, achievementIndex) => (
                                <li
                                  key={`${achievement}-${achievementIndex}`}
                                  className="flex items-start gap-3 text-sm leading-7 text-foreground"
                                >
                                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                                  <span>{achievement}</span>
                                </li>
                              ),
                            )}
                          </ul>
                        </div>
                      ) : null}

                      {item.technologies.length > 0 ? (
                        <div className="mt-7 border-t border-border pt-6">
                          <p className="eyebrow mb-4">Technologies & Tools</p>
                          <div className="flex flex-wrap gap-2">
                            {item.technologies.map((technology, technologyIndex) => (
                              <span
                                key={`${technology}-${technologyIndex}`}
                                className="rounded-field border border-border bg-background px-3.5 py-2 text-xs font-semibold text-foreground transition-colors duration-300 hover:border-accent/40 hover:text-primary-strong"
                              >
                                {technology}
                              </span>
                            ))}
                          </div>
                        </div>
                      ) : null}

                      <div className="mt-7 flex justify-end">
                        <ArrowUpRight
                          size={18}
                          className="text-foreground-muted transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary-strong"
                        />
                      </div>
                    </div>
                  </article>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        )}

        <Reveal className="mt-14 flex flex-col gap-3 border-t border-border pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-6 text-foreground-muted">
            Every experience is an opportunity to learn and improve.
          </p>
          <span className="eyebrow">Growth through experience</span>
        </Reveal>
      </div>
    </section>
  );
}
