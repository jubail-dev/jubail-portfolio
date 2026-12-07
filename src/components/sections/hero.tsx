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
    <section id="home" className="relative scroll-mt-20 overflow-hidden border-b border-line">
      {/* Structural detail — deliberately linear, no decorative blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-[12%] hidden h-full w-px bg-line/60 lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-[12%] hidden -translate-x-1/2 font-mono text-[9px] tracking-[0.3em] text-muted/70 lg:block"
      >
        EST. 2026
      </div>

      <div className="relative mx-auto grid min-h-[calc(100svh-76px)] max-w-7xl items-center gap-14 px-5 py-16 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12 lg:px-10 lg:py-20">
        <Stagger className="relative z-10 max-w-3xl">
          <StaggerItem>
            <div className="mb-6 flex items-center gap-4">
              <span className="h-px w-12 bg-accent" />
              <p className="eyebrow">
                {settings?.websiteTitle || "Personal Portfolio"}
              </p>
            </div>
          </StaggerItem>

          <StaggerItem>
            <p className="mb-4 text-sm font-semibold tracking-wide text-muted">
              Hello, I&apos;m{" "}
              <span className="text-charcoal">{fullName}</span>
            </p>
          </StaggerItem>

          <StaggerItem>
            <h1 className="display-heading max-w-4xl text-[clamp(2.75rem,5.4vw,5rem)] text-charcoal">
              <AnimatedText text="Building digital" delay={0.15} />
              <br />
              <AnimatedText text="products with" delay={0.24} />
              <br />
              <AnimatedText
                text="intention."
                delay={0.33}
                className="font-serif font-normal italic text-accent"
              />
            </h1>
          </StaggerItem>

          <StaggerItem>
            <div className="mt-6 flex items-center gap-3">
              <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent/40" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
              </span>
              <p className="text-sm font-semibold text-charcoal">
                {designation}
              </p>
            </div>
          </StaggerItem>

          <StaggerItem>
            <p className="text-pretty mt-5 max-w-xl text-base leading-8 text-muted sm:text-lg">
              {introduction}
            </p>
          </StaggerItem>

          <StaggerItem>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Magnetic strength={0.28}>
                <Link
                  href="/#projects"
                  data-cursor-label="View work"
                  className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-charcoal px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-accent"
                >
                  View My Work
                  <ArrowUpRight
                    size={17}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </Link>
              </Magnetic>

              <Magnetic strength={0.2}>
                <Link
                  href="/#contact"
                  data-cursor-label="Get in touch"
                  className="inline-flex min-h-12 items-center gap-2 rounded-full border border-line-strong bg-surface/60 px-6 py-3.5 text-sm font-semibold text-charcoal transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent"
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
                    className="inline-flex min-h-12 items-center gap-2 rounded-full border border-line px-5 py-3.5 text-sm font-semibold text-charcoal transition-colors hover:border-accent hover:text-accent"
                  >
                    <Eye size={16} />
                    View Resume
                  </a>

                  <ResumeLink
                    href={profile.resumePDF}
                    download
                    cursorLabel="Download"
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
          </StaggerItem>

          {socials.length > 0 ? (
            <StaggerItem>
              <div className="mt-9 flex flex-wrap items-center gap-5">
                <span className="eyebrow">Find me on</span>
                <span className="h-px w-8 bg-line" />

                {socials.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit my ${label} profile`}
                    data-cursor-label={label}
                    className="text-muted transition-all duration-300 hover:-translate-y-1 hover:text-accent"
                  >
                    <Icon size={19} />
                  </a>
                ))}
              </div>
            </StaggerItem>
          ) : null}
        </Stagger>

        <div className="relative mx-auto w-full max-w-[420px] lg:justify-self-end">
          <Parallax distance={38}>
            <ImageReveal>
              <div className="relative aspect-[4/5] overflow-hidden rounded-t-[10rem] rounded-b-[var(--radius-card)] border border-line bg-surface-raised shadow-[0_30px_80px_-45px_rgba(23,26,24,0.4)]">
                <Image
                  src={photo}
                  alt={`${fullName}, ${designation}`}
                  fill
                  priority
                  sizes="(max-width: 768px) 90vw, (max-width: 1200px) 42vw, 420px"
                  className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            </ImageReveal>
          </Parallax>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-5 -top-5 h-28 w-28 rounded-tr-[3rem] border-r border-t border-accent/40"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-6 -left-6 h-32 w-32 rounded-bl-[3rem] border-b border-l border-accent/40"
          />

          <Reveal
            className="absolute -bottom-5 left-4 right-4 rounded-xl border border-line bg-surface/95 p-5 shadow-[0_20px_50px_-35px_rgba(23,26,24,0.5)] backdrop-blur-md sm:left-8 sm:right-8"
            delay={0.5}
          >
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent/10">
                <span className="h-2.5 w-2.5 rounded-full bg-accent" />
              </span>
              <div className="min-w-0">
                <p className="eyebrow">Current Availability</p>
                <p className="mt-1 truncate text-sm font-semibold text-charcoal">
                  {profile?.professionalAvailability ||
                    "Open to opportunities"}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {expertise.length > 0 ? (
        <div className="relative border-t border-line bg-surface/60">
          <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-7 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
            <div className="flex shrink-0 items-center gap-3">
              <ArrowDownRight size={17} className="text-accent" />
              <span className="eyebrow">My Toolkit</span>
            </div>

            <Stagger className="flex flex-wrap gap-x-6 gap-y-3 md:justify-end">
              {expertise.map((item) => (
                <StaggerItem key={item}>
                  <span className="text-xs font-semibold text-charcoal">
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
