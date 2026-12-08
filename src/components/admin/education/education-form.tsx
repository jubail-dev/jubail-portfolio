"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  educationFormSchema,
  joinLines,
  toEducationInput,
  type EducationFormInput,
} from "@/lib/form-schemas";
import {
  createEducation,
  getApiErrorMessage,
  updateEducation,
} from "@/lib/api";
import { getValidToken } from "@/lib/auth";
import type { EducationRecord } from "@/lib/types";
import { notify } from "@/components/shared/toast";
import { FormField } from "@/components/shared/form-field";
import { TextareaInput, TextInput } from "@/components/shared/fields";
import { FormPanel } from "@/components/admin/form-panel";

export function EducationForm({
  initial,
  onSaved,
  onCancel,
}: {
  initial: EducationRecord | null;
  onSaved: () => void;
  onCancel: () => void;
}) {
  const form = useForm<EducationFormInput>({
    resolver: zodResolver(educationFormSchema),
    defaultValues: initial
      ? {
          ...initial,
          academicAchievements: joinLines(initial.academicAchievements),
        }
      : {
          institutionName: "",
          degreeProgram: "",
          departmentSubject: "",
          studyDuration: "",
          currentStatus: "",
          academicAchievements: "",
          displayOrder: 0,
          isActive: true,
        },
  });

  async function onSubmit(values: EducationFormInput) {
    const token = getValidToken();

    if (!token) {
      notify.error("Your session is no longer valid.");
      return;
    }

    try {
      const payload = toEducationInput(educationFormSchema.parse(values));

      if (initial) {
        await updateEducation(initial._id, payload, token);
        notify.success("Education entry updated successfully.");
      } else {
        await createEducation(payload, token);
        notify.success("Education entry created successfully.");
      }

      onSaved();
    } catch (error) {
      notify.error(getApiErrorMessage(error));
    }
  }

  return (
    <FormPanel
      title={initial ? "Edit Education" : "Add Education"}
      onSubmit={form.handleSubmit(onSubmit)}
      onCancel={onCancel}
      busy={form.formState.isSubmitting}
      submitLabel={initial ? "Update Entry" : "Add Entry"}
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <FormField label="Institution" htmlFor="institutionName" required error={form.formState.errors.institutionName?.message}>
          <TextInput id="institutionName" {...form.register("institutionName")} />
        </FormField>

        <FormField label="Degree / Program" htmlFor="degreeProgram" required error={form.formState.errors.degreeProgram?.message}>
          <TextInput id="degreeProgram" {...form.register("degreeProgram")} />
        </FormField>

        <FormField label="Department / Subject" htmlFor="departmentSubject" required error={form.formState.errors.departmentSubject?.message}>
          <TextInput id="departmentSubject" {...form.register("departmentSubject")} />
        </FormField>

        <FormField label="Study Duration" htmlFor="studyDuration" required error={form.formState.errors.studyDuration?.message}>
          <TextInput id="studyDuration" placeholder="2020 — 2024" {...form.register("studyDuration")} />
        </FormField>

        <FormField label="Current Status" htmlFor="currentStatus" required error={form.formState.errors.currentStatus?.message}>
          <TextInput id="currentStatus" placeholder="Completed" {...form.register("currentStatus")} />
        </FormField>

        <FormField label="Display Order" htmlFor="displayOrder" error={form.formState.errors.displayOrder?.message}>
          <TextInput id="displayOrder" type="number" min={0} max={1000} {...form.register("displayOrder", { valueAsNumber: true })} />
        </FormField>
      </div>

      <FormField
        label="Academic Achievements"
        htmlFor="academicAchievements"
        hint="One achievement per line."
        error={form.formState.errors.academicAchievements?.message}
      >
        <TextareaInput id="academicAchievements" rows={4} {...form.register("academicAchievements")} />
      </FormField>

      <label className="flex items-center gap-3 text-sm text-foreground">
        <input type="checkbox" className="h-4 w-4 accent-accent" {...form.register("isActive")} />
        Active (visible publicly)
      </label>
    </FormPanel>
  );
}
