import {
  Monitor,
  Palette,
  Server,
  Wrench,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import type { IconType } from "react-icons";
import {
  SiCss,
  SiDocker,
  SiExpress,
  SiFigma,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiJest,
  SiMongodb,
  SiNodedotjs,
  SiNextdotjs,
  SiPostman,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";

import type { SkillRecord } from "@/lib/types";
import { AnimatedText, Reveal, Stagger, StaggerItem } from "@/components/motion";

const skillIcons: Record<string, IconType> = {
  react: SiReact,
  reactjs: SiReact,
  node: SiNodedotjs,
  nodejs: SiNodedotjs,
  mongodb: SiMongodb,
  mongo: SiMongodb,
  html: SiHtml5,
  html5: SiHtml5,
  css: SiCss,
  css3: SiCss,
  javascript: SiJavascript,
  js: SiJavascript,
  typescript: SiTypescript,
  ts: SiTypescript,
  tailwind: SiTailwindcss,
  tailwindcss: SiTailwindcss,
  express: SiExpress,
  expressjs: SiExpress,
  next: SiNextdotjs,
  nextjs: SiNextdotjs,
  git: SiGit,
  github: SiGithub,
  postman: SiPostman,
  vercel: SiVercel,
  figma: SiFigma,
  docker: SiDocker,
  jest: SiJest,
};

function getSkillIcon(value?: string): IconType | null {
  if (!value?.trim()) return null;
  const key = value.trim().toLowerCase().replace(/[\s._-]+/g, "");
  return skillIcons[key] ?? null;
}

const categories: Array<{
  name: string;
  number: string;
  description: string;
  icon: LucideIcon;
}> = [
  {
    name: "Frontend Development",
    number: "01",
    description: "Building modern and responsive user interfaces.",
    icon: Monitor,
  },
  {
    name: "Backend Development",
    number: "02",
    description: "Developing APIs, server logic and data systems.",
    icon: Server,
  },
  {
    name: "UI/UX and Design",
    number: "03",
    description: "Creating intuitive and consistent user experiences.",
    icon: Palette,
  },
  {
    name: "Tools and Platforms",
    number: "04",
    description: "Tools that support efficient development workflows.",
    icon: Wrench,
  },
];

export default function Skills({ skills }: { skills: SkillRecord[] }) {
  const activeSkills = skills.filter((skill) => skill.isActive);

  return (
    <section
      id="skills"
      className="relative scroll-mt-20 overflow-hidden border-b border-border bg-background-subtle px-5 py-24 sm:px-8 lg:px-10 lg:py-36"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-16 flex flex-col justify-between gap-8 border-b border-border pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-8 bg-primary" />
              <p className="eyebrow">Technical Expertise</p>
            </div>

            <h2 className="display-heading max-w-2xl text-4xl text-foreground sm:text-5xl lg:text-6xl">
              <AnimatedText text="Technologies behind" />
              <br />
              <AnimatedText
                text="what I build."
                delay={0.1}
                className="font-serif font-normal italic text-primary"
              />
            </h2>
          </div>

          <p className="text-pretty max-w-sm text-sm leading-7 text-foreground-muted sm:text-base">
            A collection of technologies, tools and development practices I
            use to turn ideas into reliable digital experiences.
          </p>
        </Reveal>

        {activeSkills.length === 0 ? (
          <div className="border-y border-border py-16 text-center">
            <p className="text-sm text-foreground-muted">
              Skills have not been published yet.
            </p>
          </div>
        ) : (
          <Stagger className="grid gap-5 md:grid-cols-2">
            {categories.map(({ name, number, description, icon: Icon }) => {
              const items = activeSkills
                .filter((skill) => skill.category === name)
                .sort((a, b) => a.displayOrder - b.displayOrder);

              if (items.length === 0) return null;

              return (
                <StaggerItem key={name}>
                  <article className="group relative h-full overflow-hidden rounded-card border border-border bg-surface p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-accent/40 hover:shadow-lift sm:p-9">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-accent/20 bg-accent-soft text-primary transition-colors duration-500 group-hover:bg-primary-strong group-hover:text-white">
                        <Icon size={21} strokeWidth={1.7} />
                      </div>
                      <span className="font-mono text-xs tracking-wider text-foreground-muted">
                        {number} / 04
                      </span>
                    </div>

                    <div className="mt-8">
                      <h3 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                        {name}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-foreground-muted">
                        {description}
                      </p>
                    </div>

                    <div className="mt-7 flex flex-wrap gap-2">
                      {items.map((skill) => {
                        const Icon = getSkillIcon(skill.icon);

                        return (
                          <span
                            key={skill._id}
                            className="inline-flex items-center gap-2 rounded-field border border-border bg-background px-3.5 py-2.5 text-xs font-semibold text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:bg-accent-soft"
                          >
                            {Icon ? (
                              <Icon
                                size={13}
                                className="shrink-0 text-primary"
                                aria-hidden="true"
                              />
                            ) : (
                              <span
                                className="h-1.5 w-1.5 rounded-full bg-primary/70"
                                aria-hidden="true"
                              />
                            )}
                            {skill.name}
                          </span>
                        );
                      })}
                    </div>

                    <div className="mt-8 flex items-center justify-between border-t border-border pt-5">
                      <span className="eyebrow">Core Technologies</span>
                      <ArrowUpRight
                        size={17}
                        className="text-foreground-muted transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary-strong"
                      />
                    </div>
                  </article>
                </StaggerItem>
              );
            })}
          </Stagger>
        )}

        <Reveal className="mt-12 flex flex-col gap-3 border-t border-border pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-6 text-foreground-muted">
            Always learning. Always improving. Always building.
          </p>
          <span className="eyebrow">Learning never stops</span>
        </Reveal>
      </div>
    </section>
  );
}
