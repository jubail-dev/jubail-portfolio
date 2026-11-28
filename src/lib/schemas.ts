import { z } from "zod";

const httpUrl = z.string().trim().url({ protocol: /^https?$/ });
const urlOrEmpty = z.union([httpUrl, z.literal("")]);

export const adminLoginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1),
});

export const contactMessageSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(80, "Name cannot exceed 80 characters."),
  email: z
    .string()
    .trim()
    .email("Please provide a valid email address.")
    .max(254, "Email is too long.")
    .transform((value) => value.toLowerCase()),
  subject: z
    .string()
    .trim()
    .min(3, "Subject must be at least 3 characters.")
    .max(120, "Subject cannot exceed 120 characters."),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters.")
    .max(3000, "Message cannot exceed 3000 characters."),
  website: z.string().optional(),
});

export const projectSchema = z
  .object({
    title: z.string().trim().min(2).max(100),
    slug: z.string().trim().min(2).max(120),
    shortDescription: z.string().trim().min(10).max(250),
    description: z.string().trim().min(20).max(10000),
    coverImage: httpUrl,
    screenshots: z.array(httpUrl).default([]),
    coverImagePublicId: z.string().optional().default(""),
    screenshotsPublicIds: z.array(z.string()).default([]),
    technologies: z.array(z.string().trim().min(1)).min(1),
    category: z.string().trim().min(2).max(50),
    features: z.array(z.string().trim().min(1)).default([]),
    challenges: z.string().trim().max(3000).default(""),
    solutions: z.string().trim().max(3000).default(""),
    futureImprovements: z.string().trim().max(3000).default(""),
    liveUrl: urlOrEmpty.default(""),
    clientGithubUrl: urlOrEmpty.default(""),
    serverGithubUrl: urlOrEmpty.default(""),
    status: z.enum(["draft", "published"]).default("draft"),
    isFeatured: z.boolean().default(false),
    featuredOrder: z.number().int().min(1).max(3).nullable().default(null),
  })
  .superRefine((data, context) => {
    if (data.isFeatured && data.status !== "published") {
      context.addIssue({
        code: "custom",
        path: ["status"],
        message: "Only published projects can be featured.",
      });
    }

    if (data.isFeatured && data.featuredOrder === null) {
      context.addIssue({
        code: "custom",
        path: ["featuredOrder"],
        message: "Featured projects must have an order.",
      });
    }

    if (!data.isFeatured && data.featuredOrder !== null) {
      context.addIssue({
        code: "custom",
        path: ["featuredOrder"],
        message: "Non-featured projects cannot have a featured order.",
      });
    }

    if (
      data.coverImagePublicId &&
      !data.coverImagePublicId.startsWith("jubail-portfolio/projects/covers/")
    ) {
      context.addIssue({
        code: "custom",
        path: ["coverImagePublicId"],
        message: "Invalid project cover image reference.",
      });
    }

    if (
      data.screenshotsPublicIds.some(
        (publicId) =>
          !publicId.startsWith("jubail-portfolio/projects/screenshots/"),
      )
    ) {
      context.addIssue({
        code: "custom",
        path: ["screenshotsPublicIds"],
        message: "Invalid project screenshot reference.",
      });
    }

    if (
      data.screenshotsPublicIds.length > 0 &&
      data.screenshotsPublicIds.length !== data.screenshots.length
    ) {
      context.addIssue({
        code: "custom",
        path: ["screenshotsPublicIds"],
        message: "Screenshot URLs and public IDs must match.",
      });
    }
  });

export const featuredProjectSchema = z
  .object({
    isFeatured: z.boolean(),
    featuredOrder: z.number().int().min(1).max(3).nullable(),
  })
  .superRefine((data, context) => {
    if (data.isFeatured && data.featuredOrder === null) {
      context.addIssue({
        code: "custom",
        path: ["featuredOrder"],
        message: "Featured projects must have an order.",
      });
    }

    if (!data.isFeatured && data.featuredOrder !== null) {
      context.addIssue({
        code: "custom",
        path: ["featuredOrder"],
        message: "Non-featured projects cannot have an order.",
      });
    }
  });

export const profileSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(80, "Name cannot exceed 80 characters."),
  professionalDesignation: z
    .string()
    .trim()
    .min(2, "Designation is required.")
    .max(100, "Designation cannot exceed 100 characters."),
  profilePhoto: urlOrEmpty,
  profilePhotoPublicId: z.string().trim().optional(),
  heroIntroduction: z
    .string()
    .trim()
    .max(300, "Hero introduction cannot exceed 300 characters."),
  aboutMeDescription: z
    .string()
    .trim()
    .max(3000, "About description cannot exceed 3000 characters."),
  professionalAvailability: z
    .string()
    .trim()
    .max(100, "Availability cannot exceed 100 characters."),
  email: z.union([z.email(), z.literal("")]),
  phoneNumber: z.string().trim().max(30),
  whatsappNumber: z.string().trim().max(30),
  socialLinks: z.object({
    github: urlOrEmpty,
    linkedin: urlOrEmpty,
    facebook: urlOrEmpty,
    twitter: urlOrEmpty,
  }),
  resumePDF: urlOrEmpty,
  resumePDFPublicId: z.string().trim().optional().default(""),
  resumePDFResourceType: z.literal("raw").optional().default("raw"),
});

export const skillSchema = z.object({
  name: z.string().trim().min(1).max(60),
  category: z.enum([
    "Frontend Development",
    "Backend Development",
    "UI/UX and Design",
    "Tools and Platforms",
  ]),
  icon: z.string().trim().max(80).default(""),
  isActive: z.boolean().default(true),
  displayOrder: z.number().int().min(0).max(1000).default(0),
});

export const educationSchema = z.object({
  institutionName: z.string().trim().min(2).max(150),
  degreeProgram: z.string().trim().min(2).max(150),
  departmentSubject: z.string().trim().min(2).max(150),
  studyDuration: z.string().trim().min(2).max(60),
  currentStatus: z.string().trim().min(2).max(50),
  academicAchievements: z.array(z.string().trim().min(1).max(200)).default([]),
  displayOrder: z.number().int().min(0).max(1000).default(0),
  isActive: z.boolean().default(true),
});

export const experienceSchema = z.object({
  companyName: z.string().trim().min(2).max(150),
  jobTitle: z.string().trim().min(2).max(150),
  employmentType: z.enum([
    "Full-time",
    "Part-time",
    "Internship",
    "Freelance",
    "Contract",
    "Self-employed",
    "Development Experience",
  ]),
  duration: z.string().trim().min(2).max(100),
  responsibilities: z.array(z.string().trim().min(1).max(500)).min(1),
  achievements: z.array(z.string().trim().min(1).max(500)).default([]),
  technologies: z.array(z.string().trim().min(1).max(60)).default([]),
  displayOrder: z.number().int().min(0).max(1000).default(0),
  isActive: z.boolean().default(true),
});

export const achievementSchema = z
  .object({
    title: z.string().trim().min(2).max(150),
    issuingOrganization: z.string().trim().min(2).max(150),
    date: z.string().trim().min(2).max(50),
    description: z.string().trim().max(1000).default(""),
    certificateImage: urlOrEmpty.default(""),
    certificatePublicId: z.string().trim().optional().default(""),
    certificateResourceType: z.enum(["image", "raw"]).optional().default("image"),
    certificateLink: urlOrEmpty.default(""),
    displayOrder: z.number().int().min(0).max(1000).default(0),
    isActive: z.boolean().default(true),
  })
  .superRefine((data, context) => {
    if (
      data.certificatePublicId &&
      !data.certificatePublicId.startsWith(
        "jubail-portfolio/achievements/certificates/",
      )
    ) {
      context.addIssue({
        code: "custom",
        path: ["certificatePublicId"],
        message: "Invalid certificate reference.",
      });
    }
  });

export const siteSettingsSchema = z.object({
  websiteTitle: z.string().trim().min(2).max(100),
  websiteDescription: z.string().trim().min(10).max(300),
  logo: urlOrEmpty.default(""),
  favicon: urlOrEmpty.default(""),
  themePreferences: z.object({
    primaryColor: z.string().trim().default(""),
    accentColor: z.string().trim().default(""),
  }),
  socialLinks: z.object({
    github: urlOrEmpty.default(""),
    linkedin: urlOrEmpty.default(""),
    facebook: urlOrEmpty.default(""),
    twitter: urlOrEmpty.default(""),
  }),
  seoDefaults: z.object({
    metaTitle: z.string().trim().max(100).default(""),
    metaDescription: z.string().trim().max(300).default(""),
    ogImage: urlOrEmpty.default(""),
    canonicalUrl: urlOrEmpty.default(""),
  }),
});
