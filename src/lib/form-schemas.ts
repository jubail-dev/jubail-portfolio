import { z } from "zod";
import {
  educationSchema,
  experienceSchema,
  projectSchema,
} from "./schemas";
import type { EducationInput, ExperienceInput, ProjectInput } from "./types";

/** Textarea values are split into the string arrays the backend expects. */
export function splitLines(value: string): string[] {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
}

export function joinLines(values: string[] | undefined): string {
  return (values ?? []).join("\n");
}

// Zod 4 refuses to overwrite keys on refined schemas with either extend() or
// safeExtend() at the type level when the field type changes (array -> textarea
// string). Rebuild the shape and reapply the original checks verbatim so no
// validation or refinement is lost.
function withOriginalChecks<Base extends z.ZodObject<z.ZodRawShape>>(
  original: z.ZodObject<z.ZodRawShape>,
  base: Base,
): Base {
  return (original.def.checks ?? []).reduce(
    (current, check) => current.check(check as never),
    base,
  );
}

const projectFormBase = z.object({
  ...projectSchema.shape,
  technologies: z.string().min(1, "Add at least one technology."),
  features: z.string(),
});

const educationFormBase = z.object({
  ...educationSchema.shape,
  academicAchievements: z.string(),
});

const experienceFormBase = z.object({
  ...experienceSchema.shape,
  responsibilities: z.string().min(1, "Add at least one responsibility."),
  achievements: z.string(),
  technologies: z.string(),
});

export const projectFormSchema = withOriginalChecks(
  projectSchema,
  projectFormBase,
);
export const educationFormSchema = withOriginalChecks(
  educationSchema,
  educationFormBase,
);
export const experienceFormSchema = withOriginalChecks(
  experienceSchema,
  experienceFormBase,
);

export type ProjectFormValues = z.infer<typeof projectFormSchema>;
export type EducationFormValues = z.infer<typeof educationFormSchema>;
export type ExperienceFormValues = z.infer<typeof experienceFormSchema>;
export type ProjectFormInput = z.input<typeof projectFormSchema>;
export type EducationFormInput = z.input<typeof educationFormSchema>;
export type ExperienceFormInput = z.input<typeof experienceFormSchema>;

export function toProjectInput(values: ProjectFormValues): ProjectInput {
  return {
    ...values,
    technologies: splitLines(values.technologies),
    features: splitLines(values.features),
  };
}

export function toEducationInput(values: EducationFormValues): EducationInput {
  return {
    ...values,
    academicAchievements: splitLines(values.academicAchievements),
  };
}

export function toExperienceInput(values: ExperienceFormValues): ExperienceInput {
  return {
    ...values,
    responsibilities: splitLines(values.responsibilities),
    achievements: splitLines(values.achievements),
    technologies: splitLines(values.technologies),
  };
}
