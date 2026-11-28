import type { z } from "zod";
import type {
  achievementSchema,
  contactMessageSchema,
  educationSchema,
  experienceSchema,
  featuredProjectSchema,
  profileSchema,
  projectSchema,
  siteSettingsSchema,
  skillSchema,
} from "./schemas";

export type ContactMessageInput = z.input<typeof contactMessageSchema>;
export type ProjectInput = z.input<typeof projectSchema>;
export type ProjectValues = z.output<typeof projectSchema>;
export type FeaturedProjectInput = z.output<typeof featuredProjectSchema>;
export type ProfileInput = z.output<typeof profileSchema>;
export type SkillInput = z.output<typeof skillSchema>;
export type EducationInput = z.output<typeof educationSchema>;
export type ExperienceInput = z.output<typeof experienceSchema>;
export type AchievementInput = z.output<typeof achievementSchema>;
export type SiteSettingsInput = z.output<typeof siteSettingsSchema>;

/** Form values use schema input types because Zod defaults are optional on input. */
export type SkillFormValues = z.input<typeof skillSchema>;
export type EducationFormValues = z.input<typeof educationSchema>;
export type ExperienceFormValues = z.input<typeof experienceSchema>;
export type AchievementFormValues = z.input<typeof achievementSchema>;
export type ProfileFormValues = z.input<typeof profileSchema>;
export type SiteSettingsFormValues = z.input<typeof siteSettingsSchema>;

type WithRecordMeta = {
  _id: string;
  createdAt: string;
  updatedAt: string;
};

export type ProjectRecord = ProjectValues & WithRecordMeta;
export type SkillRecord = SkillInput & WithRecordMeta;
export type EducationRecord = EducationInput & WithRecordMeta;
export type ExperienceRecord = ExperienceInput & WithRecordMeta;
export type AchievementRecord = AchievementInput & WithRecordMeta;
export type SiteSettingsRecord = SiteSettingsInput & {
  _id?: string;
  settingsKey?: string;
  createdAt?: string;
  updatedAt?: string;
};

export interface SocialLinks {
  github?: string;
  linkedin?: string;
  facebook?: string;
  twitter?: string;
}

/** Public profile fields are optional because the API can return null or partial data. */
export interface PublicProfile {
  fullName?: string;
  professionalDesignation?: string;
  profilePhoto?: string;
  profilePhotoPublicId?: string;
  heroIntroduction?: string;
  aboutMeDescription?: string;
  professionalAvailability?: string;
  email?: string;
  phoneNumber?: string;
  whatsappNumber?: string;
  socialLinks?: SocialLinks;
  resumePDF?: string;
  resumePDFPublicId?: string;
  resumePDFResourceType?: "raw";
  createdAt?: string;
  updatedAt?: string;
}

export interface ContactMessage extends WithRecordMeta {
  fullName: string;
  email: string;
  subject: string;
  message: string;
  isRead: boolean;
}

export interface MessagePagination {
  currentPage: number;
  limit: number;
  totalMessages: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface MessageListResponse {
  messages: ContactMessage[];
  pagination: MessagePagination;
}

export interface MostViewedProject {
  _id: string;
  title: string;
  slug: string;
  totalViews: number;
}

export interface AdminAnalytics {
  totalWebsiteVisits: number;
  totalProjectViews: number;
  totalResumeDownloads: number;
  totalContactSubmissions: number;
  mostViewedProjects: MostViewedProject[];
}

export interface UploadResult {
  url: string;
  publicId: string;
  format?: string;
  width?: number;
  height?: number;
  bytes?: number;
  resourceType?: string;
  totalUploaded?: number;
  files?: UploadResult[];
}
