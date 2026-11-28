
import Image from "next/image";
import {
  Award,
  ExternalLink,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

import type { AchievementRecord } from "@/lib/types";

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
      className="relative scroll-mt-20 overflow-hidden border-b border-line bg-surface px-5 py-24 sm:px-8 lg:px-10 lg:py-36"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-16 flex flex-col justify-between gap-8 border-b border-line pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-8 bg-accent" />

              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-accent-bright">
                Recognition & Growth
              </p>
            </div>

            <h2 className="max-w-2xl text-4xl font-semibold leading-[1.08] tracking-[-0.055em] text-charcoal sm:text-5xl lg:text-6xl">
              Milestones worth
              <br />
              <span className="font-serif font-normal italic text-accent-bright">
                celebrating.
              </span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-muted sm:text-base">
            Certifications, accomplishments and meaningful milestones
            that represent my commitment to continuous learning and growth.
          </p>
        </div>

        {/* Achievement Records */}
        {activeItems.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-line bg-ink px-6 py-16 text-center">
            <Award
              size={34}
              strokeWidth={1.4}
              className="mx-auto text-accent-bright"
            />

            <h3 className="mt-5 text-lg font-semibold text-charcoal">
              More milestones ahead
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-muted">
              New achievements and certifications will appear here as
              my learning journey continues.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {activeItems.map((item, index) => (
              <article
                key={item._id}
                className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-line bg-ink transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_18px_45px_-30px_rgba(22,131,95,0.3)]"
              >
                {/* Certificate Image */}
                {item.certificateImage &&
                item.certificateResourceType !== "raw" ? (
                  <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-surface">
                    <Image
                      src={item.certificateImage}
                      alt={`${item.title} certificate`}
                      fill
                      unoptimized
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    <span className="absolute left-4 top-4 rounded-full border border-white/30 bg-charcoal/70 px-3 py-1.5 font-mono text-[10px] font-semibold tracking-wider text-white backdrop-blur-md">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                ) : (
                  <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden border-b border-line bg-surface">
                    <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-accent/5 blur-2xl" />

                    <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-accent/20 bg-accent/5 text-accent-bright">
                      <Award size={30} strokeWidth={1.4} />
                    </div>

                    <span className="absolute left-4 top-4 font-mono text-[10px] font-semibold tracking-wider text-muted">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                )}

                {/* Achievement Information */}
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="mb-5 flex items-center gap-2">
                    <Sparkles size={14} className="text-accent-bright" />

                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-accent-bright">
                      Achievement
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold leading-snug tracking-tight text-charcoal transition-colors group-hover:text-accent-bright">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm font-semibold text-accent-bright">
                    {item.issuingOrganization}
                  </p>

                  <p className="mt-2 font-mono text-xs tracking-wide text-muted">
                    {item.date}
                  </p>

                  {item.description ? (
                    <p className="mt-5 text-sm leading-7 text-muted">
                      {item.description}
                    </p>
                  ) : null}

                  {/* Certificate Link */}
                  {item.certificateLink ? (
                    <div className="mt-auto border-t border-line pt-6">
                      <a
                        href={item.certificateLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-accent-bright"
                      >
                        View certificate

                        <ExternalLink
                          size={15}
                          className="transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                        />
                      </a>
                    </div>
                  ) : (
                    <div className="mt-auto border-t border-line pt-6">
                      <span className="inline-flex items-center gap-2 text-xs font-medium text-muted">
                        <Award size={14} className="text-accent-bright" />
                        Milestone achieved
                      </span>
                    </div>
                  )}
                </div>

                {/* Hover Detail */}
                <div className="flex justify-end px-6 pb-5 sm:px-7">
                  <ArrowUpRight
                    size={17}
                    className="text-muted transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent-bright"
                  />
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Bottom Note */}
        <div className="mt-14 flex flex-col gap-3 border-t border-line pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-6 text-muted">
            Every milestone is another step forward.
          </p>

          <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-accent-bright">
            Learn · Build · Achieve
          </span>
        </div>
      </div>
    </section>
  );
}
