
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Education", href: "#education", id: "education" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Contact", href: "#contact", id: "contact" },
];

const MENU_ID = "portfolio-mobile-navigation";

export default function Navbar() {
  const pathname = usePathname();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    queueMicrotask(() => setIsMenuOpen(false));
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;

    const sections = navLinks
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top,
          );

        if (visibleSections.length) {
          setActiveId(visibleSections[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -65% 0px",
        threshold: 0,
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isMenuOpen]);

  if (pathname.startsWith("/admin")) return null;

  const linkClass = (id: string) => {
    const isActive = pathname === "/" && activeId === id;

    return [
      "relative py-2 text-[11px] font-bold uppercase tracking-[0.13em]",
      "transition-colors duration-200",
      isActive
        ? "text-accent"
        : "text-muted hover:text-charcoal",
    ].join(" ");
  };

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[110] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <header
        className={[
          "sticky top-0 z-50 border-b transition-all duration-300",
          isScrolled
            ? "border-line bg-ink/95 shadow-sm backdrop-blur-xl"
            : "border-line/60 bg-ink/85 backdrop-blur-lg",
        ].join(" ")}
      >
        <nav
          aria-label="Main navigation"
          className="relative mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10"
        >
        {/* Brand */}
        <Link
          href="/#home"
          onClick={closeMenu}
          aria-label="Jubail - Home"
          className="shrink-0 text-xl font-extrabold tracking-[-0.07em] text-charcoal"
        >
          JUBAIL<span className="text-accent">.</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-5 xl:flex 2xl:gap-7">
          {navLinks.map((link) => (
            <Link
              key={link.id}
              href={`/${link.href}`}
              aria-current={
                pathname === "/" && activeId === link.id
                  ? "location"
                  : undefined
              }
              className={linkClass(link.id)}
            >
              {link.label}

              {pathname === "/" && activeId === link.id && (
                <span className="absolute right-0 bottom-0 left-0 h-[2px] rounded-full bg-accent" />
              )}
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <Link
          href="/#contact"
          className="hidden items-center gap-2 rounded-full bg-charcoal px-5 py-3 text-[11px] font-bold uppercase tracking-[0.1em] text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent xl:inline-flex"
        >
          Contact Me
          <ArrowUpRight size={15} />
        </Link>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          aria-controls={MENU_ID}
          onClick={() => setIsMenuOpen((previous) => !previous)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-charcoal transition-colors hover:border-accent hover:text-accent xl:hidden"
        >
          {isMenuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div
            id={MENU_ID}
            className="absolute top-full right-0 left-0 border-b border-line bg-surface px-5 py-6 shadow-xl sm:px-8 xl:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col">
              <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-muted">
                Navigation
              </p>

              {navLinks.map((link, index) => (
                <Link
                  key={link.id}
                  href={`/${link.href}`}
                  onClick={closeMenu}
                  aria-current={
                    pathname === "/" && activeId === link.id
                      ? "location"
                      : undefined
                  }
                  className={[
                    "flex items-center justify-between border-b border-line/70 py-4",
                    "text-sm font-semibold transition-colors",
                    pathname === "/" && activeId === link.id
                      ? "text-accent"
                      : "text-charcoal hover:text-accent",
                  ].join(" ")}
                >
                  <span>{link.label}</span>
                  <span className="text-[10px] font-medium text-muted">
                    0{index + 1}
                  </span>
                </Link>
              ))}

              <Link
                href="/#contact"
                onClick={closeMenu}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-charcoal px-5 py-4 text-xs font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-accent"
              >
                Contact Me
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        )}
        </nav>
      </header>
    </>
  );
}
