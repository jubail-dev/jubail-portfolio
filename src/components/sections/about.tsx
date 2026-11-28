
import type { PublicProfile } from "@/lib/types";

export default function About({
  profile,
}: {
  profile: PublicProfile | null;
}) {
  const description = profile?.aboutMeDescription?.trim();
  const designation = profile?.professionalDesignation?.trim();

  return (
    <section
      id="about"
      className="relative scroll-mt-20 overflow-hidden border-b border-line bg-surface px-5 py-24 sm:px-8 lg:px-10 lg:py-36"
    >
      <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-[#e5eee5] opacity-60 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Label */}
        <div className="mb-16 flex items-center justify-between border-b border-line pb-5">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-accent" />
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-accent-bright">
              About Me
            </p>
          </div>

          <span className="font-mono text-xs tracking-wider text-muted">
            01 / INTRODUCTION
          </span>
        </div>

        {/* Main Content */}
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          {/* Left Column */}
          <div>
            <p className="mb-6 text-sm font-medium text-muted">
              A closer look at who I am
            </p>

            <h2 className="max-w-xl text-4xl font-semibold leading-[1.08] tracking-[-0.055em] text-charcoal sm:text-5xl lg:text-6xl">
              More than code.
              <br />
              <span className="font-serif font-normal italic text-accent-bright">
                A mindset
              </span>
              <br />
              for building.
            </h2>

            <div className="mt-9 flex items-center gap-3">
              <span className="h-10 w-1 rounded-full bg-accent" />

              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.17em] text-muted">
                  Professional Focus
                </p>

                <p className="mt-1 text-sm font-semibold text-charcoal">
                  {designation || "Web Development"}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="flex flex-col justify-center">
            <div className="relative border-l-2 border-accent/30 pl-6 sm:pl-9">
              <span className="absolute -left-[7px] top-1 h-3 w-3 rounded-full border-2 border-accent bg-surface" />

              <p className="mb-6 text-[10px] font-bold uppercase tracking-[0.2em] text-accent-bright">
                My Story
              </p>

              {description ? (
                <div className="whitespace-pre-line text-base leading-[2] text-muted sm:text-lg sm:leading-[2.05]">
                  {description}
                </div>
              ) : (
                <p className="text-base leading-8 text-muted sm:text-lg">
                  About information has not been published yet.
                </p>
              )}
            </div>

            {/* Bottom Detail */}
            <div className="mt-12 flex items-center justify-between border-t border-line pt-6">
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
                Personal Introduction
              </span>

              <span className="font-mono text-xs text-accent-bright">
                01 — 08
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
