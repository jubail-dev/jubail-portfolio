"use client";

import { useState, type ChangeEvent } from "react";
import Image from "next/image";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { achievementSchema } from "@/lib/schemas";
import {
  createAchievement,
  getApiErrorMessage,
  updateAchievement,
  uploadCertificate,
} from "@/lib/api";
import { getValidToken } from "@/lib/auth";
import type { AchievementFormValues, AchievementRecord } from "@/lib/types";
import { notify } from "@/components/shared/toast";
import { FormField } from "@/components/shared/form-field";
import { TextareaInput, TextInput } from "@/components/shared/fields";
import { FormPanel } from "@/components/admin/form-panel";

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp", "application/pdf"];

export function AchievementForm({
  initial,
  onSaved,
  onCancel,
}: {
  initial: AchievementRecord | null;
  onSaved: () => void;
  onCancel: () => void;
}) {
  const [uploading, setUploading] = useState(false);

  const form = useForm<AchievementFormValues>({
    resolver: zodResolver(achievementSchema),
    defaultValues: initial ?? {
      title: "",
      issuingOrganization: "",
      date: "",
      description: "",
      certificateImage: "",
      certificatePublicId: "",
      certificateResourceType: "image",
      certificateLink: "",
      displayOrder: 0,
      isActive: true,
    },
  });

  async function handleUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    const token = getValidToken();

    if (!file || !token) {
      return;
    }

    if (!ACCEPTED_TYPES.includes(file.type)) {
      notify.error("Only JPG, PNG, WEBP and PDF files are allowed.");
      event.target.value = "";
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      notify.error("File size cannot exceed 10 MB.");
      event.target.value = "";
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    setUploading(true);

    try {
      const result = await uploadCertificate(formData, token);

      form.setValue("certificateImage", result.url, { shouldValidate: true });
      form.setValue("certificatePublicId", result.publicId, { shouldValidate: true });
      form.setValue("certificateResourceType", result.resourceType === "raw" ? "raw" : "image", {
        shouldValidate: true,
      });

      notify.success("Certificate uploaded successfully.");
    } catch (error) {
      notify.error(getApiErrorMessage(error));
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  }

  async function onSubmit(values: AchievementFormValues) {
    const token = getValidToken();

    if (!token) {
      notify.error("Your session is no longer valid.");
      return;
    }

    try {
      const payload = achievementSchema.parse(values);

      if (initial) {
        await updateAchievement(initial._id, payload, token);
        notify.success("Achievement updated successfully.");
      } else {
        await createAchievement(payload, token);
        notify.success("Achievement created successfully.");
      }

      onSaved();
    } catch (error) {
      notify.error(getApiErrorMessage(error));
    }
  }

  const certificateImage = useWatch({
    control: form.control,
    name: "certificateImage",
  });
  const certificateResourceType = useWatch({
    control: form.control,
    name: "certificateResourceType",
  });

  return (
    <FormPanel
      title={initial ? "Edit Achievement" : "Add Achievement"}
      onSubmit={form.handleSubmit(onSubmit)}
      onCancel={onCancel}
      busy={form.formState.isSubmitting || uploading}
      submitLabel={initial ? "Update Achievement" : "Add Achievement"}
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <FormField label="Title" htmlFor="title" required error={form.formState.errors.title?.message}>
          <TextInput id="title" {...form.register("title")} />
        </FormField>

        <FormField label="Issuing Organization" htmlFor="issuingOrganization" required error={form.formState.errors.issuingOrganization?.message}>
          <TextInput id="issuingOrganization" {...form.register("issuingOrganization")} />
        </FormField>

        <FormField label="Date" htmlFor="date" required error={form.formState.errors.date?.message}>
          <TextInput id="date" placeholder="2024" {...form.register("date")} />
        </FormField>

        <FormField label="Display Order" htmlFor="displayOrder" error={form.formState.errors.displayOrder?.message}>
          <TextInput id="displayOrder" type="number" min={0} max={1000} {...form.register("displayOrder", { valueAsNumber: true })} />
        </FormField>
      </div>

      <FormField label="Description" htmlFor="description" error={form.formState.errors.description?.message}>
        <TextareaInput id="description" rows={4} {...form.register("description")} />
      </FormField>

      <FormField
        label="Certificate"
        htmlFor="certificate"
        hint="JPG, PNG, WEBP or PDF, up to 10 MB."
        error={form.formState.errors.certificateImage?.message}
      >
        <div className="flex flex-col gap-4">
          <TextInput
            id="certificate"
            type="file"
            accept="image/jpeg,image/png,image/webp,application/pdf"
            onChange={handleUpload}
            disabled={uploading}
            className="file:mr-4 file:border-0 file:bg-accent file:px-4 file:py-1.5 file:text-sm file:font-semibold file:text-white"
          />

          {uploading ? <p className="text-xs text-accent-bright">Uploading certificate...</p> : null}

          {certificateImage && certificateResourceType !== "raw" ? (
            <Image
              src={certificateImage}
              alt="Certificate preview"
              width={160}
              height={110}
              unoptimized
              className="rounded-lg border border-line object-cover"
            />
          ) : null}

          {certificateImage && certificateResourceType === "raw" ? (
            <a
              href={certificateImage}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-accent hover:underline"
            >
              View uploaded PDF certificate
            </a>
          ) : null}
        </div>
      </FormField>

      <FormField label="External Certificate Link" htmlFor="certificateLink" error={form.formState.errors.certificateLink?.message}>
        <TextInput id="certificateLink" placeholder="https://..." {...form.register("certificateLink")} />
      </FormField>

      <label className="flex items-center gap-3 text-sm text-charcoal">
        <input type="checkbox" className="h-4 w-4 accent-accent" {...form.register("isActive")} />
        Active (visible publicly)
      </label>
    </FormPanel>
  );
}
