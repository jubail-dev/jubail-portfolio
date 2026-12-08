import Link from "next/link";
import { cacheLife } from "next/cache";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import {
  FaFacebook,
  FaGithub,
  FaLinkedin,
  FaTwitter,
} from "react-icons/fa";

import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { safeProfile, safeSettings } from "@/lib/public-data";
import { resolveSocialLinks } from "@/lib/social-links";

const navigationLinks = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Education", href: "/#education" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/#contact" },
];

async function getCopyrightYear(): Promise<number> {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export default async function Footer() {
  const [profile, settings, year] = await Promise.all([
    safeProfile(),
    safeSettings(),
    getCopyrightYear(),
  ]);

  const fullName = profile?.fullName || settings?.websiteTitle || "Jubail";
  const designation = profile?.professionalDesignation || "Developer";
  const resolvedSocials = resolveSocialLinks(profile, settings);

  const socialLinks = [
    { label: "GitHub", href: resolvedSocials.github, icon: FaGithub },
    { label: "LinkedIn", href: resolvedSocials.linkedin, icon: FaLinkedin },
    { label: "Facebook", href: resolvedSocials.facebook, icon: FaFacebook },
    { label: "Twitter", href: resolvedSocials.twitter, icon: FaTwitter },
  ].filter(
    (link): link is { label: string; href: string; icon: typeof FaGithub } =>
      Boolean(link.href),
  );

  return (
    <footer className="border-t border-[#2C4034] bg-dark-surface">
      <div className="mx-auto max-w-7xl px-5 pt-20 pb-10 sm:px-8 lg:px-10 lg:pt-28">
        <Reveal className="grid gap-14 border-b border-[#2C4034] pb-16 lg:grid-cols-[1.4fr_1fr_1fr] lg:gap-20">
          <div>
            <p className="eyebrow !text-[#38B982] mb-5">Let&apos;s connect</p>

            <Link
              href="/#home"
              data-cursor-label="Home"
              className="group inline-flex text-4xl font-bold tracking-[-0.06em] text-[#F2F5F0] sm:text-5xl"
            >
              {fullName}
              <span className="text-[#38B982] transition-colors duration-300 group-hover:text-[#8FE6BC]">
                .
              </span>
            </Link>

            <p className="mt-4 text-sm font-semibold text-[#38B982]">
              {designation}
            </p>

            <p className="mt-5 max-w-md text-sm leading-7 text-[#A1ADA4]">
              {settings?.websiteDescription ||
                "Modern, responsive and user-friendly web experiences."}
            </p>
          </div>

          <div>
            <h2 className="eyebrow !text-[#38B982] mb-6">Index</h2>

            <nav aria-label="Footer navigation">
              <Stagger className="flex flex-col gap-3">
                {navigationLinks.map((link) => (
                  <StaggerItem key={link.label}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-2 text-sm font-semibold text-[#A1ADA4] transition-colors duration-300 hover:text-[#F2F5F0]"
                    >
                      <span className="h-px w-0 bg-[#38B982] transition-all duration-300 group-hover:w-5" />
                      {link.label}
                      <ArrowUpRight
                        size={13}
                        className="-translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                      />
                    </Link>
                  </StaggerItem>
                ))}
              </Stagger>
            </nav>
          </div>

          <div>
            <h2 className="eyebrow !text-[#38B982] mb-6">Elsewhere</h2>

            {socialLinks.length > 0 ? (
              <Stagger className="flex flex-wrap gap-3">
                {socialLinks.map(({ label, href, icon: Icon }) => (
                  <StaggerItem key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      data-cursor-label={label}
                      className="group flex h-11 w-11 items-center justify-center rounded-full border border-[#2C4034] text-[#A1ADA4] transition-all duration-300 hover:-translate-y-1 hover:border-[#38B982] hover:bg-[#38B982]-strong hover:text-[#101714]"
                    >
                      <Icon size={17} />
                    </a>
                  </StaggerItem>
                ))}
              </Stagger>
            ) : (
              <p className="text-sm leading-7 text-[#A1ADA4]">
                Social profiles will appear here once published.
              </p>
            )}

            {profile?.email ? (
              <a
                href={`mailto:${profile.email}`}
                className="mt-8 inline-flex items-center gap-2 border-b border-[#2C4034] pb-1 text-sm font-semibold text-[#F2F5F0] transition-colors hover:border-[#38B982] hover:text-[#8FE6BC]"
              >
                {profile.email}
                <ArrowUpRight size={14} />
              </a>
            ) : null}
          </div>
        </Reveal>

        <Reveal className="flex flex-col items-start justify-between gap-5 pt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-[#A1ADA4]">
            © {year} {fullName}. All rights reserved.
          </p>

          <Link
            href="/#home"
            className="group inline-flex items-center gap-3 text-xs font-semibold text-[#A1ADA4] transition-colors hover:text-[#8FE6BC]"
          >
            Back to Top
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#2C4034] transition-all duration-300 group-hover:-translate-y-1 group-hover:border-[#38B982] group-hover:bg-[#38B982]-strong group-hover:text-[#101714]">
              <ArrowUp size={15} />
            </span>
          </Link>
        </Reveal>
      </div>
    </footer>
  );
}
