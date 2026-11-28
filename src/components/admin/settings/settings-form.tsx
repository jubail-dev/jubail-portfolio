"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { siteSettingsSchema } from "@/lib/schemas";
import {
  getAdminSettings,
  getApiErrorMessage,
  updateSettings,
} from "@/lib/api";
import { getValidToken } from "@/lib/auth";
import type { SiteSettingsFormValues, SiteSettingsRecord } from "@/lib/types";
import { notify } from "@/components/shared/toast";
import { FormField } from "@/components/shared/form-field";
import { TextInput, TextareaInput } from "@/components/shared/fields";
import { FormPanel } from "@/components/admin/form-panel";
import { LoadingState } from "@/components/shared/state-view";

function toFormValues(settings: SiteSettingsRecord | null): SiteSettingsFormValues {
  return {
    websiteTitle: settings?.websiteTitle ?? "Jubail — Frontend Developer",
    websiteDescription:
      settings?.websiteDescription ??
      "Portfolio of Jubail, a frontend developer building modern web experiences.",
    logo: settings?.logo ?? "",
    favicon: settings?.favicon ?? "",
    themePreferences: {
      primaryColor: settings?.themePreferences?.primaryColor ?? "",
      accentColor: settings?.themePreferences?.accentColor ?? "",
    },
    socialLinks: {
      github: settings?.socialLinks?.github ?? "",
      linkedin: settings?.socialLinks?.linkedin ?? "",
      facebook: settings?.socialLinks?.facebook ?? "",
      twitter: settings?.socialLinks?.twitter ?? "",
    },
    seoDefaults: {
      metaTitle: settings?.seoDefaults?.metaTitle ?? "",
      metaDescription: settings?.seoDefaults?.metaDescription ?? "",
      ogImage: settings?.seoDefaults?.ogImage ?? "",
      canonicalUrl: settings?.seoDefaults?.canonicalUrl ?? "",
    },
  };
}

export function SettingsForm() {
  const [ready, setReady] = useState(false);
  const [loadedSettings, setLoadedSettings] = useState<SiteSettingsRecord | null>(null);

  const form = useForm<SiteSettingsFormValues>({
    resolver: zodResolver(siteSettingsSchema),
    defaultValues: toFormValues(null),
  });

  useEffect(() => {
    const token = getValidToken();

    if (!token) {
      return;
    }

    let cancelled = false;

    async function load(activeToken: string) {
      try {
        const settings = await getAdminSettings(activeToken);

        if (!cancelled) {
          setLoadedSettings(settings ?? null);
          form.reset(toFormValues(settings ?? null));
          setReady(true);
        }
      } catch (error) {
        if (!cancelled) {
          notify.error(getApiErrorMessage(error));
          setReady(true);
        }
      }
    }

    void load(token);

    return () => {
      cancelled = true;
    };
  }, [form]);

  async function onSubmit(values: SiteSettingsFormValues) {
    const token = getValidToken();

    if (!token) {
      notify.error("Your session is no longer valid.");
      return;
    }

    try {
      const payload = siteSettingsSchema.parse(values);

      await updateSettings(payload, token);
      notify.success("Website settings saved successfully.");
    } catch (error) {
      notify.error(getApiErrorMessage(error));
    }
  }

  if (!ready) {
    return <LoadingState label="Loading website settings..." />;
  }

  return (
    <FormPanel
      title="Website Settings"
      description="Branding, theme preferences, social links and SEO defaults."
      onSubmit={form.handleSubmit(onSubmit)}
      onCancel={() => form.reset(toFormValues(loadedSettings))}
      submitLabel="Save Settings"
      busy={form.formState.isSubmitting}
      wide
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <FormField label="Website Title" htmlFor="websiteTitle" required error={form.formState.errors.websiteTitle?.message}>
          <TextInput id="websiteTitle" {...form.register("websiteTitle")} />
        </FormField>

        <FormField label="Website Description" htmlFor="websiteDescription" required error={form.formState.errors.websiteDescription?.message}>
          <TextInput id="websiteDescription" {...form.register("websiteDescription")} />
        </FormField>

        <FormField label="Logo URL" htmlFor="logo" error={form.formState.errors.logo?.message}>
          <TextInput id="logo" placeholder="https://..." {...form.register("logo")} />
        </FormField>

        <FormField label="Favicon URL" htmlFor="favicon" error={form.formState.errors.favicon?.message}>
          <TextInput id="favicon" placeholder="https://..." {...form.register("favicon")} />
        </FormField>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <FormField label="Primary Color" htmlFor="primaryColor" error={form.formState.errors.themePreferences?.primaryColor?.message}>
          <TextInput id="primaryColor" placeholder="#080808" {...form.register("themePreferences.primaryColor")} />
        </FormField>

        <FormField label="Accent Color" htmlFor="accentColor" error={form.formState.errors.themePreferences?.accentColor?.message}>
          <TextInput id="accentColor" placeholder="#f5b813" {...form.register("themePreferences.accentColor")} />
        </FormField>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <FormField label="GitHub URL" htmlFor="settings-github" error={form.formState.errors.socialLinks?.github?.message}>
          <TextInput id="settings-github" {...form.register("socialLinks.github")} />
        </FormField>

        <FormField label="LinkedIn URL" htmlFor="settings-linkedin" error={form.formState.errors.socialLinks?.linkedin?.message}>
          <TextInput id="settings-linkedin" {...form.register("socialLinks.linkedin")} />
        </FormField>

        <FormField label="Facebook URL" htmlFor="settings-facebook" error={form.formState.errors.socialLinks?.facebook?.message}>
          <TextInput id="settings-facebook" {...form.register("socialLinks.facebook")} />
        </FormField>

        <FormField label="Twitter / X URL" htmlFor="settings-twitter" error={form.formState.errors.socialLinks?.twitter?.message}>
          <TextInput id="settings-twitter" {...form.register("socialLinks.twitter")} />
        </FormField>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <FormField label="SEO Meta Title" htmlFor="metaTitle" error={form.formState.errors.seoDefaults?.metaTitle?.message}>
          <TextInput id="metaTitle" {...form.register("seoDefaults.metaTitle")} />
        </FormField>

        <FormField label="Canonical URL" htmlFor="canonicalUrl" error={form.formState.errors.seoDefaults?.canonicalUrl?.message}>
          <TextInput id="canonicalUrl" placeholder="https://..." {...form.register("seoDefaults.canonicalUrl")} />
        </FormField>
      </div>

      <FormField label="SEO Meta Description" htmlFor="metaDescription" error={form.formState.errors.seoDefaults?.metaDescription?.message}>
        <TextareaInput id="metaDescription" rows={3} {...form.register("seoDefaults.metaDescription")} />
      </FormField>

      <FormField label="Open Graph Image URL" htmlFor="ogImage" error={form.formState.errors.seoDefaults?.ogImage?.message}>
        <TextInput id="ogImage" placeholder="https://..." {...form.register("seoDefaults.ogImage")} />
      </FormField>
    </FormPanel>
  );
}
