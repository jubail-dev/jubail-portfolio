import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import {
  FaFacebook,
  FaGithub,
  FaLinkedin,
  FaTwitter,
} from "react-icons/fa";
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

export default async function Footer() {
  const [profile, settings] = await Promise.all([safeProfile(), safeSettings()]);

  const fullName = profile?.fullName || settings?.websiteTitle || "Jubail";
  const designation = profile?.professionalDesignation || "Developer";

  const resolvedSocials = resolveSocialLinks(profile, settings);

  const socialLinks = [
    { label: "GitHub", href: resolvedSocials.github, icon: FaGithub },
    { label: "LinkedIn", href: resolvedSocials.linkedin, icon: FaLinkedin },
    { label: "Facebook", href: resolvedSocials.facebook, icon: FaFacebook },
    { label: "Twitter", href: resolvedSocials.twitter, icon: FaTwitter },
  ].filter((link): link is { label: string; href: string; icon: typeof FaGithub } =>
    Boolean(link.href),
  );

  return (
    <footer className="border-t border-line bg-[#080808]">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link href="/#home" className="inline-flex items-center gap-2 text-2xl font-bold tracking-tight text-white">
              {fullName}
              <span className="text-[#f5b813]">.</span>
            </Link>

            <p className="mt-3 text-sm font-medium text-[#f5b813]">{designation}</p>

            <p className="mt-5 max-w-md text-sm leading-7 text-gray-400">
              {settings?.websiteDescription ||
                "Modern, responsive and user-friendly web experiences."}
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-white">
              Quick Links
            </h2>

            <ul className="mt-6 space-y-4">
              {navigationLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="group inline-flex items-center gap-2 text-sm text-gray-400 transition-colors duration-200 hover:text-[#f5b813]">
                    {link.label}
                    <ArrowUpRight size={13} className="opacity-0 transition-opacity group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-white">
              Let&apos;s Connect
            </h2>

            <p className="mt-6 text-sm leading-7 text-gray-400">
              Feel free to connect through social platforms and share ideas.
            </p>

            {socialLinks.length > 0 ? (
              <div className="mt-6 flex flex-wrap items-center gap-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;

                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      title={social.label}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-gray-400 transition-all duration-300 hover:border-[#f5b813] hover:bg-[#f5b813] hover:text-black"
                    >
                      <Icon size={17} />
                    </a>
                  );
                })}
              </div>
            ) : null}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-5 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-center text-xs text-gray-500 sm:text-left">
            © {new Date().getFullYear()} {fullName}. All rights reserved.
          </p>

          <Link
            href="/#home"
            className="group inline-flex items-center gap-2 text-xs font-medium text-gray-400 transition-colors hover:text-[#f5b813]"
          >
            Back to Top
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 transition-all group-hover:border-[#f5b813] group-hover:bg-[#f5b813] group-hover:text-black">
              <ArrowUp size={15} />
            </span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
