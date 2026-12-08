import Image from "next/image";
import { Award, ExternalLink, ArrowUpRight, Sparkles } from "lucide-react";

import type { AchievementRecord } from "@/lib/types";
import {
  AnimatedText,
  ImageReveal,
  Reveal,
  Stagger,
  StaggerItem,
} from "@/components/motion";

export default function Achievements({
  items,
}: {
  items: AchievementRecord[];
}) {
  const activeItems = items
    .filter((item) => item.isActive)
    .sort((a, b) => a.displayOrder - b.displayOrder);

  return (
    <section
      id="achievements"
      className="relative scroll-mt-20 overflow-hidden border-b border-border bg-surface-tinted px-5 py-24 sm:px-8 lg:px-10 lg:py-36"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-16 flex flex-col justify-between gap-8 border-b border-border pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-8 bg-primary" />
              <p className="eyebrow">Recognition & Growth</p>
            </div>

            <h2 className="display-heading max-w-2xl text-4xl text-foreground sm:text-5xl lg:text-6xl">
              <AnimatedText text="Milestones worth" />
              <br />
              <AnimatedText
                text="celebrating."
                delay={0.1}
                className="font-serif font-normal italic text-primary"
              />
            </h2>
          </div>

          <p className="text-pretty max-w-sm text-sm leading-7 text-foreground-muted sm:text-base">
            Certifications, accomplishments and meaningful milestones
            that represent my commitment to continuous learning and growth.
          </p>
        </Reveal>

        {activeItems.length === 0 ? (
          <div className="rounded-card border border-dashed border-border bg-background px-6 py-16 text-center">
            <Award
              size={34}
              strokeWidth={1.4}
              className="mx-auto text-primary"
            />
            <h3 className="mt-5 text-lg font-semibold text-foreground">
              More milestones ahead
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-foreground-muted">
              New achievements and certifications will appear here as
              my learning journey continues.
            </p>
          </div>
        ) : (
          <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {activeItems.map((item, index) => (
              <StaggerItem key={item._id}>
                <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-card border border-border bg-background transition-all duration-500 hover:-translate-y-1.5 hover:border-accent/40 hover:shadow-lift">
                  {item.certificateImage &&
                  item.certificateResourceType !== "raw" ? (
                    <ImageReveal className="relative aspect-[16/10] overflow-hidden border-b border-border bg-surface">
                      <Image
                        src={item.certificateImage}
                        alt={`${item.title} certificate`}
                        fill
                        unoptimized
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <span className="absolute top-4 left-4 rounded-full border border-white/30 bg-charcoal/70 px-3 py-1.5 font-mono text-[10px] font-semibold tracking-wider text-white backdrop-blur-md">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </ImageReveal>
                  ) : (
                    <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden border-b border-border bg-surface">
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-accent/20 bg-accent-soft text-primary">
                        <Award size={30} strokeWidth={1.4} />
                      </div>
                      <span className="absolute top-4 left-4 font-mono text-[10px] font-semibold tracking-wider text-foreground-muted">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                  )}

                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div className="mb-5 flex items-center gap-2">
                      <Sparkles size={14} className="text-primary" />
                      <span className="eyebrow">Achievement</span>
                    </div>

                    <h3 className="text-lg font-semibold leading-snug tracking-tight text-foreground transition-colors group-hover:text-primary-strong">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm font-semibold text-primary">
                      {item.issuingOrganization}
                    </p>
                    <p className="mt-2 font-mono text-xs tracking-wide text-foreground-muted">
                      {item.date}
                    </p>

                    {item.description ? (
                      <p className="mt-5 text-sm leading-7 text-foreground-muted">
                        {item.description}
                      </p>
                    ) : null}

                    <div className="mt-auto border-t border-border pt-6">
                      {item.certificateLink ? (
                        <a
                          href={item.certificateLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cursor-label="Certificate"
                          className="group/link inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary-strong"
                        >
                          View certificate
                          <ExternalLink
                            size={15}
                            className="transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                          />
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-2 text-xs font-medium text-foreground-muted">
                          <Award size={14} className="text-primary" />
                          Milestone achieved
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex justify-end px-6 pb-5 sm:px-7">
                    <ArrowUpRight
                      size={17}
                      className="text-foreground-muted transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary-strong"
                    />
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        )}

        <Reveal className="mt-14 flex flex-col gap-3 border-t border-border pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-6 text-foreground-muted">
            Every milestone is another step forward.
          </p>
          <span className="eyebrow">Learn · Build · Achieve</span>
        </Reveal>
      </div>
    </section>
  );
}
