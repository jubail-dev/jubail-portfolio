"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import type { ProjectRecord } from "@/lib/types";
import { SelectInput, TextInput } from "@/components/shared/fields";
import { FormField } from "@/components/shared/form-field";
import { EmptyState } from "@/components/shared/state-view";

export function ProjectsExplorer({ projects }: { projects: ProjectRecord[] }) {
  const [search, setSearch] = useState("");
  const [technology, setTechnology] = useState("all");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState<"newest" | "oldest" | "title">("newest");
  const [visibleCount, setVisibleCount] = useState(9);

  const technologies = Array.from(
    new Set(projects.flatMap((project) => project.technologies ?? [])),
  ).sort((a, b) => a.localeCompare(b));

  const categories = Array.from(
    new Set(projects.map((project) => project.category).filter(Boolean)),
  ).sort((a, b) => a.localeCompare(b));

  const visibleProjects = projects
    .filter((project) => {
      const matchesSearch = project.title
        .toLowerCase()
        .includes(search.trim().toLowerCase());
      const matchesTechnology =
        technology === "all" ||
        (project.technologies ?? []).includes(technology);
      const matchesCategory =
        category === "all" || project.category === category;

      return matchesSearch && matchesTechnology && matchesCategory;
    })
    .sort((a, b) => {
      if (sort === "title") {
        return a.title.localeCompare(b.title);
      }

      const first = new Date(a.createdAt ?? 0).getTime();
      const second = new Date(b.createdAt ?? 0).getTime();

      return sort === "oldest" ? first - second : second - first;
    });

  const displayedProjects = visibleProjects.slice(0, visibleCount);

  return (
    <div>
      <div className="mb-12 grid gap-4 rounded-xl border border-line bg-surface p-5 sm:grid-cols-2 lg:grid-cols-4">
        <FormField label="Search" htmlFor="projects-search">
          <div className="relative">
            <Search size={16} className="absolute top-1/2 left-3 -translate-y-1/2 text-muted" />
            <TextInput
              id="projects-search"
              placeholder="Search projects..."
              value={search}
              onChange={(event) => { setSearch(event.target.value); setVisibleCount(9); }}
              className="pl-9"
            />
          </div>
        </FormField>

        <FormField label="Technology" htmlFor="technology-filter">
          <SelectInput id="technology-filter" value={technology} onChange={(event) => { setTechnology(event.target.value); setVisibleCount(9); }}>
            <option value="all">All technologies</option>
            {technologies.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </SelectInput>
        </FormField>

        <FormField label="Category" htmlFor="category-filter">
          <SelectInput id="category-filter" value={category} onChange={(event) => { setCategory(event.target.value); setVisibleCount(9); }}>
            <option value="all">All categories</option>
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </SelectInput>
        </FormField>

        <FormField label="Sort" htmlFor="projects-sort">
          <SelectInput id="projects-sort" value={sort} onChange={(event) => { setSort(event.target.value as "newest" | "oldest" | "title"); setVisibleCount(9); }}>
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="title">Title A–Z</option>
          </SelectInput>
        </FormField>
      </div>

      {visibleProjects.length === 0 ? (
        <EmptyState
          title="No projects found"
          description="Try a different search, category or technology filter."
        />
      ) : (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {displayedProjects.map((project) => (
            <article key={project._id} className="group overflow-hidden rounded-xl border border-line bg-surface transition-colors duration-300 hover:border-accent/50">
              <Link href={`/projects/${project.slug}`} className="block">
                <div className="relative aspect-[16/10] overflow-hidden bg-surface-raised">
                  {project.coverImage ? (
                    <Image
                      src={project.coverImage}
                      alt={`${project.title} cover`}
                      fill
                      unoptimized
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : null}
                </div>

                <div className="p-6">
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <h2 className="text-xl font-semibold text-charcoal transition-colors group-hover:text-accent">
                      {project.title}
                    </h2>
                    <ArrowUpRight size={20} className="shrink-0 text-muted transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent" />
                  </div>

                  <p className="mb-6 line-clamp-3 text-sm leading-7 text-muted">
                    {project.shortDescription}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {(project.technologies ?? []).slice(0, 5).map((item) => (
                      <span key={item} className="rounded-md border border-line px-3 py-1.5 text-xs text-muted">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
      )}

      {visibleProjects.length > displayedProjects.length ? (
        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={() => setVisibleCount((count) => count + 9)}
            className="rounded-full border border-line bg-surface px-6 py-3 text-sm font-semibold text-charcoal transition-colors hover:border-accent hover:text-accent"
          >
            Load more projects ({visibleProjects.length - displayedProjects.length} remaining)
          </button>
        </div>
      ) : null}
    </div>
  );
}
