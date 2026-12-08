import type { PublicProfile } from "@/lib/types";
import { AnimatedText, Reveal, Stagger, StaggerItem } from "@/components/motion";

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
      className="relative scroll-mt-20 overflow-hidden border-b border-border bg-surface px-5 py-24 sm:px-8 lg:px-10 lg:py-36"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-16 flex items-center justify-between border-b border-border pb-5">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-primary" />
            <p className="eyebrow">About Me</p>
          </div>
          <span className="font-mono text-xs tracking-wider text-foreground-muted">
            01 / INTRODUCTION
          </span>
        </Reveal>

        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <Reveal>
            <p className="mb-6 text-sm font-medium text-foreground-muted">
              A closer look at who I am
            </p>

            <h2 className="display-heading max-w-xl text-4xl text-foreground sm:text-5xl lg:text-6xl">
              <AnimatedText text="More than code." />
              <br />
              <AnimatedText
                text="A mindset"
                delay={0.1}
                className="font-serif font-normal italic text-primary"
              />
              <br />
              <AnimatedText text="for building." delay={0.18} />
            </h2>

            <div className="mt-9 flex items-center gap-3">
              <span className="h-10 w-1 rounded-full bg-primary" />
              <div>
                <p className="eyebrow">Professional Focus</p>
                <p className="mt-1 text-sm font-semibold text-foreground">
                  {designation || "Web Development"}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="flex flex-col justify-center">
            <div className="relative border-l-2 border-accent/30 pl-6 sm:pl-9">
              <span
                aria-hidden="true"
                className="absolute -left-[7px] top-1 h-3 w-3 rounded-full border-2 border-accent bg-surface"
              />
              <p className="eyebrow mb-6">My Story</p>

              {description ? (
                <p className="text-pretty whitespace-pre-line text-base leading-[2] text-foreground-muted sm:text-lg sm:leading-[2.05]">
                  {description}
                </p>
              ) : (
                <p className="text-base leading-8 text-foreground-muted sm:text-lg">
                  About information has not been published yet.
                </p>
              )}
            </div>

            <Stagger className="mt-12 flex items-center justify-between border-t border-border pt-6">
              <StaggerItem>
                <span className="eyebrow">Personal Introduction</span>
              </StaggerItem>
              <StaggerItem>
                <span className="font-mono text-xs text-primary">
                  01 — 08
                </span>
              </StaggerItem>
            </Stagger>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
