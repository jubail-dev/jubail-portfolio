"use client";

import { useEffect, useState, type ChangeEvent } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { X } from "lucide-react";
import {
  projectFormSchema,
  toProjectInput,
  type ProjectFormInput,
} from "@/lib/form-schemas";
import {
  createProject,
  getAdminProjectById,
  getApiErrorMessage,
  updateProject,
  uploadProjectCover,
  uploadProjectScreenshots,
} from "@/lib/api";
import { getValidToken } from "@/lib/auth";
import type { ProjectRecord, UploadResult } from "@/lib/types";
import { notify } from "@/components/shared/toast";
import { FormField } from "@/components/shared/form-field";
import {
  SelectInput,
  TextareaInput,
  TextInput,
} from "@/components/shared/fields";
import { FormPanel } from "@/components/admin/form-panel";
import { LoadingState } from "@/components/shared/state-view";

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const ACCEPTED_IMAGES = ["image/jpeg", "image/png", "image/webp"];

function toFormValues(project: ProjectRecord): ProjectFormInput {
  return {
    title: project.title,
    slug: project.slug,
    shortDescription: project.shortDescription,
    description: project.description,
    coverImage: project.coverImage,
    screenshots: project.screenshots ?? [],
    coverImagePublicId: project.coverImagePublicId ?? "",
    screenshotsPublicIds: project.screenshotsPublicIds ?? [],
    technologies: (project.technologies ?? []).join("\n"),
    category: project.category,
    features: (project.features ?? []).join("\n"),
    challenges: project.challenges ?? "",
    solutions: project.solutions ?? "",
    futureImprovements: project.futureImprovements ?? "",
    liveUrl: project.liveUrl ?? "",
    clientGithubUrl: project.clientGithubUrl ?? "",
    serverGithubUrl: project.serverGithubUrl ?? "",
    status: project.status,
    isFeatured: project.isFeatured ?? false,
    featuredOrder: project.featuredOrder ?? null,
  };
}

const fileInputClass =
  "w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-foreground file:mr-4 file:border-0 file:bg-primary file:px-4 file:py-1.5 file:text-sm file:font-semibold file:text-white";

export function ProjectForm({ projectId }: { projectId?: string }) {
  const router = useRouter();

  const [ready, setReady] = useState(!projectId);
  const [uploading, setUploading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [loadAttempt, setLoadAttempt] = useState(0);

  const form = useForm<ProjectFormInput>({
    resolver: zodResolver(projectFormSchema),
    defaultValues: {
      title: "",
      slug: "",
      shortDescription: "",
      description: "",
      coverImage: "",
      screenshots: [],
      coverImagePublicId: "",
      screenshotsPublicIds: [],
      technologies: "",
      category: "",
      features: "",
      challenges: "",
      solutions: "",
      futureImprovements: "",
      liveUrl: "",
      clientGithubUrl: "",
      serverGithubUrl: "",
      status: "draft",
      isFeatured: false,
      featuredOrder: null,
    },
  });

  const isFeatured = useWatch({
    control: form.control,
    name: "isFeatured",
  });

  const coverImage = useWatch({
    control: form.control,
    name: "coverImage",
  });

  const screenshots =
    useWatch({
      control: form.control,
      name: "screenshots",
    }) ?? [];

  
  useEffect(() => {
    if (!projectId) {
      return;
    }

    let cancelled = false;

    async function loadProject(currentProjectId: string) {
      setReady(false);
      setLoadError(null);

      const token = getValidToken();

      if (!token) {
        setLoadError("Your session is no longer valid. Please log in again.");
        setReady(true);
        return;
      }

      try {
        const project = await getAdminProjectById(currentProjectId, token);

        if (!cancelled) {
          form.reset(toFormValues(project));
          setLoadError(null);
          setReady(true);
        }
      } catch (error) {
        if (!cancelled) {
          setLoadError(getApiErrorMessage(error));
          setReady(true);
        }
      }
    }

    void loadProject(projectId);

    return () => {
      cancelled = true;
    };
  }, [projectId, form, loadAttempt]);


  async function handleCoverUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    const token = getValidToken();

    if (!file || !token) {
      return;
    }

    if (
      !ACCEPTED_IMAGES.includes(file.type) ||
      file.size > MAX_FILE_SIZE
    ) {
      notify.error("Upload a JPG, PNG or WEBP image under 10 MB.");
      event.target.value = "";
      return;
    }

    const formData = new FormData();
    formData.append("image", file);

    setUploading(true);

    try {
      const result = await uploadProjectCover(formData, token);

      form.setValue("coverImage", result.url, {
        shouldValidate: true,
        shouldDirty: true,
      });

      form.setValue("coverImagePublicId", result.publicId, {
        shouldDirty: true,
      });

      notify.success("Cover image uploaded.");
    } catch (error) {
      notify.error(getApiErrorMessage(error));
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  }

  
async function handleScreenshotsUpload(
  event: ChangeEvent<HTMLInputElement>,
) {
  const files = Array.from(event.target.files ?? []);
  const token = getValidToken();

  if (files.length === 0 || !token) {
    return;
  }

  const currentScreenshots = form.getValues("screenshots") ?? [];
  const currentPublicIds =
    form.getValues("screenshotsPublicIds") ?? [];

  const remainingSlots = 10 - currentScreenshots.length;

  if (remainingSlots <= 0) {
    notify.error("You can upload a maximum of 10 screenshots.");
    event.target.value = "";
    return;
  }

  if (files.length > remainingSlots) {
    notify.error(
      `You can upload only ${remainingSlots} more screenshot(s).`,
    );
    event.target.value = "";
    return;
  }

  if (
    files.some(
      (file) =>
        !ACCEPTED_IMAGES.includes(file.type) ||
        file.size > MAX_FILE_SIZE,
    )
  ) {
    notify.error("All screenshots must be JPG, PNG or WEBP under 10 MB.");
    event.target.value = "";
    return;
  }

  const formData = new FormData();

  for (const file of files) {
    formData.append("images", file);
  }

  setUploading(true);

  try {
    const result = await uploadProjectScreenshots(formData, token);
    const uploaded = result.files ?? [];

    form.setValue(
      "screenshots",
      [
        ...currentScreenshots,
        ...uploaded.map((item: UploadResult) => item.url),
      ],
      {
        shouldValidate: true,
        shouldDirty: true,
      },
    );

    form.setValue(
      "screenshotsPublicIds",
      [
        ...currentPublicIds,
        ...uploaded.map((item: UploadResult) => item.publicId),
      ],
      { shouldDirty: true },
    );

    notify.success(`${uploaded.length} screenshot(s) uploaded.`);
  } catch (error) {
    notify.error(getApiErrorMessage(error));
  } finally {
    setUploading(false);
    event.target.value = "";
  }
}


  function removeCoverImage() {
    form.setValue("coverImage", "", {
      shouldValidate: true,
      shouldDirty: true,
    });

    form.setValue("coverImagePublicId", "", {
      shouldDirty: true,
    });

    notify.success("Cover image removed from the form.");
  }

  function removeScreenshot(index: number) {
    const currentScreenshots = form.getValues("screenshots") ?? [];
    const currentPublicIds =
      form.getValues("screenshotsPublicIds") ?? [];

    form.setValue(
      "screenshots",
      currentScreenshots.filter((_, currentIndex) => currentIndex !== index),
      {
        shouldValidate: true,
        shouldDirty: true,
      },
    );

    form.setValue(
      "screenshotsPublicIds",
      currentPublicIds.filter(
        (_, currentIndex) => currentIndex !== index,
      ),
      { shouldDirty: true },
    );

    notify.success("Screenshot removed from the form.");
  }

  async function onSubmit(values: ProjectFormInput) {
    const token = getValidToken();

    if (!token) {
      notify.error("Your session is no longer valid.");
      return;
    }

    try {
      const payload = toProjectInput(projectFormSchema.parse(values));

      if (projectId) {
        await updateProject(projectId, payload, token);
        notify.success("Project updated successfully.");
      } else {
        await createProject(payload, token);
        notify.success("Project created successfully.");
      }

      router.push("/admin/projects");
    } catch (error) {
      notify.error(getApiErrorMessage(error));
    }
  }

  if (!ready) {
    return <LoadingState label="Loading project..." />;
  }

  if (projectId && loadError) {
    return (
      <div className="rounded-xl border border-border bg-surface p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-destructive-soft text-destructive">
          <span className="text-xl font-semibold">!</span>
        </div>

        <h2 className="mt-4 text-lg font-semibold text-foreground">
          Unable to load project
        </h2>

        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-foreground-muted">
          {loadError}
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => setLoadAttempt((current) => current + 1)}
            className="rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-strong"
          >
            Try Again
          </button>

          <button
            type="button"
            onClick={() => router.push("/admin/projects")}
            className="rounded-lg border border-border px-5 py-2.5 text-sm font-semibold text-foreground transition hover:bg-surface-elevated"
          >
            Back to Projects
          </button>
        </div>
      </div>
    );
  }

  const featuredRegistration = form.register("isFeatured");

  return (
    <FormPanel
      title={projectId ? "Edit Project" : "Add Project"}
      description="Draft projects stay private. Only published projects can be featured."
      onSubmit={form.handleSubmit(onSubmit)}
      onCancel={() => router.push("/admin/projects")}
      busy={form.formState.isSubmitting || uploading}
      submitLabel={projectId ? "Update Project" : "Create Project"}
      wide
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <FormField
          label="Title"
          htmlFor="title"
          required
          error={form.formState.errors.title?.message}
        >
          <TextInput id="title" {...form.register("title")} />
        </FormField>

        <FormField
          label="Slug"
          htmlFor="slug"
          required
          hint="Unique URL identifier."
          error={form.formState.errors.slug?.message}
        >
          <TextInput id="slug" {...form.register("slug")} />
        </FormField>

        <FormField
          label="Category"
          htmlFor="category"
          required
          error={form.formState.errors.category?.message}
        >
          <TextInput id="category" {...form.register("category")} />
        </FormField>

        <FormField
          label="Status"
          htmlFor="status"
          required
          error={form.formState.errors.status?.message}
        >
          <SelectInput id="status" {...form.register("status")}>
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </SelectInput>
        </FormField>
      </div>

      <FormField
        label="Short Description"
        htmlFor="shortDescription"
        required
        error={form.formState.errors.shortDescription?.message}
      >
        <TextareaInput
          id="shortDescription"
          rows={3}
          {...form.register("shortDescription")}
        />
      </FormField>

      <FormField
        label="Full Description"
        htmlFor="description"
        required
        error={form.formState.errors.description?.message}
      >
        <TextareaInput
          id="description"
          rows={8}
          {...form.register("description")}
        />
      </FormField>

      <div className="grid gap-6 sm:grid-cols-2">
        <FormField
          label="Technologies"
          htmlFor="technologies"
          hint="One per line."
          required
          error={form.formState.errors.technologies?.message}
        >
          <TextareaInput
            id="technologies"
            rows={5}
            {...form.register("technologies")}
          />
        </FormField>

        <FormField
          label="Key Features"
          htmlFor="features"
          hint="One per line."
          error={form.formState.errors.features?.message}
        >
          <TextareaInput
            id="features"
            rows={5}
            {...form.register("features")}
          />
        </FormField>
      </div>

      <div className="grid gap-6 sm:grid-cols-3">
        <FormField
          label="Challenges"
          htmlFor="challenges"
          error={form.formState.errors.challenges?.message}
        >
          <TextareaInput
            id="challenges"
            rows={5}
            {...form.register("challenges")}
          />
        </FormField>

        <FormField
          label="Solutions"
          htmlFor="solutions"
          error={form.formState.errors.solutions?.message}
        >
          <TextareaInput
            id="solutions"
            rows={5}
            {...form.register("solutions")}
          />
        </FormField>

        <FormField
          label="Future Improvements"
          htmlFor="futureImprovements"
          error={form.formState.errors.futureImprovements?.message}
        >
          <TextareaInput
            id="futureImprovements"
            rows={5}
            {...form.register("futureImprovements")}
          />
        </FormField>
      </div>

      <div className="grid gap-6 sm:grid-cols-3">
        <FormField
          label="Live URL"
          htmlFor="liveUrl"
          error={form.formState.errors.liveUrl?.message}
        >
          <TextInput
            id="liveUrl"
            placeholder="https://..."
            {...form.register("liveUrl")}
          />
        </FormField>

        <FormField
          label="Client GitHub URL"
          htmlFor="clientGithubUrl"
          error={form.formState.errors.clientGithubUrl?.message}
        >
          <TextInput
            id="clientGithubUrl"
            placeholder="https://github.com/..."
            {...form.register("clientGithubUrl")}
          />
        </FormField>

        <FormField
          label="Server GitHub URL"
          htmlFor="serverGithubUrl"
          error={form.formState.errors.serverGithubUrl?.message}
        >
          <TextInput
            id="serverGithubUrl"
            placeholder="https://github.com/..."
            {...form.register("serverGithubUrl")}
          />
        </FormField>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <FormField
          label="Cover Image"
          htmlFor="coverImage"
          hint="JPG, PNG or WEBP, max 10 MB."
          error={form.formState.errors.coverImage?.message}
        >
          <div className="flex flex-col gap-4">
            <TextInput
              id="coverImage"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleCoverUpload}
              disabled={uploading}
              className={fileInputClass}
            />

            {coverImage ? (
              <div className="flex flex-wrap items-start gap-4 rounded-lg border border-border bg-surface-elevated p-3">
                <Image
                  src={coverImage}
                  alt="Project cover preview"
                  width={200}
                  height={130}
                  unoptimized
                  className="rounded-lg border border-border object-cover"
                />

                <button
                  type="button"
                  onClick={removeCoverImage}
                  disabled={uploading}
                  className="inline-flex items-center gap-2 rounded-lg border border-destructive/25 bg-destructive-soft px-3 py-2 text-xs font-semibold text-destructive transition hover:bg-destructive/15 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <X size={14} />
                  Remove image
                </button>
              </div>
            ) : null}
          </div>
        </FormField>

        <FormField
          label="Screenshots"
          htmlFor="screenshots"
          hint="Upload up to 10 screenshots in multiple uploads."
          error={form.formState.errors.screenshots?.message}
        >
          <div className="flex flex-col gap-4">
            <TextInput
              id="screenshots"
              type="file"
              multiple
              accept="image/jpeg,image/png,image/webp"
              onChange={handleScreenshotsUpload}
              disabled={uploading}
              className={fileInputClass}
            />

            {screenshots.length > 0 ? (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {screenshots.map((src, index) => (
                  <div
                    key={`${src}-${index}`}
                    className="overflow-hidden rounded-lg border border-border bg-surface-elevated p-2"
                  >
                    <Image
                      src={src}
                      alt={`Screenshot ${index + 1}`}
                      width={160}
                      height={110}
                      unoptimized
                      className="h-24 w-full rounded-md object-cover"
                    />

                    <button
                      type="button"
                      onClick={() => removeScreenshot(index)}
                      disabled={uploading}
                      className="mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-destructive/25 bg-destructive-soft px-2 py-1.5 text-xs font-semibold text-destructive transition hover:bg-destructive/15 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <X size={13} />
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </FormField>
      </div>

      {uploading ? (
        <p className="text-xs font-medium text-primary">
          Uploading files...
        </p>
      ) : null}

      <div className="grid gap-6 rounded-xl border border-border bg-surface-elevated p-5 sm:grid-cols-3">
        <label className="flex items-center gap-3 text-sm font-medium text-foreground">
          <input
            type="checkbox"
            className="h-4 w-4 accent-primary"
            {...featuredRegistration}
            onChange={(event) => {
              void featuredRegistration.onChange(event);

              if (!event.target.checked) {
                form.setValue("featuredOrder", null, {
                  shouldValidate: true,
                });
              }
            }}
          />
          Featured on homepage
        </label>

        <FormField
          label="Featured Order"
          htmlFor="featuredOrder"
          hint="1, 2 or 3 — only when featured."
          error={form.formState.errors.featuredOrder?.message}
        >
          <SelectInput
            id="featuredOrder"
            disabled={!isFeatured}
            {...form.register("featuredOrder", {
              setValueAs: (value: string) =>
                value === "" ? null : Number(value),
            })}
          >
            <option value="">No order</option>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
          </SelectInput>
        </FormField>

        <p className="self-center text-xs leading-6 text-foreground-muted sm:col-span-1">
          At most three published projects can be featured. An occupied
          order will be rejected by the server.
        </p>
      </div>
    </FormPanel>
  );
}