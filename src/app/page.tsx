import { Suspense } from "react";
import Hero from "@/components/sections/hero";
import About from "@/components/sections/about";
import Skills from "@/components/sections/skills";
import Education from "@/components/sections/education";
import Experience from "@/components/sections/experience";
import Achievements from "@/components/sections/achievements";
import FeaturedProjects from "@/components/sections/featured-projects";
import Contact from "@/components/sections/contact";
import { VisitTracker } from "@/components/shared/analytics-trackers";
import { JsonLd } from "@/components/shared/json-ld";
import { getCanonicalBase } from "@/lib/site-url";
import { resolveSocialLinks } from "@/lib/social-links";
import {
  safeAchievements,
  safeEducation,
  safeExperience,
  safeFeaturedProjects,
  safeProfile,
  safeSettings,
  safeSkills,
} from "@/lib/public-data";

function HomeFallback() {
  return (
    <section className="flex min-h-[calc(100vh-5rem)] items-center justify-center px-6">
      <div className="text-center">
        <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-accent border-t-transparent" />
        <p className="mt-5 text-sm text-foreground-muted">Loading portfolio...</p>
      </div>
    </section>
  );
}

async function HomeContent() {
  const [profile, settings, skills, education, experience, achievements, featured] =
    await Promise.all([
      safeProfile(),
      safeSettings(),
      safeSkills(),
      safeEducation(),
      safeExperience(),
      safeAchievements(),
      safeFeaturedProjects(),
    ]);

  const canonicalBase = getCanonicalBase(settings);
  const socials = resolveSocialLinks(profile, settings);

  return (
    <>
      <JsonLd
        value={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebSite",
              name:
                settings?.seoDefaults?.metaTitle ||
                settings?.websiteTitle ||
                "Jubail — Frontend Developer",
              description:
                settings?.seoDefaults?.metaDescription ||
                settings?.websiteDescription ||
                "Portfolio of Jubail, a frontend developer.",
              url: canonicalBase || undefined,
              inLanguage: "en",
            },
            {
              "@type": "Organization",
              name: settings?.websiteTitle || "Jubail",
              url: canonicalBase || undefined,
              logo: settings?.logo || undefined,
            },
            {
              "@type": "Person",
              name: profile?.fullName || "Jubail",
              jobTitle: profile?.professionalDesignation || "Developer",
              url: canonicalBase || undefined,
              image: profile?.profilePhoto || undefined,
              sameAs: Object.values(socials),
            },
          ],
        }}
      />

      <VisitTracker />
      <Hero profile={profile} skills={skills} settings={settings} />
      <About profile={profile} />
      <Skills skills={skills} />
      <Education items={education} />
      <Experience items={experience} />
      <Achievements items={achievements} />
      <FeaturedProjects projects={featured} />
      <Contact profile={profile} />
    </>
  );
}

export default function Home() {
  return (
    <main id="main-content">
      <Suspense fallback={<HomeFallback />}>
        <HomeContent />
      </Suspense>
    </main>
  );
}
