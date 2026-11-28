import {
  getFeaturedProjects,
  getProfile,
  getPublicAchievements,
  getPublicEducation,
  getPublicExperience,
  getPublicSettings,
  getPublicSkills,
  getPublishedProjectBySlug,
  getPublishedProjects,
} from "./api";
import type {
  AchievementRecord,
  EducationRecord,
  ExperienceRecord,
  ProjectRecord,
  PublicProfile,
  SiteSettingsRecord,
  SkillRecord,
} from "./types";

/** Public data is best-effort: a failed API must never break the website. */
export async function safeProfile(): Promise<PublicProfile | null> {
  try {
    return await getProfile();
  } catch {
    return null;
  }
}

export async function safeSettings(): Promise<SiteSettingsRecord | null> {
  try {
    return await getPublicSettings();
  } catch {
    return null;
  }
}

export async function safeSkills(): Promise<SkillRecord[]> {
  try {
    return await getPublicSkills();
  } catch {
    return [];
  }
}

export async function safeEducation(): Promise<EducationRecord[]> {
  try {
    return await getPublicEducation();
  } catch {
    return [];
  }
}

export async function safeExperience(): Promise<ExperienceRecord[]> {
  try {
    return await getPublicExperience();
  } catch {
    return [];
  }
}

export async function safeAchievements(): Promise<AchievementRecord[]> {
  try {
    return await getPublicAchievements();
  } catch {
    return [];
  }
}

export async function safeFeaturedProjects(): Promise<ProjectRecord[]> {
  try {
    const projects = await getFeaturedProjects();

    return projects.slice(0, 3);
  } catch {
    return [];
  }
}

export async function safePublishedProjects(): Promise<ProjectRecord[]> {
  try {
    return await getPublishedProjects();
  } catch {
    return [];
  }
}

export async function safeProjectBySlug(
  slug: string,
): Promise<ProjectRecord | null> {
  try {
    return await getPublishedProjectBySlug(slug);
  } catch {
    return null;
  }
}
