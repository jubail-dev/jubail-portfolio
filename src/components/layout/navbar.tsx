"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";

import { Magnetic } from "@/components/motion";
import { EASE_EXPO } from "@/components/motion/variants";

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
  const reduceMotion = useReducedMotion();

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
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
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
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isMenuOpen]);

  if (pathname.startsWith("/admin")) return null;

  const linkClass = (id: string) => {
    const isActive = pathname === "/" && activeId === id;

    return [
      "relative py-2 text-[11px] font-bold uppercase tracking-[0.13em] transition-colors duration-300",
      isActive ? "text-primary" : "text-foreground-muted hover:text-foreground",
    ].join(" ");
  };

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[130] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <motion.header
        initial={false}
        animate={{ height: reduceMotion ? 76 : isScrolled ? 68 : 76 }}
        transition={{ type: "spring", stiffness: 320, damping: 36 }}
        className={[
          "sticky top-0 z-50 border-b transition-colors duration-500",
          isScrolled
            ? "border-border/70 bg-background/90 shadow-[0_10px_40px_-34px_rgba(23,26,24,0.55)] backdrop-blur-xl"
            : "border-border/50 bg-background/70 backdrop-blur-md",
        ].join(" ")}
      >
        <nav
          aria-label="Main navigation"
          className="relative mx-auto flex h-full max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10"
        >
          <Link
            href="/#home"
            onClick={closeMenu}
            aria-label="Jubail - Home"
            className="group shrink-0 text-xl font-extrabold tracking-[-0.07em] text-foreground"
          >
            JUBAIL
            <motion.span
              className="inline-block text-primary"
              animate={reduceMotion ? undefined : { rotate: [0, 90, 0] }}
              transition={{ duration: 0.7, ease: EASE_EXPO }}
              whileHover={reduceMotion ? undefined : { scale: 1.4 }}
            >
              .
            </motion.span>
          </Link>

          <div className="hidden items-center gap-5 xl:flex 2xl:gap-7">
            {navLinks.map((link) => {
              const isActive = pathname === "/" && activeId === link.id;

              return (
                <motion.div
                  key={link.id}
                  whileHover={reduceMotion ? undefined : { y: -2 }}
                  transition={{ type: "spring", stiffness: 420, damping: 28 }}
                >
                  <Link
                    href={`/${link.href}`}
                    aria-current={isActive ? "location" : undefined}
                    className={linkClass(link.id)}
                  >
                    {link.label}

                    {isActive ? (
                      <motion.span
                        layoutId="navbar-active-marker"
                        className="absolute right-0 bottom-0 left-0 h-[2px] rounded-full bg-primary"
                        transition={
                          reduceMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 420, damping: 36 }
                        }
                      />
                    ) : null}
                  </Link>
                </motion.div>
              );
            })}
          </div>

          <Magnetic className="hidden xl:inline-flex" strength={0.3}>
            <Link
              href="/#contact"
              data-cursor-label="Say hello"
              className="group inline-flex items-center gap-2 rounded-full bg-charcoal px-5 py-3 text-[11px] font-bold uppercase tracking-[0.1em] text-white transition-colors duration-300 hover:bg-primary-strong"
            >
              Contact Me
              <motion.span
                className="inline-flex"
                whileHover={reduceMotion ? undefined : { x: 3, y: -3 }}
              >
                <ArrowUpRight size={15} />
              </motion.span>
            </Link>
          </Magnetic>

          <button
            type="button"
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMenuOpen}
            aria-controls={MENU_ID}
            onClick={() => setIsMenuOpen((previous) => !previous)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-accent hover:text-primary-strong xl:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={isMenuOpen ? "close" : "open"}
                initial={reduceMotion ? false : { opacity: 0, rotate: -90 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, rotate: 90 }}
                transition={{ duration: 0.2, ease: EASE_EXPO }}
                className="inline-flex"
              >
                {isMenuOpen ? <X size={19} /> : <Menu size={19} />}
              </motion.span>
            </AnimatePresence>
          </button>

          <AnimatePresence>
            {isMenuOpen ? (
              <motion.div
                id={MENU_ID}
                initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
                transition={{ duration: 0.42, ease: EASE_EXPO }}
                className="absolute top-full right-0 left-0 overflow-hidden border-b border-border bg-surface shadow-xl xl:hidden"
              >
                <div className="mx-auto flex max-w-7xl flex-col px-5 py-6 sm:px-8">
                  <p className="eyebrow mb-4">Navigation</p>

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
                        "flex items-center justify-between border-b border-border/70 py-4 text-sm font-semibold transition-colors",
                        pathname === "/" && activeId === link.id
                          ? "text-primary"
                          : "text-foreground hover:text-primary-strong",
                      ].join(" ")}
                    >
                      <span>{link.label}</span>
                      <span className="font-mono text-[10px] font-medium text-foreground-muted">
                        0{index + 1}
                      </span>
                    </Link>
                  ))}

                  <Link
                    href="/#contact"
                    onClick={closeMenu}
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-charcoal px-5 py-4 text-xs font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-primary-strong"
                  >
                    Contact Me
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </nav>
      </motion.header>
    </>
  );
}
