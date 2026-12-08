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

import {
  AnimatedText,
  ImageReveal,
  Magnetic,
  Parallax,
  Reveal,
  Stagger,
  StaggerItem,
} from "@/components/motion";
import { ArchitecturalField } from "@/components/sections/hero/architectural-field";
import { ResumeLink } from "@/components/shared/analytics-trackers";
import { resolveSocialLinks } from "@/lib/social-links";

const DEFAULT_PHOTO = "/17adcc40-d7ea-4e97-99eb-dc8d09a1be7c.jfif";

type HeroProps = {
  profile: PublicProfile | null;
  skills: SkillRecord[];
  settings: SiteSettingsRecord | null;
};

export default function Hero({ profile, skills, settings }: HeroProps) {
  const fullName = profile?.fullName || "Jubail";
  const designation = profile?.professionalDesignation || "Developer";
  const introduction =
    profile?.heroIntroduction ||
    "I build modern, responsive, and user-friendly digital experiences.";
  const photo = profile?.profilePhoto || DEFAULT_PHOTO;
  const siteLabel = settings?.websiteTitle?.trim() || "Personal Portfolio";
  // The saved site title often already contains the role — avoid saying it twice.
  const showSiteLabel = !/developer/i.test(siteLabel);
  const resolvedSocials = resolveSocialLinks(profile, settings);

  const socials = [
    { label: "GitHub", href: resolvedSocials.github, icon: FaGithub },
    { label: "LinkedIn", href: resolvedSocials.linkedin, icon: FaLinkedin },
    { label: "Facebook", href: resolvedSocials.facebook, icon: FaFacebookF },
    { label: "Twitter", href: resolvedSocials.twitter, icon: FaTwitter },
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
      className="relative scroll-mt-20 overflow-hidden border-b border-border bg-background"
    >
      <ArchitecturalField />

      <div className="relative mx-auto grid min-h-[calc(100svh-76px)] max-w-7xl items-center gap-14 px-5 pb-20 pt-16 sm:px-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-12 lg:px-10 lg:pb-24 lg:pt-20">
        {/* Editorial copy */}
        <Stagger className="relative z-10 min-w-0">
          <StaggerItem>
            <div className="mb-7 flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="h-px w-10 bg-primary" />
              <p className="font-mono text-[10px] font-semibold tracking-[0.28em] text-primary uppercase">
                {designation}
              </p>
              {showSiteLabel ? (
                <span className="font-mono text-[9px] tracking-[0.24em] text-foreground-muted uppercase">
                  {siteLabel}
                </span>
              ) : null}
            </div>
          </StaggerItem>

          <StaggerItem>
            <p className="text-sm font-semibold tracking-wide text-foreground-muted">
              Hello, I&apos;m <span className="text-foreground">{fullName}</span>
            </p>
          </StaggerItem>

          <StaggerItem>
            <h1 className="display-heading max-w-[20ch] text-[clamp(2.15rem,9.2vw,3.2rem)] tracking-[-0.065em] text-foreground sm:text-[clamp(2.8rem,6.4vw,4.6rem)] lg:text-[clamp(3rem,5vw,5.4rem)]">
              <span className="block uppercase">
                <AnimatedText text="Building digital" delay={0.12} />
              </span>
              <span className="mt-1 block pl-[8%] uppercase">
                <AnimatedText text="experiences" delay={0.2} />
              </span>
              <span className="mt-2 flex flex-wrap items-baseline gap-x-4">
                <span className="font-mono text-[10px] font-semibold tracking-[0.3em] text-primary uppercase sm:text-xs">
                  with
                </span>
                <AnimatedText
                  text="intention."
                  delay={0.3}
                  className="font-serif font-normal italic text-primary"
                />
              </span>
            </h1>
          </StaggerItem>

          <StaggerItem>
            <p className="text-pretty mt-7 max-w-xl text-base leading-8 text-foreground-muted sm:text-lg">
              {introduction}
            </p>
          </StaggerItem>

          <StaggerItem>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Magnetic strength={0.28}>
                <Link
                  href="/#projects"
                  data-cursor-label="View work"
                  className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-charcoal px-6 py-3.5 text-sm font-semibold text-white shadow-[0_20px_45px_-30px_rgba(23,26,24,0.9)] transition-all duration-300 hover:bg-primary-strong hover:shadow-[0_24px_50px_-28px_rgba(22,131,95,0.8)]"
                >
                  View My Work
                  <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/25 transition-colors duration-300 group-hover:border-white/60">
                    <ArrowUpRight
                      size={15}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </span>
                </Link>
              </Magnetic>

              <Magnetic strength={0.2}>
                <Link
                  href="/#contact"
                  data-cursor-label="Get in touch"
                  className="inline-flex min-h-12 items-center gap-2 rounded-full border border-border-strong bg-surface/70 px-6 py-3.5 text-sm font-semibold text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:bg-surface hover:text-primary-strong"
                >
                  Contact Me
                </Link>
              </Magnetic>

              {profile?.resumePDF ? (
                <>
                  <a
                    href={profile.resumePDF}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor-label="Read CV"
                    className="inline-flex min-h-12 items-center gap-2 rounded-full border border-border px-5 py-3.5 text-sm font-semibold text-foreground transition-all duration-300 hover:border-accent hover:bg-surface/80 hover:text-primary-strong"
                  >
                    <Eye size={16} />
                    View Resume
                  </a>

                  <ResumeLink
                    href={profile.resumePDF}
                    download
                    cursorLabel="Download"
                    className="inline-flex min-h-12 items-center gap-2 rounded-full border border-border px-5 py-3.5 text-sm font-semibold text-foreground transition-all duration-300 hover:border-accent hover:bg-surface/80 hover:text-primary-strong"
                  >
                    <Download size={16} />
                    Download
                  </ResumeLink>
                </>
              ) : (
                <span className="inline-flex min-h-12 items-center gap-2 rounded-full border border-border px-5 py-3.5 text-sm text-foreground-muted">
                  <FileText size={16} />
                  Resume unavailable
                </span>
              )}
            </div>
          </StaggerItem>

          {socials.length > 0 ? (
            <StaggerItem>
              <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3">
                <span className="eyebrow">Find me on</span>
                <span className="h-px w-8 bg-border" />

                {socials.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit my ${label} profile`}
                    data-cursor-label={label}
                    className="text-foreground-muted transition-all duration-300 hover:-translate-y-1 hover:text-primary-strong"
                  >
                    <Icon size={19} />
                  </a>
                ))}
              </div>
            </StaggerItem>
          ) : null}
        </Stagger>

        {/* Architectural portrait composition */}
        <div className="relative mx-auto w-full max-w-[400px] lg:max-w-none lg:justify-self-end">
          <span
            aria-hidden="true"
            className="absolute -right-4 -top-4 h-28 w-28 border-r border-t border-accent/45"
          />
          <span
            aria-hidden="true"
            className="absolute -bottom-5 -left-5 hidden h-32 w-32 border-b border-l border-accent/35 sm:block"
          />

          <Parallax distance={28}>
            <ImageReveal>
              <div className="group relative aspect-[4/5] overflow-hidden rounded-t-[9.5rem] rounded-b-[var(--radius-card)] border border-border bg-surface-elevated shadow-[0_40px_90px_-55px_rgba(23,26,24,0.55)]">
                <Image
                  src={photo}
                  alt={`${fullName}, ${designation}`}
                  fill
                  priority
                  data-preloader-critical
                  sizes="(max-width: 768px) 90vw, (max-width: 1200px) 42vw, 420px"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-t-[9.5rem] rounded-b-[var(--radius-card)] ring-1 ring-inset ring-white/25"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 right-0 h-16 w-16 border-b border-r border-accent/60"
                />
              </div>
            </ImageReveal>
          </Parallax>

          <Reveal
            className="absolute -bottom-7 left-0 right-0 border border-border bg-surface/95 p-5 shadow-[0_24px_60px_-40px_rgba(23,26,24,0.6)] backdrop-blur-md sm:left-6 sm:right-6"
            delay={0.5}
          >
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10">
                <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary/40" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary" />
                </span>
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[9px] font-semibold tracking-[0.24em] text-primary uppercase">
                  Availability / Live
                </p>
                <p className="mt-1 truncate text-sm font-semibold text-foreground">
                  {profile?.professionalAvailability ||
                    "Open to opportunities"}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {expertise.length > 0 ? (
        <div className="relative z-10 border-t border-border bg-surface-tinted/70">
          <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-7 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
            <div className="flex shrink-0 items-center gap-3">
              <ArrowDownRight size={17} className="text-primary" />
              <span className="eyebrow">My Toolkit</span>
              <span className="font-mono text-[9px] tracking-[0.2em] text-foreground-muted">
                / {String(expertise.length).padStart(2, "0")}
              </span>
            </div>

            <Stagger className="flex flex-wrap gap-x-6 gap-y-3 md:justify-end">
              {expertise.map((item) => (
                <StaggerItem key={item}>
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-foreground">
                    <span className="h-1 w-1 bg-primary" aria-hidden="true" />
                    {item}
                  </span>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      ) : null}
    </section>
  );
}
