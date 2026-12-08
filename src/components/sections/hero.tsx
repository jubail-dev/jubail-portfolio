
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
  Stagger,
  StaggerItem,
} from "@/components/motion";

import { OrganicField } from "@/components/sections/hero/architectural-field";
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
    (link): link is { label: string; href: string; icon: typeof FaGithub } =>
      Boolean(link.href),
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
      <OrganicField />

      <div className="relative z-10 mx-auto grid min-h-[calc(100svh-76px)] max-w-7xl grid-cols-1 items-center gap-8 px-5 pb-12 pt-14 sm:px-8 sm:pt-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-8 lg:px-10 lg:py-12 xl:gap-14">
        {/* LEFT: EDITORIAL CONTENT */}
        <Stagger className="flex w-full flex-col items-center text-center lg:items-start lg:text-left">
          <StaggerItem>
            <div className="mb-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <span className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-surface/75 px-3.5 py-2 shadow-[0_10px_30px_-24px_rgba(20,29,24,0.5)] backdrop-blur-md">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent/50" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                </span>
                <span className="font-mono text-[10px] font-semibold tracking-[0.2em] text-primary uppercase">
                  {profile?.professionalAvailability ||
                    "Available for opportunities"}
                </span>
              </span>

              <span className="font-mono text-[10px] font-semibold tracking-[0.24em] text-foreground-muted uppercase">
                {designation}
              </span>
            </div>
          </StaggerItem>

          <StaggerItem>
            <p className="mb-5 text-sm font-semibold tracking-wide text-foreground-muted sm:text-base">
              Hello, I&apos;m{" "}
              <span className="text-foreground">{fullName}</span>
            </p>
          </StaggerItem>

          <StaggerItem>
            <h1 className="display-heading max-w-3xl text-balance text-[clamp(2.7rem,6.2vw,5.8rem)] leading-[0.96] tracking-[-0.075em] text-foreground">
              <span className="block">
                <AnimatedText text="Building digital" delay={0.12} />
              </span>
              <span className="block text-primary">
                <AnimatedText text="experiences" delay={0.2} />
                <span className="text-foreground"> with intention.</span>
              </span>
            </h1>
          </StaggerItem>

          <StaggerItem>
            <p className="mx-auto mt-7 max-w-xl text-pretty text-base leading-8 text-foreground-secondary sm:mt-8 sm:text-lg lg:mx-0">
              {introduction}
            </p>
          </StaggerItem>

          <StaggerItem>
            <div className="mt-8 flex max-w-2xl flex-wrap items-center justify-center gap-3 sm:mt-9 lg:justify-start">
              <Magnetic strength={0.2}>
                <Link
                  href="/#projects"
                  data-cursor-label="View work"
                  className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-primary px-5 py-3.5 text-sm font-semibold text-white shadow-[0_20px_45px_-28px_rgba(12,91,62,0.85)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary-strong hover:shadow-[0_24px_50px_-25px_rgba(22,131,95,0.8)]"
                >
                  View My Work
                  <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/30 transition-colors group-hover:border-white/70">
                    <ArrowUpRight
                      size={15}
                      className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </span>
                </Link>
              </Magnetic>

              {profile?.resumePDF ? (
                <>
                  <a
                    href={profile.resumePDF}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor-label="Read CV"
                    className="inline-flex min-h-12 items-center gap-2 rounded-full border border-border bg-surface/65 px-5 py-3.5 text-sm font-semibold text-foreground transition-all duration-300 hover:border-accent hover:bg-surface hover:text-primary-strong"
                  >
                    <Eye size={16} />
                    View Resume
                  </a>

                  <ResumeLink
                    href={profile.resumePDF}
                    download
                    cursorLabel="Download"
                    className="inline-flex min-h-12 items-center gap-2 rounded-full border border-border bg-surface/65 px-5 py-3.5 text-sm font-semibold text-foreground transition-all duration-300 hover:border-accent hover:bg-surface hover:text-primary-strong"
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
              <div className="mt-7 flex items-center justify-center gap-2.5 lg:justify-start">
                <span className="eyebrow mr-1">Find me on</span>

                {socials.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit my ${label} profile`}
                    data-cursor-label={label}
                    className="flex h-9 w-9 items-center justify-center rounded-full text-foreground-muted transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-soft hover:text-primary-strong"
                  >
                    <Icon size={17} />
                  </a>
                ))}
              </div>
            </StaggerItem>
          ) : null}
        </Stagger>

        {/* RIGHT: ARCHITECTURAL PORTRAIT */}
        <div className="relative mx-auto mt-2 w-full max-w-[560px] lg:mt-0 lg:max-w-none">
          <Parallax distance={14}>
            <ImageReveal>
              <div className="relative mx-auto h-[390px] w-full overflow-hidden sm:h-[490px] lg:h-[570px] xl:h-[620px]">
                {/* Soft portrait atmosphere */}
                <div className="absolute inset-x-[5%] bottom-0 top-[7%] rounded-t-[48%] border border-white/70 bg-[linear-gradient(155deg,rgba(255,255,255,.62),rgba(223,233,223,.58)_42%,rgba(167,185,172,.42)_72%,rgba(228,214,180,.36))] shadow-[inset_0_1px_0_rgba(255,255,255,.8),0_30px_90px_-55px_rgba(17,107,74,.35)]" />

                {/* Inner architectural arch */}
                <div className="absolute inset-x-[10%] bottom-0 top-[12%] rounded-t-[48%] border border-white/75 bg-[linear-gradient(180deg,rgba(255,255,255,.22),rgba(255,255,255,.02)_55%,rgba(22,131,95,.06))]" />

                <div className="absolute inset-x-[15%] bottom-0 top-[17%] rounded-t-[48%] border border-primary/[0.09]" />

                {/* Sculpted light behind portrait */}
                <div className="absolute left-1/2 top-[19%] h-[55%] w-[72%] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(255,253,249,.95),rgba(167,185,172,.25)_52%,transparent_76%)] blur-xl" />

                <div className="absolute bottom-[3%] left-[2%] h-[35%] w-[35%] rounded-full bg-[#E4D6B4]/45 blur-3xl" />

                <div className="absolute bottom-[5%] right-[2%] h-[40%] w-[35%] rounded-full bg-[#A7B9AC]/50 blur-3xl" />

                {/* Portrait */}
                <Image
                  src={photo}
                  alt={`${fullName}, ${designation}`}
                  fill
                  priority
                  data-preloader-critical
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 48vw, 560px"
                  className="relative z-10 object-contain object-bottom drop-shadow-[0_28px_28px_rgba(20,29,24,0.18)]"
                />

                {/* Architectural base */}
                <div className="absolute bottom-[2%] left-[12%] right-[12%] z-20 h-px bg-gradient-to-r from-transparent via-primary/35 to-transparent" />

                <div className="absolute bottom-[2%] left-1/2 z-20 h-2 w-2 -translate-x-1/2 rounded-full border border-primary/35 bg-surface" />
              </div>
            </ImageReveal>
          </Parallax>

          {/* Floating identity label */}
          <div className="absolute left-0 top-[21%] hidden rounded-xl border border-white/80 bg-surface/75 px-4 py-3 shadow-[0_15px_45px_-25px_rgba(23,32,28,.25)] backdrop-blur-xl sm:block lg:left-[-5%]">
            <span className="block font-mono text-[8px] tracking-[0.25em] text-foreground-muted uppercase">
              Identity
            </span>
            <span className="mt-1 block text-sm font-semibold text-foreground">
              {fullName}
            </span>
          </div>

          {/* Floating profession label */}
          <div className="absolute bottom-[16%] right-0 hidden rounded-xl border border-white/80 bg-surface/75 px-4 py-3 shadow-[0_15px_45px_-25px_rgba(23,32,28,.25)] backdrop-blur-xl sm:block lg:right-[-3%]">
            <span className="block font-mono text-[8px] tracking-[0.25em] text-foreground-muted uppercase">
              Focus
            </span>
            <span className="mt-1 block text-sm font-semibold text-primary">
              {designation}
            </span>
          </div>
        </div>
      </div>

      {/* TOOLKIT */}
      {expertise.length > 0 ? (
        <div className="relative z-10 border-t border-border bg-surface-tinted/55">
          <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-6 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
            <div className="flex shrink-0 items-center justify-center gap-3 md:justify-start">
              <ArrowDownRight size={17} className="text-primary" />
              <span className="eyebrow">My Toolkit</span>
              <span className="font-mono text-[9px] tracking-[0.2em] text-foreground-muted">
                / {String(expertise.length).padStart(2, "0")}
              </span>
            </div>

            <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 md:justify-end">
              {expertise.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-foreground"
                >
                  <span className="h-1 w-1 bg-primary" aria-hidden="true" />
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
