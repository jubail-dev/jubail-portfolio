"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  experienceFormSchema,
  joinLines,
  toExperienceInput,
  type ExperienceFormInput,
} from "@/lib/form-schemas";
import {
  createExperience,
  getApiErrorMessage,
  updateExperience,
} from "@/lib/api";
import { getValidToken } from "@/lib/auth";
import type { ExperienceRecord } from "@/lib/types";
import { notify } from "@/components/shared/toast";
import { FormField } from "@/components/shared/form-field";
import { SelectInput, TextareaInput, TextInput } from "@/components/shared/fields";
import { FormPanel } from "@/components/admin/form-panel";

const employmentTypes = [
  "Full-time",
  "Part-time",
  "Internship",
  "Freelance",
  "Contract",
  "Self-employed",
  "Development Experience",
] as const;

export function ExperienceForm({
  initial,
  onSaved,
  onCancel,
}: {
  initial: ExperienceRecord | null;
  onSaved: () => void;
  onCancel: () => void;
}) {
  const form = useForm<ExperienceFormInput>({
    resolver: zodResolver(experienceFormSchema),
    defaultValues: initial
      ? {
          companyName: initial.companyName,
          jobTitle: initial.jobTitle,
          employmentType: initial.employmentType,
          duration: initial.duration,
          responsibilities: joinLines(initial.responsibilities),
          achievements: joinLines(initial.achievements),
          technologies: joinLines(initial.technologies),
          displayOrder: initial.displayOrder,
          isActive: initial.isActive,
        }
      : {
          companyName: "",
          jobTitle: "",
          employmentType: "Full-time",
          duration: "",
          responsibilities: "",
          achievements: "",
          technologies: "",
          displayOrder: 0,
          isActive: true,
        },
  });

  async function onSubmit(values: ExperienceFormInput) {
    const token = getValidToken();

    if (!token) {
      notify.error("Your session is no longer valid.");
      return;
    }

    try {
      const payload = toExperienceInput(experienceFormSchema.parse(values));

      if (initial) {
        await updateExperience(initial._id, payload, token);
        notify.success("Experience entry updated successfully.");
      } else {
        await createExperience(payload, token);
        notify.success("Experience entry created successfully.");
      }

      onSaved();
    } catch (error) {
      notify.error(getApiErrorMessage(error));
    }
  }

  return (
    <FormPanel
      title={initial ? "Edit Experience" : "Add Experience"}
      onSubmit={form.handleSubmit(onSubmit)}
      onCancel={onCancel}
      busy={form.formState.isSubmitting}
      submitLabel={initial ? "Update Entry" : "Add Entry"}
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <FormField label="Company / Organization" htmlFor="companyName" required error={form.formState.errors.companyName?.message}>
          <TextInput id="companyName" {...form.register("companyName")} />
        </FormField>

        <FormField label="Job Title" htmlFor="jobTitle" required error={form.formState.errors.jobTitle?.message}>
          <TextInput id="jobTitle" {...form.register("jobTitle")} />
        </FormField>

        <FormField label="Employment Type" htmlFor="employmentType" required error={form.formState.errors.employmentType?.message}>
          <SelectInput id="employmentType" {...form.register("employmentType")}>
            {employmentTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </SelectInput>
        </FormField>

        <FormField label="Duration" htmlFor="duration" required error={form.formState.errors.duration?.message}>
          <TextInput id="duration" placeholder="2023 — Present" {...form.register("duration")} />
        </FormField>

        <FormField label="Display Order" htmlFor="displayOrder" error={form.formState.errors.displayOrder?.message}>
          <TextInput id="displayOrder" type="number" min={0} max={1000} {...form.register("displayOrder", { valueAsNumber: true })} />
        </FormField>
      </div>

      <FormField label="Responsibilities" htmlFor="responsibilities" hint="One per line." required error={form.formState.errors.responsibilities?.message}>
        <TextareaInput id="responsibilities" rows={5} {...form.register("responsibilities")} />
      </FormField>

      <FormField label="Achievements" htmlFor="achievements" hint="One per line." error={form.formState.errors.achievements?.message}>
        <TextareaInput id="achievements" rows={4} {...form.register("achievements")} />
      </FormField>

      <FormField label="Technologies" htmlFor="technologies" hint="One per line." error={form.formState.errors.technologies?.message}>
        <TextareaInput id="technologies" rows={3} {...form.register("technologies")} />
      </FormField>

      <label className="flex items-center gap-3 text-sm text-foreground">
        <input type="checkbox" className="h-4 w-4 accent-accent" {...form.register("isActive")} />
        Active (visible publicly)
      </label>
    </FormPanel>
  );
}
