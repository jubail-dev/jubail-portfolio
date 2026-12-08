
import type { Metadata } from "next";
import { Suspense, ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Code2,
  ExternalLink,
  Lightbulb,
  Target,
  Wrench,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import type { LucideIcon } from "lucide-react";
import { AnimatedText, ImageReveal, Reveal } from "@/components/motion";
import { ProjectViewTracker } from "@/components/shared/analytics-trackers";
import { ShareButtons } from "@/components/portfolio/share-buttons";
import { ProjectScreenshotGallery } from "@/components/portfolio/project-screenshot-gallery";
import { LoadingState } from "@/components/shared/state-view";
import { JsonLd } from "@/components/shared/json-ld";
import {
  safeProjectBySlug,
  safePublishedProjects,
  safeSettings,
} from "@/lib/public-data";
import { getCanonicalBase } from "@/lib/site-url";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const [project, settings] = await Promise.all([
    safeProjectBySlug(slug),
    safeSettings(),
  ]);

  if (!project) {
    return { title: "Project Not Found" };
  }

  const canonicalBase = getCanonicalBase(settings);
  const canonical = canonicalBase
    ? `${canonicalBase}/projects/${project.slug}`
    : undefined;

  return {
    title: project.title,
    description: project.shortDescription,
    alternates: canonical ? { canonical } : undefined,
    openGraph: {
      type: "article",
      title: project.title,
      description: project.shortDescription,
      url: canonical,
      images: project.coverImage
        ? [{ url: project.coverImage, alt: project.title }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.shortDescription,
      images: project.coverImage ? [project.coverImage] : undefined,
    },
  };
}

function SectionHeading({
  label,
  title,
  icon: Icon,
}: {
  label: string;
  title: string;
  icon: LucideIcon;
}) {
  return (
    <div className="mb-7">
      <div className="mb-3 flex items-center gap-2 text-primary">
        <Icon size={17} />
        <span className="text-xs font-semibold uppercase tracking-[0.2em]">
          {label}
        </span>
      </div>

      <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
        {title}
      </h2>
    </div>
  );
}

async function ProjectDetails({ slug }: { slug: string }) {
  const [project, projects, settings] = await Promise.all([
    safeProjectBySlug(slug),
    safePublishedProjects(),
    safeSettings(),
  ]);

  if (!project) {
    notFound();
  }

  const index = projects.findIndex((item) => item._id === project._id);
  const previous = index > 0 ? projects[index - 1] : null;
  const next =
    index >= 0 && index < projects.length - 1 ? projects[index + 1] : null;

  const canonicalBase = getCanonicalBase(settings);

  return (
    <main
      id="main-content"
      className="min-h-screen bg-background px-5 pb-24 pt-28 sm:px-8"
    >
      <ProjectViewTracker projectId={project._id} />

      <JsonLd
        value={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: project.title,
          description: project.shortDescription,
          image: project.coverImage || undefined,
          url: canonicalBase
            ? `${canonicalBase}/projects/${project.slug}`
            : undefined,
          datePublished: project.createdAt,
          dateModified: project.updatedAt,
          keywords: (project.technologies ?? []).join(", "),
          author: {
            "@type": "Person",
            name: settings?.websiteTitle || "Jubail",
          },
        }}
      />

      <article className="mx-auto max-w-6xl">
        <Link
          href="/projects"
          className="mb-10 inline-flex items-center gap-2 text-sm text-foreground-muted transition-colors hover:text-primary-strong"
        >
          <ArrowLeft size={17} />
          Back to Projects
        </Link>

        <Reveal className="mb-10">
          <p className="eyebrow mb-4">{project.category}</p>

          <h1 className="display-heading max-w-4xl text-4xl text-foreground sm:text-5xl lg:text-7xl">
            <AnimatedText text={project.title} />
            <span className="text-primary">.</span>
          </h1>

          <p className="text-pretty mt-6 max-w-3xl text-base leading-8 text-foreground-muted sm:text-lg">
            {project.shortDescription}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-strong"
              >
                Live Preview
                <ExternalLink size={16} />
              </a>
            ) : null}

            {project.clientGithubUrl ? (
              <a
                href={project.clientGithubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:text-primary-strong"
              >
                <FaGithub size={17} />
                Client Source
                <ArrowUpRight size={15} />
              </a>
            ) : null}

            {project.serverGithubUrl ? (
              <a
                href={project.serverGithubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:text-primary-strong"
              >
                <FaGithub size={17} />
                Server Source
                <ArrowUpRight size={15} />
              </a>
            ) : null}
          </div>
        </Reveal>

        {project.coverImage ? (
          <Reveal className="mb-16">
            <ImageReveal className="relative aspect-[16/9] overflow-hidden rounded-card border border-border bg-surface">
              <ViewTransition name={`project-image-${project.slug}`}>
                <Image
                  src={project.coverImage}
                  alt={`${project.title} project cover`}
                  fill
                  priority
                  unoptimized
                  sizes="(max-width: 768px) 100vw, 1152px"
                  className="object-cover"
                />
              </ViewTransition>
            </ImageReveal>
          </Reveal>
        ) : null}

        {project.description ? (
          <Reveal className="mb-16">
            <SectionHeading
              label="Overview"
              title="About This Project"
              icon={Target}
            />

            <p className="max-w-4xl whitespace-pre-line text-base leading-8 text-foreground-muted">
              {project.description}
            </p>
          </Reveal>
        ) : null}

        {(project.technologies ?? []).length > 0 ? (
          <Reveal className="mb-16">
            <SectionHeading
              label="Tech Stack"
              title="Technologies Used"
              icon={Code2}
            />

            <div className="flex flex-wrap gap-3">
              {project.technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-lg border border-border bg-surface px-4 py-3 text-sm font-medium text-foreground"
                >
                  {technology}
                </span>
              ))}
            </div>
          </Reveal>
        ) : null}

        {(project.features ?? []).length > 0 ? (
          <Reveal className="mb-16">
            <SectionHeading
              label="Highlights"
              title="Key Features"
              icon={Check}
            />

            <div className="grid gap-4 sm:grid-cols-2">
              {project.features.map((feature, position) => (
                <div
                  key={`${feature}-${position}`}
                  className="flex items-start gap-3 rounded-lg border border-border bg-surface p-5"
                >
                  <Check
                    size={18}
                    className="mt-0.5 shrink-0 text-primary"
                  />

                  <p className="text-sm leading-7 text-foreground-muted">{feature}</p>
                </div>
              ))}
            </div>
          </Reveal>
        ) : null}

        {project.challenges ? (
          <Reveal className="mb-16">
            <SectionHeading
              label="Development Process"
              title="Challenges"
              icon={Wrench}
            />

            <p className="max-w-4xl whitespace-pre-line text-base leading-8 text-foreground-muted">
              {project.challenges}
            </p>
          </Reveal>
        ) : null}

        {project.solutions ? (
          <Reveal className="mb-16">
            <SectionHeading
              label="Problem Solving"
              title="Solutions"
              icon={Lightbulb}
            />

            <p className="max-w-4xl whitespace-pre-line text-base leading-8 text-foreground-muted">
              {project.solutions}
            </p>
          </Reveal>
        ) : null}

        {(project.screenshots ?? []).length > 0 ? (
          <Reveal className="mb-16">
            <SectionHeading
              label="Visual Showcase"
              title="Project Screenshots"
              icon={Code2}
            />

            <ProjectScreenshotGallery
              screenshots={project.screenshots ?? []}
              projectTitle={project.title}
            />
          </Reveal>
        ) : null}

        {project.futureImprovements ? (
          <Reveal className="mb-16">
            <SectionHeading
              label="What's Next"
              title="Future Improvements"
              icon={Lightbulb}
            />

            <p className="max-w-4xl whitespace-pre-line text-base leading-8 text-foreground-muted">
              {project.futureImprovements}
            </p>
          </Reveal>
        ) : null}

        <Reveal className="mb-16 border-t border-border pt-10">
          <h2 className="mb-5 text-lg font-semibold text-foreground">
            Share this project
          </h2>

          <ShareButtons title={project.title} />
        </Reveal>

        <Reveal className="flex flex-col gap-4 border-t border-border pt-10 sm:flex-row sm:items-center sm:justify-between">
          {previous ? (
            <Link
              href={`/projects/${previous.slug}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary-strong"
            >
              <ArrowLeft size={17} />
              Previous: {previous.title}
            </Link>
          ) : (
            <span />
          )}

          {next ? (
            <Link
              href={`/projects/${next.slug}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary-strong"
            >
              Next: {next.title}
              <ArrowUpRight size={17} />
            </Link>
          ) : null}
        </Reveal>
      </article>
    </main>
  );
}

async function ProjectDetailsRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return <ProjectDetails slug={slug} />;
}

export default function ProjectDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<LoadingState label="Loading project..." />}>
      <ProjectDetailsRoute params={params} />
    </Suspense>
  );
}
