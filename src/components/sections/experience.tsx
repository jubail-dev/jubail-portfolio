
import {
  Briefcase,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

import type { ExperienceRecord } from "@/lib/types";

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
      className="relative scroll-mt-20 overflow-hidden border-b border-line bg-ink px-5 py-24 sm:px-8 lg:px-10 lg:py-36"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-16 flex flex-col justify-between gap-8 border-b border-line pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-8 bg-accent" />

              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-accent-bright">
                Professional Journey
              </p>
            </div>

            <h2 className="max-w-2xl text-4xl font-semibold leading-[1.08] tracking-[-0.055em] text-charcoal sm:text-5xl lg:text-6xl">
              Experience that
              <br />
              <span className="font-serif font-normal italic text-accent-bright">
                shapes my growth.
              </span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-muted sm:text-base">
            A look at my professional journey, the responsibilities I have
            taken on, and the technologies I have worked with.
          </p>
        </div>

        {/* Experience Records */}
        {activeItems.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-line bg-surface/60 px-6 py-16 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-accent/20 bg-accent/5 text-accent-bright">
              <Briefcase size={25} strokeWidth={1.5} />
            </div>

            <h3 className="mt-5 text-lg font-semibold text-charcoal">
              Professional journey in progress
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-muted">
              I am continuously learning, building projects and developing
              practical skills to grow as a developer.
            </p>
          </div>
        ) : (
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute bottom-8 left-[19px] top-8 hidden w-px bg-line sm:block" />

            <div className="space-y-6">
              {activeItems.map((item, index) => (
                <article
                  key={item._id}
                  className="group relative grid gap-6 sm:grid-cols-[40px_1fr] sm:gap-8"
                >
                  {/* Timeline Marker */}
                  <div className="relative z-10 hidden pt-8 sm:block">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-accent/25 bg-surface text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                      <Briefcase size={17} strokeWidth={1.7} />
                    </span>
                  </div>

                  {/* Experience Card */}
                  <div className="rounded-2xl border border-line bg-surface p-6 transition-all duration-300 hover:border-accent/40 hover:shadow-[0_18px_45px_-30px_rgba(22,131,95,0.3)] sm:p-9">
                    {/* Role Header */}
                    <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
                      <div className="flex items-start gap-4">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/20 bg-accent/5 text-accent sm:hidden">
                          <Briefcase size={19} />
                        </div>

                        <div>
                          <p className="mb-3 font-mono text-xs tracking-wider text-accent-bright">
                            EXPERIENCE / {String(index + 1).padStart(2, "0")}
                          </p>

                          <h3 className="text-xl font-semibold leading-snug tracking-tight text-charcoal sm:text-2xl">
                            {item.jobTitle}
                          </h3>

                          <p className="mt-2 text-sm font-semibold text-accent sm:text-base">
                            {item.companyName}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 sm:justify-end">
                        <span className="rounded-lg border border-line bg-ink px-3 py-2 text-xs font-medium text-muted">
                          {item.employmentType}
                        </span>

                        <span className="rounded-lg border border-accent/20 bg-accent/5 px-3 py-2 text-xs font-semibold text-accent-bright">
                          {item.duration}
                        </span>
                      </div>
                    </div>

                    {/* Responsibilities */}
                    {item.responsibilities.length > 0 ? (
                      <div className="mt-8 border-t border-line pt-6">
                        <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
                          Responsibilities
                        </p>

                        <ul className="space-y-3">
                          {item.responsibilities.map(
                            (responsibility, responsibilityIndex) => (
                              <li
                                key={`${responsibility}-${responsibilityIndex}`}
                                className="flex items-start gap-3 text-sm leading-7 text-muted"
                              >
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                                <span>{responsibility}</span>
                              </li>
                            ),
                          )}
                        </ul>
                      </div>
                    ) : null}

                    {/* Achievements */}
                    {item.achievements.length > 0 ? (
                      <div className="mt-7 rounded-xl border border-accent/15 bg-accent/5 p-5">
                        <div className="mb-4 flex items-center gap-2">
                          <Sparkles size={15} className="text-accent-bright" />

                          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-accent-bright">
                            Key Achievements
                          </p>
                        </div>

                        <ul className="space-y-3">
                          {item.achievements.map(
                            (achievement, achievementIndex) => (
                              <li
                                key={`${achievement}-${achievementIndex}`}
                                className="flex items-start gap-3 text-sm leading-7 text-charcoal"
                              >
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                                <span>{achievement}</span>
                              </li>
                            ),
                          )}
                        </ul>
                      </div>
                    ) : null}

                    {/* Technologies */}
                    {item.technologies.length > 0 ? (
                      <div className="mt-7 border-t border-line pt-6">
                        <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
                          Technologies & Tools
                        </p>

                        <div className="flex flex-wrap gap-2">
                          {item.technologies.map((technology, technologyIndex) => (
                            <span
                              key={`${technology}-${technologyIndex}`}
                              className="rounded-lg border border-line bg-ink px-3.5 py-2 text-xs font-semibold text-charcoal transition-colors duration-200 hover:border-accent/40 hover:text-accent-bright"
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
                        className="text-muted transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent-bright"
                      />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Bottom Note */}
        <div className="mt-14 flex flex-col gap-3 border-t border-line pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-6 text-muted">
            Every experience is an opportunity to learn and improve.
          </p>

          <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-accent-bright">
            Growth through experience
          </span>
        </div>
      </div>
    </section>
  );
}
