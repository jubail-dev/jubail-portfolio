"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { skillSchema } from "@/lib/schemas";
import type { SkillFormValues, SkillRecord } from "@/lib/types";
import { createSkill, getApiErrorMessage, updateSkill } from "@/lib/api";
import { getValidToken } from "@/lib/auth";
import { notify } from "@/components/shared/toast";
import { FormField } from "@/components/shared/form-field";
import { SelectInput, TextInput } from "@/components/shared/fields";
import { FormPanel } from "@/components/admin/form-panel";

const categories = [
  "Frontend Development",
  "Backend Development",
  "UI/UX and Design",
  "Tools and Platforms",
] as const;

export function SkillForm({
  initial,
  onSaved,
  onCancel,
}: {
  initial: SkillRecord | null;
  onSaved: () => void;
  onCancel: () => void;
}) {
  const form = useForm<SkillFormValues>({
    resolver: zodResolver(skillSchema),
    defaultValues: initial ?? {
      name: "",
      category: "Frontend Development",
      icon: "",
      isActive: true,
      displayOrder: 0,
    },
  });

  async function onSubmit(values: SkillFormValues) {
    const token = getValidToken();

    if (!token) {
      notify.error("Your session is no longer valid.");
      return;
    }

    try {
      const payload = skillSchema.parse(values);

      if (initial) {
        await updateSkill(initial._id, payload, token);
        notify.success("Skill updated successfully.");
      } else {
        await createSkill(payload, token);
        notify.success("Skill created successfully.");
      }

      onSaved();
    } catch (error) {
      notify.error(getApiErrorMessage(error));
    }
  }

  return (
    <FormPanel
      title={initial ? "Edit Skill" : "Add Skill"}
      description="Only active skills appear on the public portfolio."
      onSubmit={form.handleSubmit(onSubmit)}
      onCancel={onCancel}
      busy={form.formState.isSubmitting}
      submitLabel={initial ? "Update Skill" : "Add Skill"}
    >
      <FormField label="Skill Name" htmlFor="name" required error={form.formState.errors.name?.message}>
        <TextInput
          id="name"
          invalid={Boolean(form.formState.errors.name)}
          {...form.register("name")}
        />
      </FormField>

      <FormField label="Category" htmlFor="category" required error={form.formState.errors.category?.message}>
        <SelectInput id="category" {...form.register("category")}>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </SelectInput>
      </FormField>

      <FormField label="Icon (optional)" htmlFor="icon" hint="Icon name or short identifier." error={form.formState.errors.icon?.message}>
        <TextInput id="icon" {...form.register("icon")} />
      </FormField>

      <div className="grid gap-6 sm:grid-cols-2">
        <FormField label="Display Order" htmlFor="displayOrder" error={form.formState.errors.displayOrder?.message}>
          <TextInput
            id="displayOrder"
            type="number"
            min={0}
            max={1000}
            {...form.register("displayOrder", { valueAsNumber: true })}
          />
        </FormField>

        <label className="flex items-center gap-3 self-end pb-3 text-sm text-foreground">
          <input
            type="checkbox"
            className="h-4 w-4 accent-accent"
            {...form.register("isActive")}
          />
          Active (visible publicly)
        </label>
      </div>
    </FormPanel>
  );
}
