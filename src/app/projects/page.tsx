import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import { Suspense } from "react";
import { ProjectsExplorer } from "@/components/portfolio/projects-explorer";
import { AnimatedText, Reveal } from "@/components/motion";
import { LoadingState } from "@/components/shared/state-view";
import { safePublishedProjects, safeSettings } from "@/lib/public-data";
import { getCanonicalBase } from "@/lib/site-url";

export async function generateMetadata(): Promise<Metadata> {
  "use cache";
  cacheLife("minutes");

  const settings = await safeSettings();
  const canonicalBase = getCanonicalBase(settings);

  return {
    title: "All Projects",
    description: "Explore all published projects and the technologies behind them.",
    alternates: canonicalBase
      ? { canonical: `${canonicalBase}/projects` }
      : undefined,
  };
}

async function ProjectsContent() {
  const projects = await safePublishedProjects();

  return <ProjectsExplorer projects={projects} />;
}

export default function ProjectsPage() {
  return (
    <main id="main-content" className="min-h-screen bg-background px-5 pt-24 pb-24 sm:px-8 sm:pt-32">
      <section className="mx-auto max-w-7xl">
        <Reveal className="mb-14 border-b border-border pb-10">
          <p className="eyebrow mb-4">My Work / Index</p>
          <h1 className="display-heading text-4xl text-foreground sm:text-5xl lg:text-7xl">
            <AnimatedText text="All Projects" />
            <AnimatedText
              text="."
              mode="characters"
              delay={0.35}
              className="text-primary"
            />
          </h1>
          <p className="text-pretty mt-5 max-w-2xl text-base leading-7 text-foreground-muted sm:text-lg">
            Explore the projects I have built, the technologies I have worked
            with, and the solutions I have created.
          </p>
        </Reveal>

        <Suspense fallback={<LoadingState label="Loading projects..." />}>
          <ProjectsContent />
        </Suspense>
      </section>
    </main>
  );
}
