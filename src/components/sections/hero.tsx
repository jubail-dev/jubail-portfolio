
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowUpRight,
  Download,
  Eye,
  FileText,
} from "lucide-react";
import {
  FaFacebookF,
  FaGithub,
  FaLinkedin,
  FaTwitter,
} from "react-icons/fa";

import type {
  PublicProfile,
  SkillRecord,
  SiteSettingsRecord,
} from "@/lib/types";

import { ResumeLink } from "@/components/shared/analytics-trackers";
import { resolveSocialLinks } from "@/lib/social-links";

const DEFAULT_PHOTO = "/17adcc40-d7ea-4e97-99eb-dc8d09a1be7c.jfif";

type HeroProps = {
  profile: PublicProfile | null;
  skills: SkillRecord[];
  settings: SiteSettingsRecord | null;
};

export default function Hero({
  profile,
  skills,
  settings,
}: HeroProps) {
  const fullName = profile?.fullName || "Jubail";
  const designation = profile?.professionalDesignation || "Developer";
  const introduction =
    profile?.heroIntroduction ||
    "I build modern, responsive, and user-friendly digital experiences.";

  const photo = profile?.profilePhoto || DEFAULT_PHOTO;

  const resolvedSocials = resolveSocialLinks(profile, settings);

  const socials = [
    {
      label: "GitHub",
      href: resolvedSocials.github,
      icon: FaGithub,
    },
    {
      label: "LinkedIn",
      href: resolvedSocials.linkedin,
      icon: FaLinkedin,
    },
    {
      label: "Facebook",
      href: resolvedSocials.facebook,
      icon: FaFacebookF,
    },
    {
      label: "Twitter",
      href: resolvedSocials.twitter,
      icon: FaTwitter,
    },
  ].filter(
    (
      link,
    ): link is {
      label: string;
      href: string;
      icon: typeof FaGithub;
    } => Boolean(link.href),
  );

  const expertise = skills
    .filter((skill) => skill.isActive)
    .slice(0, 7)
    .map((skill) => skill.name);

  return (
    <section
      id="home"
      className="relative scroll-mt-20 overflow-hidden border-b border-line"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-[520px] w-[520px] rounded-full bg-[#e3eee4] blur-3xl"
      />

      <div className="relative mx-auto grid min-h-[calc(100svh-76px)] max-w-7xl items-center gap-16 px-5 py-20 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12 lg:px-10 lg:py-24">
        {/* Introduction */}
        <div className="relative z-10 max-w-3xl">
          <div className="mb-8 flex flex-wrap items-center gap-3">
            <span className="h-px w-10 bg-accent" />

            <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent-bright">
              {settings?.websiteTitle || "Personal Portfolio"}
            </p>
          </div>

          <p className="mb-5 text-sm font-semibold tracking-wide text-muted">
            Hello, I&apos;m {fullName}
          </p>

          <h1 className="max-w-3xl text-[clamp(3.25rem,7vw,6.5rem)] font-semibold leading-[0.98] tracking-[-0.075em] text-charcoal">
            Building digital products with{" "}
            <span className="font-serif font-normal italic text-accent">
              intention.
            </span>
          </h1>

          <div className="mt-7 flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-accent" />
            <p className="text-sm font-semibold text-charcoal">
              {designation}
            </p>
          </div>

          <p className="mt-7 max-w-xl text-base leading-8 text-muted sm:text-lg">
            {introduction}
          </p>

          {/* Primary Actions */}
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              href="/#projects"
              className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-charcoal px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent"
            >
              View My Work
              <ArrowUpRight
                size={17}
                className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>

            <Link
              href="/#contact"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-line bg-surface/70 px-6 py-3.5 text-sm font-semibold text-charcoal transition-all duration-200 hover:border-accent hover:text-accent"
            >
              Contact Me
            </Link>

            {profile?.resumePDF ? (
              <>
                <a
                  href={profile.resumePDF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center gap-2 rounded-full border border-line px-5 py-3.5 text-sm font-semibold text-charcoal transition-colors hover:border-accent hover:text-accent"
                >
                  <Eye size={16} />
                  View Resume
                </a>

                <ResumeLink
                  href={profile.resumePDF}
                  download
                  className="inline-flex min-h-12 items-center gap-2 rounded-full border border-line px-5 py-3.5 text-sm font-semibold text-charcoal transition-colors hover:border-accent hover:text-accent"
                >
                  <Download size={16} />
                  Download
                </ResumeLink>
              </>
            ) : (
              <span className="inline-flex min-h-12 items-center gap-2 rounded-full border border-line px-5 py-3.5 text-sm text-muted">
                <FileText size={16} />
                Resume unavailable
              </span>
            )}
          </div>

          {/* Social Links */}
          {socials.length > 0 ? (
            <div className="mt-12 flex flex-wrap items-center gap-5">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted">
                Find me on
              </span>

              <span className="h-px w-8 bg-line" />

              {socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit my ${label} profile`}
                  className="text-muted transition-colors duration-200 hover:-translate-y-0.5 hover:text-accent"
                >
                  <Icon size={19} />
                </a>
              ))}
            </div>
          ) : null}
        </div>

        {/* Profile Image */}
        <div className="relative mx-auto w-full max-w-[420px] lg:justify-self-end">
          <div
            aria-hidden="true"
            className="absolute -right-5 -top-5 h-28 w-28 rounded-tr-[3rem] border-r border-t border-accent/50"
          />

          <div
            aria-hidden="true"
            className="absolute -bottom-6 -left-6 h-32 w-32 rounded-bl-[3rem] border-b border-l border-accent/50"
          />

          <div className="relative aspect-[4/5] overflow-hidden rounded-t-[10rem] rounded-b-2xl border border-line bg-surface-raised shadow-[0_24px_70px_-30px_rgba(29,41,36,0.35)]">
            <Image
              src={photo}
              alt={`${fullName}, ${designation}`}
              fill
              priority
              sizes="(max-width: 768px) 90vw, (max-width: 1200px) 42vw, 420px"
              className="object-cover"
            />
          </div>

          {/* Availability */}
          <div className="absolute -bottom-5 left-4 right-4 rounded-xl border border-line bg-surface p-5 shadow-lg sm:left-8 sm:right-8">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent/10">
                <span className="h-2.5 w-2.5 rounded-full bg-accent" />
              </span>

              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                  Current Availability
                </p>

                <p className="mt-1 truncate text-sm font-semibold text-charcoal">
                  {profile?.professionalAvailability ||
                    "Open to opportunities"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Expertise Strip */}
      {expertise.length > 0 ? (
        <div className="relative border-t border-line bg-surface/60">
          <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-7 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
            <div className="flex shrink-0 items-center gap-3">
              <ArrowDownRight size={17} className="text-accent" />

              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
                My Toolkit
              </span>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-3 md:justify-end">
              {expertise.map((item) => (
                <span
                  key={item}
                  className="text-xs font-semibold text-charcoal"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
