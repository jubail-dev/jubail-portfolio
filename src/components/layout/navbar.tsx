
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Education", href: "#education", id: "education" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Contact", href: "#contact", id: "contact" },
] as const;

type SectionId = (typeof navLinks)[number]["id"];

type NavbarTheme = {
  background: string;
  foreground: string;
  muted: string;
  accent: string;
  accentForeground: string;
  border: string;
  indicator: string;
  drawerBackground: string;
  drawerForeground: string;
  drawerMuted: string;
};

const sectionThemes: Record<SectionId, NavbarTheme> = {
  // 01 — Porcelain White
  home: {
    background: "#FFFFFF",
    foreground: "#292B28",
    muted: "#85847E",
    accent: "#A77E4C",
    accentForeground: "#FFFFFF",
    border: "rgba(41, 43, 40, 0.10)",
    indicator: "#A77E4C",
    drawerBackground: "#FFFFFF",
    drawerForeground: "#292B28",
    drawerMuted: "#85847E",
  },

  // 02 — Soft Eucalyptus
  about: {
    background: "#F0F4EF",
    foreground: "#304239",
    muted: "#829087",
    accent: "#64836C",
    accentForeground: "#FFFFFF",
    border: "rgba(48, 66, 57, 0.10)",
    indicator: "#64836C",
    drawerBackground: "#F0F4EF",
    drawerForeground: "#304239",
    drawerMuted: "#829087",
  },

  // 03 — Mist Blue
  skills: {
    background: "#EAF1F2",
    foreground: "#34464C",
    muted: "#7D9095",
    accent: "#668A91",
    accentForeground: "#FFFFFF",
    border: "rgba(52, 70, 76, 0.10)",
    indicator: "#668A91",
    drawerBackground: "#EAF1F2",
    drawerForeground: "#34464C",
    drawerMuted: "#7D9095",
  },

  // 04 — Champagne Cream
  education: {
    background: "#F5EFE5",
    foreground: "#514333",
    muted: "#95836F",
    accent: "#AA8255",
    accentForeground: "#FFFFFF",
    border: "rgba(81, 67, 51, 0.10)",
    indicator: "#AA8255",
    drawerBackground: "#F5EFE5",
    drawerForeground: "#514333",
    drawerMuted: "#95836F",
  },

  // 05 — Soft Mauve
  experience: {
    background: "#F0EDF1",
    foreground: "#453B4A",
    muted: "#8D8291",
    accent: "#89748F",
    accentForeground: "#FFFFFF",
    border: "rgba(69, 59, 74, 0.10)",
    indicator: "#89748F",
    drawerBackground: "#F0EDF1",
    drawerForeground: "#453B4A",
    drawerMuted: "#8D8291",
  },

  // 06 — Mineral Sage
  projects: {
    background: "#F1F0E9",
    foreground: "#3F4439",
    muted: "#888A7C",
    accent: "#85845E",
    accentForeground: "#FFFFFF",
    border: "rgba(63, 68, 57, 0.10)",
    indicator: "#85845E",
    drawerBackground: "#F1F0E9",
    drawerForeground: "#3F4439",
    drawerMuted: "#888A7C",
  },

  // 07 — Warm Blush
  contact: {
    background: "#F8EEE9",
    foreground: "#514039",
    muted: "#99847A",
    accent: "#B77E67",
    accentForeground: "#FFFFFF",
    border: "rgba(81, 64, 57, 0.10)",
    indicator: "#B77E67",
    drawerBackground: "#F8EEE9",
    drawerForeground: "#514039",
    drawerMuted: "#99847A",
  },
};

const transition = {
  duration: 0.45,
  ease: [0.22, 1, 0.36, 1] as const,
};

export default function Navbar() {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();

  const [activeId, setActiveId] = useState<SectionId>("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const isAdminRoute = pathname.startsWith("/admin");
  const theme = sectionThemes[activeId];

  const updateActiveSection = useCallback(() => {
    const scrollPosition = window.scrollY;
    const activationPoint = scrollPosition + 150;

    setIsScrolled(scrollPosition > 12);

    if (
      window.innerHeight + scrollPosition >=
      document.documentElement.scrollHeight - 40
    ) {
      setActiveId("contact");
      return;
    }

    let currentSection: SectionId = "home";

    for (const item of navLinks) {
      const section = document.getElementById(item.id);

      if (!section) continue;

      const sectionTop =
        section.getBoundingClientRect().top + scrollPosition;

      if (sectionTop <= activationPoint) {
        currentSection = item.id;
      }
    }

    setActiveId(currentSection);
  }, []);

  useEffect(() => {
    if (isAdminRoute) return;

    let animationFrame = 0;

    const handleScroll = () => {
      if (animationFrame) return;

      animationFrame = window.requestAnimationFrame(() => {
        updateActiveSection();
        animationFrame = 0;
      });
    };

    updateActiveSection();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);

      if (animationFrame) {
        window.cancelAnimationFrame(animationFrame);
      }
    };
  }, [isAdminRoute, updateActiveSection]);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isMenuOpen]);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  if (isAdminRoute) return null;

  const closeMenu = () => setIsMenuOpen(false);

  const scrollToSection = (id: SectionId) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: shouldReduceMotion ? "auto" : "smooth",
      block: "start",
    });

    setActiveId(id);
    closeMenu();
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-5 focus:py-3 focus:text-black focus:shadow-xl"
      >
        Skip to content
      </a>

      <motion.header
        initial={false}
        animate={{
          backgroundColor: theme.background,
          borderColor: theme.border,
          boxShadow: isScrolled
            ? "0 8px 30px rgba(42, 44, 40, 0.075)"
            : "0 2px 12px rgba(42, 44, 40, 0.025)",
        }}
        transition={
          shouldReduceMotion ? { duration: 0 } : transition
        }
        className="fixed inset-x-0 top-0 z-50 border-b"
        style={{
          color: theme.foreground,
          isolation: "isolate",
        }}
      >
        <nav
          aria-label="Main navigation"
          className="mx-auto flex h-[76px] max-w-[1600px] items-center justify-between px-5 sm:px-8 lg:h-[82px] lg:px-12 xl:px-16"
        >
          {/* Logo */}
          <Link
            href="/#home"
            onClick={() => scrollToSection("home")}
            aria-label="Jubail - Home"
            className="group relative z-10 flex shrink-0 items-center gap-2.5"
          >
            <motion.span
              animate={{ color: theme.foreground }}
              transition={
                shouldReduceMotion ? { duration: 0 } : transition
              }
              className="text-[23px] font-bold tracking-[-1.5px] sm:text-[26px]"
            >
              jubail
              <motion.span
                animate={{ color: theme.accent }}
                transition={
                  shouldReduceMotion ? { duration: 0 } : transition
                }
              >
                .
              </motion.span>
            </motion.span>

            <motion.span
              animate={{ backgroundColor: theme.accent }}
              transition={
                shouldReduceMotion ? { duration: 0 } : transition
              }
              className="h-1.5 w-1.5 rounded-full"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const isActive = activeId === link.id;

              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => scrollToSection(link.id)}
                  aria-current={isActive ? "location" : undefined}
                  className="group relative rounded-full px-3 py-2.5 text-[12px] font-medium tracking-[0.01em] transition-colors duration-300 xl:px-3.5 xl:text-[13px]"
                  style={{
                    color: isActive ? theme.accent : theme.muted,
                  }}
                >
                  <span className="relative z-10">{link.label}</span>

                  <AnimatePresence>
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-indicator"
                        initial={
                          shouldReduceMotion ? false : { opacity: 0 }
                        }
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : transition
                        }
                        className="absolute inset-x-2 bottom-0 h-[2px] rounded-full"
                        style={{
                          backgroundColor: theme.indicator,
                        }}
                      />
                    )}
                  </AnimatePresence>
                </button>
              );
            })}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <motion.button
              type="button"
              onClick={() => scrollToSection("contact")}
              whileHover={
                shouldReduceMotion ? undefined : { y: -2 }
              }
              whileTap={
                shouldReduceMotion ? undefined : { scale: 0.97 }
              }
              animate={{
                backgroundColor: theme.accent,
                color: theme.accentForeground,
              }}
              transition={
                shouldReduceMotion ? { duration: 0 } : transition
              }
              className="group inline-flex items-center gap-2 rounded-full px-5 py-3 text-[12px] font-semibold shadow-sm xl:px-6 xl:text-[13px]"
            >
              Let's Talk
              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </motion.button>
          </div>

          {/* Mobile Toggle */}
          <motion.button
            type="button"
            onClick={() =>
              setIsMenuOpen((previous) => !previous)
            }
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            animate={{
              color: theme.foreground,
              borderColor: theme.border,
              backgroundColor: theme.drawerBackground,
            }}
            transition={
              shouldReduceMotion ? { duration: 0 } : transition
            }
            className="relative z-[70] flex h-11 w-11 items-center justify-center rounded-full border lg:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              {isMenuOpen ? (
                <motion.span
                  key="close"
                  initial={
                    shouldReduceMotion
                      ? false
                      : { rotate: -90, opacity: 0 }
                  }
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  <X size={21} />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={
                    shouldReduceMotion
                      ? false
                      : { rotate: 90, opacity: 0 }
                  }
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  <Menu size={21} />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </nav>
      </motion.header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.button
              type="button"
              aria-label="Close navigation menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMenu}
              className="fixed inset-0 z-[55] bg-black/30 backdrop-blur-[3px] lg:hidden"
            />

            <motion.aside
              id="mobile-navigation"
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, y: -12, scale: 0.98 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : {
                      duration: 0.3,
                      ease: [0.22, 1, 0.36, 1],
                    }
              }
              className="fixed inset-x-3 top-[84px] z-[60] max-h-[calc(100dvh-100px)] overflow-y-auto rounded-2xl border p-5 shadow-2xl sm:inset-x-6 sm:p-7 lg:hidden"
              style={{
                backgroundColor: theme.drawerBackground,
                borderColor: theme.border,
                color: theme.drawerForeground,
              }}
            >
              <div className="mb-5 flex items-center justify-between">
                <span
                  className="text-[10px] font-semibold uppercase tracking-[0.24em]"
                  style={{ color: theme.drawerMuted }}
                >
                  Navigation
                </span>

                <span
                  className="text-[10px] font-medium tracking-wider"
                  style={{ color: theme.drawerMuted }}
                >
                  01 — 07
                </span>
              </div>

              <div className="flex flex-col">
                {navLinks.map((link, index) => {
                  const isActive = activeId === link.id;

                  return (
                    <motion.button
                      key={link.id}
                      type="button"
                      initial={
                        shouldReduceMotion
                          ? false
                          : { opacity: 0, x: -10 }
                      }
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: shouldReduceMotion
                          ? 0
                          : index * 0.035,
                      }}
                      onClick={() => scrollToSection(link.id)}
                      aria-current={
                        isActive ? "location" : undefined
                      }
                      className="flex items-center justify-between border-b py-4 text-left"
                      style={{ borderColor: theme.border }}
                    >
                      <span
                        className="flex items-center gap-3 text-[17px] font-medium"
                        style={{
                          color: isActive
                            ? theme.accent
                            : theme.drawerForeground,
                        }}
                      >
                        <span
                          className="text-[10px] tabular-nums"
                          style={{ color: theme.drawerMuted }}
                        >
                          0{index + 1}
                        </span>
                        {link.label}
                      </span>

                      {isActive && (
                        <motion.span
                          layoutId="mobile-active-indicator"
                          className="h-2 w-2 rounded-full"
                          style={{
                            backgroundColor: theme.indicator,
                          }}
                        />
                      )}
                    </motion.button>
                  );
                })}
              </div>

              <motion.button
                type="button"
                onClick={() => scrollToSection("contact")}
                whileTap={
                  shouldReduceMotion ? undefined : { scale: 0.98 }
                }
                animate={{
                  backgroundColor: theme.accent,
                  color: theme.accentForeground,
                }}
                transition={
                  shouldReduceMotion ? { duration: 0 } : transition
                }
                className="mt-6 flex w-full items-center justify-between rounded-xl px-5 py-4 text-sm font-semibold"
              >
                Start a Conversation
                <ArrowUpRight size={18} />
              </motion.button>

              <p
                className="mt-5 text-center text-[10px] tracking-[0.12em]"
                style={{ color: theme.drawerMuted }}
              >
                FULL-STACK WEB DEVELOPER · JUBAIL
              </p>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
