import { GraduationCap, ArrowUpRight, BookOpen } from "lucide-react";

import type { EducationRecord } from "@/lib/types";
import {
  AnimatedText,
  Reveal,
  Stagger,
  StaggerItem,
  clipIn,
} from "@/components/motion";

export default function Education({
  items,
}: {
  items: EducationRecord[];
}) {
  const activeItems = items
    .filter((item) => item.isActive)
    .sort((a, b) => a.displayOrder - b.displayOrder);

  return (
    <section
      id="education"
      className="relative scroll-mt-20 overflow-hidden border-b border-border bg-surface px-5 py-24 sm:px-8 lg:px-10 lg:py-36"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-16 flex flex-col justify-between gap-8 border-b border-border pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-8 bg-primary" />
              <p className="eyebrow">Academic Background</p>
            </div>

            <h2 className="display-heading max-w-2xl text-4xl text-foreground sm:text-5xl lg:text-6xl">
              <AnimatedText text="The foundation" />
              <br />
              <AnimatedText
                text="of my journey."
                delay={0.1}
                className="font-serif font-normal italic text-primary"
              />
            </h2>
          </div>

          <p className="text-pretty max-w-sm text-sm leading-7 text-foreground-muted sm:text-base">
            Every learning experience adds a new perspective. Here is a
            look at my academic journey and educational background.
          </p>
        </Reveal>

        {activeItems.length === 0 ? (
          <div className="border-y border-border py-16 text-center">
            <GraduationCap
              size={30}
              strokeWidth={1.4}
              className="mx-auto mb-4 text-primary"
            />
            <p className="text-sm text-foreground-muted">
              Education entries have not been published yet.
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
                        <GraduationCap size={18} strokeWidth={1.7} />
                      </span>
                    </div>

                    <div className="rounded-card border border-border bg-background p-6 transition-all duration-500 hover:border-accent/40 hover:shadow-soft sm:p-9">
                      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
                        <div className="flex items-start gap-4">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/20 bg-accent-soft text-primary sm:hidden">
                            <GraduationCap size={20} />
                          </div>
                          <div>
                            <p className="mb-3 font-mono text-xs tracking-wider text-primary">
                              ACADEMIC RECORD / {String(index + 1).padStart(2, "0")}
                            </p>
                            <h3 className="text-xl font-semibold leading-snug tracking-tight text-foreground sm:text-2xl">
                              {item.degreeProgram}
                            </h3>
                            <p className="mt-2 text-sm font-semibold text-primary sm:text-base">
                              {item.institutionName}
                            </p>
                            <p className="mt-1 text-sm text-foreground-muted">
                              {item.departmentSubject}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                          <span className="inline-flex items-center gap-2 rounded-field border border-border bg-surface px-3 py-2 text-xs font-medium text-foreground-muted">
                            <BookOpen size={14} className="text-primary" />
                            {item.studyDuration}
                          </span>
                          <span className="rounded-field border border-accent/20 bg-accent-soft px-3 py-2 text-xs font-semibold text-primary">
                            {item.currentStatus}
                          </span>
                        </div>
                      </div>

                      {item.academicAchievements.length > 0 ? (
                        <div className="mt-8 border-t border-border pt-6">
                          <p className="eyebrow mb-4">Academic Highlights</p>
                          <ul className="space-y-3">
                            {item.academicAchievements.map(
                              (achievement, achievementIndex) => (
                                <li
                                  key={`${achievement}-${achievementIndex}`}
                                  className="flex items-start gap-3 text-sm leading-6 text-foreground-muted"
                                >
                                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                                  <span>{achievement}</span>
                                </li>
                              ),
                            )}
                          </ul>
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
            Learning is a continuous part of my development journey.
          </p>
          <span className="eyebrow">Knowledge · Growth · Progress</span>
        </Reveal>
      </div>
    </section>
  );
}
