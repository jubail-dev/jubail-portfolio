import type { Metadata } from "next";
import { Suspense } from "react";
import { ProjectsExplorer } from "@/components/portfolio/projects-explorer";
import { LoadingState } from "@/components/shared/state-view";
import { safePublishedProjects, safeSettings } from "@/lib/public-data";
import { getCanonicalBase } from "@/lib/site-url";

export async function generateMetadata(): Promise<Metadata> {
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
    <main id="main-content" className="min-h-screen bg-ink px-5 pb-24 pt-32 sm:px-8">
      <section className="mx-auto max-w-7xl">
        <div className="mb-14">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-accent-bright">
            My Work
          </p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            All Projects<span className="text-accent-bright">.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-muted sm:text-lg">
            Explore the projects I have built, the technologies I have worked
            with, and the solutions I have created.
          </p>
        </div>

        <Suspense fallback={<LoadingState label="Loading projects..." />}>
          <ProjectsContent />
        </Suspense>
      </section>
    </main>
  );
}
