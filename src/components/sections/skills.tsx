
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
  // Icon is an opaque identifier; normalize only for a safe local lookup.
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

export default function Skills({
  skills,
}: {
  skills: SkillRecord[];
}) {
  const activeSkills = skills.filter((skill) => skill.isActive);

  return (
    <section
      id="skills"
      className="relative scroll-mt-20 overflow-hidden border-b border-line bg-ink px-5 py-24 sm:px-8 lg:px-10 lg:py-36"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-16 flex flex-col justify-between gap-8 border-b border-line pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-8 bg-accent" />

              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-accent-bright">
                Technical Expertise
              </p>
            </div>

            <h2 className="max-w-2xl text-4xl font-semibold leading-[1.08] tracking-[-0.055em] text-charcoal sm:text-5xl lg:text-6xl">
              Technologies behind
              <br />
              <span className="font-serif font-normal italic text-accent-bright">
                what I build.
              </span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-muted sm:text-base">
            A collection of technologies, tools and development practices I
            use to turn ideas into reliable digital experiences.
          </p>
        </div>

        {/* Skill Categories */}
        {activeSkills.length === 0 ? (
          <div className="border-y border-line py-16 text-center">
            <p className="text-sm text-muted">
              Skills have not been published yet.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {categories.map(
              ({ name, number, description, icon: Icon }) => {
                const items = activeSkills
                  .filter((skill) => skill.category === name)
                  .sort(
                    (a, b) => a.displayOrder - b.displayOrder,
                  );

                if (items.length === 0) {
                  return null;
                }

                return (
                  <article
                    key={name}
                    className="group relative overflow-hidden rounded-2xl border border-line bg-surface p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_18px_45px_-30px_rgba(22,131,95,0.35)] sm:p-9"
                  >
                    {/* Card Header */}
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-accent/20 bg-accent/5 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                        <Icon size={21} strokeWidth={1.7} />
                      </div>

                      <span className="font-mono text-xs tracking-wider text-muted">
                        {number} / 04
                      </span>
                    </div>

                    <div className="mt-8">
                      <h3 className="text-xl font-semibold tracking-tight text-charcoal sm:text-2xl">
                        {name}
                      </h3>

                      <p className="mt-2 text-sm leading-6 text-muted">
                        {description}
                      </p>
                    </div>

                    {/* Skill Tags */}
                    <div className="mt-7 flex flex-wrap gap-2">
                      {items.map((skill) => {
                        const Icon = getSkillIcon(skill.icon);

                        return (
                          <span
                            key={skill._id}
                            className="inline-flex items-center gap-2 rounded-lg border border-line bg-ink px-3.5 py-2.5 text-xs font-semibold text-charcoal transition-all duration-200 hover:border-accent/40 hover:bg-accent/5"
                          >
                            {Icon ? (
                              <Icon
                                size={13}
                                className="shrink-0 text-accent/70"
                                aria-hidden="true"
                              />
                            ) : (
                              <span
                                className="h-1.5 w-1.5 rounded-full bg-accent/70"
                                aria-hidden="true"
                              />
                            )}
                            {skill.name}
                          </span>
                        );
                      })}
                    </div>

                    {/* Bottom Detail */}
                    <div className="mt-8 flex items-center justify-between border-t border-line pt-5">
                      <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                        Core Technologies
                      </span>

                      <ArrowUpRight
                        size={17}
                        className="text-muted transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent-bright"
                      />
                    </div>
                  </article>
                );
              },
            )}
          </div>
        )}

        {/* Bottom Note */}
        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-6 text-muted">
            Always learning. Always improving. Always building.
          </p>

          <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-accent-bright">
            Learning never stops
          </span>
        </div>
      </div>
    </section>
  );
}
