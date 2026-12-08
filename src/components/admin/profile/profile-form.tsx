"use client";

import { useEffect, useState, type ChangeEvent } from "react";
import Image from "next/image";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { profileSchema } from "@/lib/schemas";
import {
  getApiErrorMessage,
  getProfile,
  updateProfile,
  uploadProfilePhoto,
  uploadResume,
} from "@/lib/api";
import { getValidToken } from "@/lib/auth";
import type { ProfileFormValues, PublicProfile } from "@/lib/types";
import { notify } from "@/components/shared/toast";
import { FormField } from "@/components/shared/form-field";
import { TextInput, TextareaInput } from "@/components/shared/fields";
import { FormPanel } from "@/components/admin/form-panel";
import { LoadingState } from "@/components/shared/state-view";

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

const fileInputClass =
  "w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-foreground file:mr-4 file:border-0 file:bg-primary file:px-4 file:py-1.5 file:text-sm file:font-semibold file:text-white";

function toFormValues(profile: PublicProfile | null): ProfileFormValues {
  return {
    fullName: profile?.fullName ?? "",
    professionalDesignation: profile?.professionalDesignation ?? "",
    profilePhoto: profile?.profilePhoto ?? "",
    profilePhotoPublicId: profile?.profilePhotoPublicId ?? "",
    heroIntroduction: profile?.heroIntroduction ?? "",
    aboutMeDescription: profile?.aboutMeDescription ?? "",
    professionalAvailability: profile?.professionalAvailability ?? "",
    email: profile?.email ?? "",
    phoneNumber: profile?.phoneNumber ?? "",
    whatsappNumber: profile?.whatsappNumber ?? "",
    socialLinks: {
      github: profile?.socialLinks?.github ?? "",
      linkedin: profile?.socialLinks?.linkedin ?? "",
      facebook: profile?.socialLinks?.facebook ?? "",
      twitter: profile?.socialLinks?.twitter ?? "",
    },
    resumePDF: profile?.resumePDF ?? "",
    resumePDFPublicId: profile?.resumePDFPublicId ?? "",
    resumePDFResourceType: "raw",
  };
}

export function ProfileForm() {
  const [ready, setReady] = useState(false);
  const [uploading, setUploading] = useState<"photo" | "resume" | null>(null);
  const [loadedProfile, setLoadedProfile] = useState<PublicProfile | null>(null);

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: toFormValues(null),
  });

  const profilePhoto = useWatch({ control: form.control, name: "profilePhoto" });
  const resumePDF = useWatch({ control: form.control, name: "resumePDF" });

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const profile = await getProfile();

        if (!cancelled) {
          setLoadedProfile(profile);
          form.reset(toFormValues(profile));
          setReady(true);
        }
      } catch (error) {
        if (!cancelled) {
          notify.error(getApiErrorMessage(error));
          setReady(true);
        }
      }
    }

    void load();

    return () => {
      cancelled = true;
    };
  }, [form]);

  async function handlePhotoUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    const token = getValidToken();

    if (!file || !token) {
      return;
    }

    if (!IMAGE_TYPES.includes(file.type) || file.size > MAX_FILE_SIZE) {
      notify.error("Upload a JPG, PNG or WEBP image under 10 MB.");
      event.target.value = "";
      return;
    }

    const formData = new FormData();
    formData.append("image", file);
    setUploading("photo");

    try {
      const result = await uploadProfilePhoto(formData, token);

      form.setValue("profilePhoto", result.url, { shouldValidate: true });
      form.setValue("profilePhotoPublicId", result.publicId, { shouldValidate: true });
      notify.success("Profile photo uploaded.");
    } catch (error) {
      notify.error(getApiErrorMessage(error));
    } finally {
      setUploading(null);
      event.target.value = "";
    }
  }

  async function handleResumeUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    const token = getValidToken();

    if (!file || !token) {
      return;
    }

    if (file.type !== "application/pdf" || file.size > MAX_FILE_SIZE) {
      notify.error("Upload a PDF under 10 MB.");
      event.target.value = "";
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    setUploading("resume");

    try {
      const result = await uploadResume(formData, token);

      form.setValue("resumePDF", result.url, { shouldValidate: true });
      form.setValue("resumePDFPublicId", result.publicId, { shouldValidate: true });
      form.setValue("resumePDFResourceType", "raw", { shouldValidate: true });
      notify.success("Resume uploaded.");
    } catch (error) {
      notify.error(getApiErrorMessage(error));
    } finally {
      setUploading(null);
      event.target.value = "";
    }
  }

  async function onSubmit(values: ProfileFormValues) {
    const token = getValidToken();

    if (!token) {
      notify.error("Your session is no longer valid.");
      return;
    }

    try {
      const payload = profileSchema.parse(values);

      await updateProfile(payload, token);
      notify.success("Profile saved. Public pages will show the updated data.");
    } catch (error) {
      notify.error(getApiErrorMessage(error));
    }
  }

  if (!ready) {
    return <LoadingState label="Loading profile..." />;
  }

  return (
    <FormPanel
      title="Portfolio Profile"
      description="This data powers the hero, about, contact and footer sections."
      onSubmit={form.handleSubmit(onSubmit)}
      onCancel={() => form.reset(toFormValues(loadedProfile))}
      submitLabel="Save Profile"
      busy={form.formState.isSubmitting || uploading !== null}
      wide
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <FormField label="Full Name" htmlFor="fullName" required error={form.formState.errors.fullName?.message}>
          <TextInput id="fullName" {...form.register("fullName")} />
        </FormField>

        <FormField label="Professional Designation" htmlFor="professionalDesignation" required error={form.formState.errors.professionalDesignation?.message}>
          <TextInput id="professionalDesignation" {...form.register("professionalDesignation")} />
        </FormField>
      </div>

      <FormField label="Hero Introduction" htmlFor="heroIntroduction" error={form.formState.errors.heroIntroduction?.message}>
        <TextareaInput id="heroIntroduction" rows={3} {...form.register("heroIntroduction")} />
      </FormField>

      <FormField label="About Me" htmlFor="aboutMeDescription" error={form.formState.errors.aboutMeDescription?.message}>
        <TextareaInput id="aboutMeDescription" rows={7} {...form.register("aboutMeDescription")} />
      </FormField>

      <div className="grid gap-6 sm:grid-cols-3">
        <FormField label="Availability" htmlFor="professionalAvailability" error={form.formState.errors.professionalAvailability?.message}>
          <TextInput id="professionalAvailability" placeholder="Available for work" {...form.register("professionalAvailability")} />
        </FormField>

        <FormField label="Email" htmlFor="email" error={form.formState.errors.email?.message}>
          <TextInput id="email" type="email" {...form.register("email")} />
        </FormField>

        <FormField label="Phone" htmlFor="phoneNumber" error={form.formState.errors.phoneNumber?.message}>
          <TextInput id="phoneNumber" {...form.register("phoneNumber")} />
        </FormField>
      </div>

      <FormField label="WhatsApp Number" htmlFor="whatsappNumber" error={form.formState.errors.whatsappNumber?.message}>
        <TextInput id="whatsappNumber" {...form.register("whatsappNumber")} />
      </FormField>

      <div className="grid gap-6 sm:grid-cols-2">
        <FormField label="GitHub URL" htmlFor="github" error={form.formState.errors.socialLinks?.github?.message}>
          <TextInput id="github" {...form.register("socialLinks.github")} />
        </FormField>

        <FormField label="LinkedIn URL" htmlFor="linkedin" error={form.formState.errors.socialLinks?.linkedin?.message}>
          <TextInput id="linkedin" {...form.register("socialLinks.linkedin")} />
        </FormField>

        <FormField label="Facebook URL" htmlFor="facebook" error={form.formState.errors.socialLinks?.facebook?.message}>
          <TextInput id="facebook" {...form.register("socialLinks.facebook")} />
        </FormField>

        <FormField label="Twitter / X URL" htmlFor="twitter" error={form.formState.errors.socialLinks?.twitter?.message}>
          <TextInput id="twitter" {...form.register("socialLinks.twitter")} />
        </FormField>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <FormField label="Profile Photo" htmlFor="photo" hint="JPG, PNG or WEBP, max 10 MB." error={form.formState.errors.profilePhoto?.message}>
          <div className="flex flex-col gap-4">
            <TextInput id="photo" type="file" accept="image/jpeg,image/png,image/webp" onChange={handlePhotoUpload} disabled={uploading !== null} className={fileInputClass} />

            {profilePhoto ? (
              <Image
                src={profilePhoto}
                alt="Profile photo preview"
                width={140}
                height={170}
                unoptimized
                className="rounded-lg border border-border object-cover"
              />
            ) : null}
          </div>
        </FormField>

        <FormField label="Resume PDF" htmlFor="resume" hint="PDF only, max 10 MB." error={form.formState.errors.resumePDF?.message}>
          <div className="flex flex-col gap-4">
            <TextInput id="resume" type="file" accept="application/pdf" onChange={handleResumeUpload} disabled={uploading !== null} className={fileInputClass} />

            {resumePDF ? (
              <a href={resumePDF} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline">
                View current resume
              </a>
            ) : (
              <p className="text-xs text-foreground-muted">No resume uploaded yet.</p>
            )}

            {uploading ? <p className="text-xs text-primary">Uploading...</p> : null}
          </div>
        </FormField>
      </div>
    </FormPanel>
  );
}
