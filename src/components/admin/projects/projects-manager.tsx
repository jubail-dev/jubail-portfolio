
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Plus, Search } from "lucide-react";
import {
  deleteProject,
  getAdminProjects,
  getApiErrorMessage,
  updateFeaturedProject,
  updateProject,
} from "@/lib/api";
import { getValidToken } from "@/lib/auth";
import type { ProjectRecord } from "@/lib/types";
import { Button } from "@/components/shared/button";
import { Badge } from "@/components/shared/badge";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { TextInput, SelectInput } from "@/components/shared/fields";
import { FormField } from "@/components/shared/form-field";
import {
  EmptyState,
  ErrorState,
  LoadingState,
} from "@/components/shared/state-view";
import { notify } from "@/components/shared/toast";
import { AdminPageHeader } from "@/components/admin/admin-page-header";

type ListState =
  | { status: "loading" }
  | { status: "ready"; items: ProjectRecord[] }
  | { status: "error"; message: string };

type StatusFilter = "all" | "draft" | "published";
type FeaturedFilter = "all" | "featured" | "standard";
type SortOrder = "newest" | "oldest" | "title";

export function ProjectsManager() {
  const [state, setState] = useState<ListState>({ status: "loading" });
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [featuredFilter, setFeaturedFilter] =
    useState<FeaturedFilter>("all");
  const [sort, setSort] = useState<SortOrder>("newest");
  const [deleting, setDeleting] = useState<ProjectRecord | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const token = getValidToken();

    if (!token) {
      queueMicrotask(() =>
        setState({
          status: "error",
          message: "Your session is no longer valid. Please log in again.",
        }),
      );
      return;
    }

    let cancelled = false;

    async function load(activeToken: string) {
      try {
        const items = await getAdminProjects(activeToken);

        if (!cancelled) {
          setState({ status: "ready", items });
        }
      } catch (error) {
        if (!cancelled) {
          setState({
            status: "error",
            message: getApiErrorMessage(error),
          });
        }
      }
    }

    void load(token);

    return () => {
      cancelled = true;
    };
  }, [reloadKey]);

  function reload() {
    setState({ status: "loading" });
    setReloadKey((current) => current + 1);
  }

  async function toggleStatus(project: ProjectRecord) {
    const token = getValidToken();

    if (!token) {
      notify.error("Your session is no longer valid.");
      return;
    }

    const nextStatus =
      project.status === "published" ? "draft" : "published";

    setBusyId(project._id);

    try {
      await updateProject(
        project._id,
        { ...project, status: nextStatus },
        token,
      );

      notify.success(
        nextStatus === "published"
          ? "Project published."
          : "Project moved to drafts.",
      );

      reload();
    } catch (error) {
      notify.error(getApiErrorMessage(error));
    } finally {
      setBusyId(null);
    }
  }

  async function changeFeatured(
    project: ProjectRecord,
    nextFeatured: boolean,
    order: number | null,
  ) {
    const token = getValidToken();

    if (!token) {
      notify.error("Your session is no longer valid.");
      return;
    }

    if (nextFeatured && state.status === "ready") {
      const featuredProjects = state.items.filter(
        (item) => item.isFeatured,
      );
      const featuredCount = featuredProjects.length;

      if (!project.isFeatured && featuredCount >= 3) {
        notify.error(
          "Only three projects can be featured. Unfeature one first.",
        );
        return;
      }

      if (
        order !== null &&
        featuredProjects.some(
          (item) =>
            item._id !== project._id &&
            item.featuredOrder === order,
        )
      ) {
        notify.error("That featured position is already occupied.");
        return;
      }
    }

    setBusyId(project._id);

    try {
      await updateFeaturedProject(
        project._id,
        {
          isFeatured: nextFeatured,
          featuredOrder: nextFeatured ? order : null,
        },
        token,
      );

      notify.success(
        nextFeatured
          ? "Project featured."
          : "Project removed from featured.",
      );

      reload();
    } catch (error) {
      notify.error(getApiErrorMessage(error));
    } finally {
      setBusyId(null);
    }
  }

  async function confirmDelete() {
    if (!deleting) {
      return;
    }

    const token = getValidToken();

    if (!token) {
      notify.error("Your session is no longer valid.");
      return;
    }

    setBusyId(deleting._id);

    try {
      await deleteProject(deleting._id, token);
      notify.success("Project and its images deleted successfully.");
      setDeleting(null);
      reload();
    } catch (error) {
      notify.error(getApiErrorMessage(error));
    } finally {
      setBusyId(null);
    }
  }

  const items = state.status === "ready" ? state.items : [];

  const visibleProjects = items
    .filter((project) => {
      const matchesSearch = project.title
        .toLowerCase()
        .includes(search.trim().toLowerCase());

      const matchesStatus =
        statusFilter === "all" || project.status === statusFilter;

      const matchesFeatured =
        featuredFilter === "all" ||
        (featuredFilter === "featured"
          ? project.isFeatured
          : !project.isFeatured);

      return matchesSearch && matchesStatus && matchesFeatured;
    })
    .sort((a, b) => {
      if (sort === "title") {
        return a.title.localeCompare(b.title);
      }

      const first = new Date(a.createdAt ?? 0).getTime();
      const second = new Date(b.createdAt ?? 0).getTime();

      return sort === "oldest" ? first - second : second - first;
    });

  const featuredCount = items.filter(
    (project) => project.isFeatured,
  ).length;

  const availableOrder = [1, 2, 3].find(
    (order) =>
      !items.some(
        (project) =>
          project.isFeatured && project.featuredOrder === order,
      ),
  );

  return (
    <div>
      <AdminPageHeader
        title="Projects"
        description={`${featuredCount} of 3 featured slots in use. Only published projects can be featured.`}
        action={
          <Link
            href="/admin/projects/add"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-strong"
          >
            <Plus size={16} />
            Add Project
          </Link>
        }
      />

      {state.status === "loading" ? (
        <LoadingState label="Loading projects..." />
      ) : null}

      {state.status === "error" ? (
        <ErrorState message={state.message} onRetry={reload} />
      ) : null}

      {state.status === "ready" ? (
        <>
          <div className="mb-6 grid gap-4 rounded-xl border border-border bg-surface p-5 sm:grid-cols-2 lg:grid-cols-4">
            <FormField label="Search" htmlFor="project-search">
              <div className="relative">
                <Search
                  size={16}
                  className="absolute top-1/2 left-3 -translate-y-1/2 text-foreground-muted"
                />
                <TextInput
                  id="project-search"
                  placeholder="Search by title..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  className="pl-9"
                />
              </div>
            </FormField>

            <FormField label="Status" htmlFor="status-filter">
              <SelectInput
                id="status-filter"
                value={statusFilter}
                onChange={(event) =>
                  setStatusFilter(event.target.value as StatusFilter)
                }
              >
                <option value="all">All</option>
                <option value="published">Published</option>
                <option value="draft">Draft</option>
              </SelectInput>
            </FormField>

            <FormField label="Featured" htmlFor="featured-filter">
              <SelectInput
                id="featured-filter"
                value={featuredFilter}
                onChange={(event) =>
                  setFeaturedFilter(event.target.value as FeaturedFilter)
                }
              >
                <option value="all">All</option>
                <option value="featured">Featured</option>
                <option value="standard">Not featured</option>
              </SelectInput>
            </FormField>

            <FormField label="Sort" htmlFor="sort-order">
              <SelectInput
                id="sort-order"
                value={sort}
                onChange={(event) =>
                  setSort(event.target.value as SortOrder)
                }
              >
                <option value="newest">Newest first</option>
                <option value="oldest">Oldest first</option>
                <option value="title">Title A–Z</option>
              </SelectInput>
            </FormField>
          </div>

          {visibleProjects.length === 0 ? (
            <EmptyState
              title="No matching projects"
              description="Try different filters or create a new project."
            />
          ) : (
            <div className="flex flex-col gap-4">
              {visibleProjects.map((project) => (
                <article
                  key={project._id}
                  className="flex flex-col gap-5 rounded-xl border border-border bg-surface p-5 sm:flex-row sm:items-center"
                >
                  <div className="relative h-24 w-full shrink-0 overflow-hidden rounded-lg border border-border bg-surface-elevated sm:w-40">
                    {project.coverImage ? (
                      <Image
                        src={project.coverImage}
                        alt={`${project.title} cover`}
                        fill
                        unoptimized
                        sizes="160px"
                        className="object-cover"
                      />
                    ) : null}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-base font-semibold text-foreground">
                        {project.title}
                      </h2>

                      <Badge
                        tone={
                          project.status === "published"
                            ? "success"
                            : "warning"
                        }
                      >
                        {project.status}
                      </Badge>

                      {project.isFeatured ? (
                        <Badge tone="accent">
                          Featured #{project.featuredOrder}
                        </Badge>
                      ) : null}
                    </div>

                    <p className="mt-2 line-clamp-2 text-sm text-foreground-muted">
                      {project.shortDescription}
                    </p>

                    <p className="mt-2 text-xs text-foreground-muted">
                      {project.category}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 sm:justify-end">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => toggleStatus(project)}
                      disabled={busyId === project._id}
                    >
                      {project.status === "published"
                        ? "Unpublish"
                        : "Publish"}
                    </Button>

                    <Button
                      variant={project.isFeatured ? "secondary" : "ghost"}
                      size="sm"
                      disabled={
                        busyId === project._id ||
                        (!project.isFeatured &&
                          (project.status !== "published" ||
                            featuredCount >= 3))
                      }
                      onClick={() =>
                        changeFeatured(
                          project,
                          !project.isFeatured,
                          project.isFeatured
                            ? null
                            : (availableOrder ?? null),
                        )
                      }
                    >
                      {project.isFeatured ? "Unfeature" : "Feature"}
                    </Button>

                    <Link
                      href={`/admin/projects/${project._id}/edit`}
                      className="inline-flex items-center rounded-full border border-border px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-accent hover:text-primary-strong"
                    >
                      Edit
                    </Link>

                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => setDeleting(project)}
                      disabled={busyId === project._id}
                    >
                      Delete
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </>
      ) : null}

      <ConfirmDialog
        open={deleting !== null}
        title="Delete project?"
        description={`"${deleting?.title ?? ""}" and its Cloudinary images will be removed. This cannot be undone.`}
        confirmLabel="Delete Project"
        busy={busyId !== null}
        onCancel={() => setDeleting(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
