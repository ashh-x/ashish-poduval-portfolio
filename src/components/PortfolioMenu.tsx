"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Github, Instagram, Linkedin, Mail } from "lucide-react";
import { CONNECT_DATA } from "@/data/portfolio";
import { MonogramLogo } from "./BrandMarks";

const JOURNEY_WORDS = ["CURIOSITY", "EXPERIMENTATION", "CREATION"] as const;

interface MenuNavItem {
  label: string;
  targetId: "hero" | "builder" | "beginning" | "connect";
  matchSections: readonly string[];
}

const MENU_NAV_ITEMS: MenuNavItem[] = [
  { label: "EXPLORE", targetId: "hero", matchSections: ["hero"] },
  { label: "MY PROJECTS", targetId: "builder", matchSections: ["builder", "toolkit"] },
  {
    label: "ABOUT ME",
    targetId: "beginning",
    matchSections: ["beginning", "developer", "whats-next"],
  },
  { label: "CONTACT", targetId: "connect", matchSections: ["connect"] },
];

/**
 * Full-screen typographic navigation curtain inspired by editorial poster layout.
 * Drops down over the page on MENU click in solid #00BFFF with monumental condensed typography.
 */
export function PortfolioMenu() {
  const [open, setOpen] = useState(false);
  const [activeSectionId, setActiveSectionId] = useState<string>("hero");
  const prefersReduced = Boolean(useReducedMotion());
  const navTimerRef = useRef<number | null>(null);
  const scrollLockRef = useRef({
    locked: false,
    htmlOverflow: "",
    bodyOverflow: "",
    htmlPaddingRight: "",
  });

  const lockScroll = useCallback(() => {
    if (scrollLockRef.current.locked) return;
    const html = document.documentElement;
    const scrollbarWidth = window.innerWidth - html.clientWidth;
    scrollLockRef.current = {
      locked: true,
      htmlOverflow: html.style.overflow,
      bodyOverflow: document.body.style.overflow,
      htmlPaddingRight: html.style.paddingRight,
    };
    html.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      html.style.paddingRight = `${scrollbarWidth}px`;
      html.style.setProperty("--menu-sb-offset", `${scrollbarWidth}px`);
    } else {
      html.style.removeProperty("--menu-sb-offset");
    }
  }, []);

  const unlockScroll = useCallback(() => {
    if (!scrollLockRef.current.locked) return;
    const html = document.documentElement;
    html.style.overflow = scrollLockRef.current.htmlOverflow;
    document.body.style.overflow = scrollLockRef.current.bodyOverflow;
    html.style.paddingRight = scrollLockRef.current.htmlPaddingRight;
    html.style.removeProperty("--menu-sb-offset");
    scrollLockRef.current.locked = false;
  }, []);

  const detectCurrentSection = useCallback(() => {
    const sectionIds = [
      "hero",
      "beginning",
      "developer",
      "builder",
      "toolkit",
      "whats-next",
      "connect",
    ];
    const vh = window.innerHeight || document.documentElement.clientHeight;
    let bestId = "hero";
    let bestVisible = -1;

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      const visible = Math.max(0, Math.min(rect.bottom, vh) - Math.max(rect.top, 0));
      if (visible > bestVisible) {
        bestVisible = visible;
        bestId = id;
      }
    }

    setActiveSectionId(bestId);
  }, []);

  const handleOpen = () => {
    detectCurrentSection();
    lockScroll();
    setOpen(true);
  };

  const handleToggle = () => {
    if (open) {
      setOpen(false);
    } else {
      handleOpen();
    }
  };

  // Close on Escape while open; keep scroll locked until curtain exit completes
  useEffect(() => {
    if (!open) return;
    lockScroll();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, lockScroll]);

  // Safety cleanup on unmount
  useEffect(() => {
    return () => {
      if (navTimerRef.current !== null) {
        window.clearTimeout(navTimerRef.current);
      }
      unlockScroll();
    };
  }, [unlockScroll]);

  const navigateToSection = useCallback(
    (sectionId: string) => {
      if (navTimerRef.current !== null) {
        window.clearTimeout(navTimerRef.current);
      }
      setOpen(false);
      navTimerRef.current = window.setTimeout(() => {
        navTimerRef.current = null;
        unlockScroll();
        const target = document.getElementById(sectionId);
        target?.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
      }, prefersReduced ? 0 : 220);
    },
    [prefersReduced, unlockScroll],
  );

  const { email, githubUrl, linkedinUrl, instagramUrl } = CONNECT_DATA.links;

  return (
    <>
      {/* Unified Fixed MENU / CLOSE Toggle locked in the exact same screen coordinates */}
      <button
        type="button"
        onClick={handleToggle}
        aria-expanded={open}
        aria-controls="portfolio-fullscreen-menu"
        aria-label={open ? "Close full-screen portfolio menu" : "Open portfolio navigation menu"}
        style={{ marginRight: "var(--menu-sb-offset, 0px)" }}
        className={`fixed top-14 right-5 z-[60] inline-flex min-w-[84px] items-center justify-center overflow-hidden border px-3.5 py-1.5 font-mono text-xs font-bold tracking-[0.2em] uppercase transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4E000] sm:top-16 sm:right-10 md:right-14 lg:right-16 ${
          open
            ? "border-white/75 bg-[#00BFFF] text-white hover:border-[#F4E000] hover:bg-[#F4E000] hover:text-[#0B2D6B]"
            : "border-[#071B42]/25 bg-[#00BFFF] text-[#071B42] hover:border-[#F4E000] hover:bg-[#F4E000] hover:text-[#0B2D6B]"
        }`}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={open ? "CLOSE" : "MENU"}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: open ? 8 : -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: open ? -8 : 8 }}
            transition={{ duration: prefersReduced ? 0 : 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="block leading-none"
          >
            {open ? "CLOSE" : "MENU"}
          </motion.span>
        </AnimatePresence>
      </button>

      {/* Full-Screen Solid Deep Sky Blue (#00BFFF) Curtain Overlay */}
      <AnimatePresence onExitComplete={unlockScroll}>
        {open ? (
          <motion.div
            id="portfolio-fullscreen-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Full-screen portfolio navigation"
            initial={prefersReduced ? { opacity: 1, y: "0%" } : { y: "-100%" }}
            animate={{ opacity: 1, y: "0%" }}
            exit={prefersReduced ? { opacity: 0 } : { y: "-100%" }}
            transition={{
              duration: prefersReduced ? 0 : 0.62,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ backgroundColor: "#00BFFF", willChange: "transform" }}
            className="fixed inset-0 z-50 flex flex-col justify-between overflow-x-hidden overflow-y-auto bg-[#00BFFF] text-white"
          >
            {/* Full-Width Top Navigation Bar matching Hero spacing above shared CLOSE/MENU slot */}
            <header className="relative flex w-full shrink-0 items-center justify-between px-5 pt-8 pb-3 sm:px-10 sm:pt-10 md:px-14 md:pt-8 lg:px-16">
              <div className="flex items-center gap-6 sm:gap-12 lg:gap-20">
                <button
                  type="button"
                  onClick={() => navigateToSection("hero")}
                  aria-label="Go to portfolio Hero section"
                  className="font-mono text-xs font-bold tracking-[0.16em] text-white uppercase transition-colors hover:text-[#F4E000] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4E000] sm:text-sm"
                >
                  ASP.
                </button>
                <span className="font-mono text-[11px] font-medium tracking-[0.16em] text-white uppercase sm:text-xs">
                  MY PORTFOLIO.
                </span>
              </div>

              {/* Center Personal Emblem */}
              <button
                type="button"
                onClick={() => navigateToSection("hero")}
                aria-label="Return to top of portfolio"
                className="hidden transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4E000] md:absolute md:left-1/2 md:block md:-translate-x-1/2"
              >
                <MonogramLogo className="h-8 w-8 lg:h-9 lg:w-9" />
              </button>

              <div
                style={{ marginRight: "var(--menu-sb-offset, 0px)" }}
                className="flex items-center"
              >
                <span className="hidden font-mono text-xs font-medium tracking-[0.16em] text-white uppercase sm:inline">
                  PORTFOLIO / 2026
                </span>
              </div>
            </header>

            {/* Full-Width Monumental Typographic Composition matching Reference Frame 00:00 */}
            <div className="flex w-full flex-1 flex-col justify-center gap-8 px-5 py-6 sm:px-8 md:flex-row md:items-center md:justify-between md:gap-8 lg:px-10 lg:py-4 xl:px-12">
              {/* Left & Central Monumental Words + Top-Left "MY JOURNEY" Label */}
              <div className="flex min-w-0 flex-col gap-3 md:gap-4 lg:flex-row lg:items-start lg:gap-8 xl:gap-10">
                <span className="shrink-0 whitespace-nowrap pt-1 font-sans text-xs font-medium tracking-[0.04em] text-white sm:text-sm lg:pt-2.5">
                  MY JOURNEY
                </span>

                <div className="flex flex-col items-start select-none">
                  {JOURNEY_WORDS.map((word, index) => (
                    <motion.span
                      key={word}
                      initial={
                        prefersReduced ? { opacity: 1 } : { opacity: 0, y: 22 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: prefersReduced ? 0 : 0.42,
                        delay: prefersReduced ? 0 : 0.14 + index * 0.07,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="block whitespace-nowrap font-[family-name:var(--font-condensed)] text-[clamp(3.6rem,14.2vw,5.2rem)] font-normal leading-[0.82] tracking-[0.005em] text-white uppercase sm:text-[clamp(4.4rem,10.5vw,6rem)] md:text-[clamp(5rem,9.2vw,6.8rem)] lg:text-[clamp(6.2rem,min(9.5vw,17svh),8.4rem)] xl:text-[clamp(7.8rem,min(10.2vw,20.5svh),12rem)]"
                    >
                      {word}
                    </motion.span>
                  ))}
                </div>
              </div>

              {/* Right-Side Stacked Navigation Links & Lower-Right Social Links */}
              <div className="flex shrink-0 flex-col justify-between gap-7 md:mr-6 md:items-start md:gap-9 lg:mr-12 lg:gap-10 xl:mr-20">
                <nav
                  aria-label="Primary portfolio destinations"
                  className="flex flex-col items-start gap-0.5 sm:gap-1"
                >
                  {MENU_NAV_ITEMS.map((item, index) => {
                    const isActive = item.matchSections.includes(activeSectionId);
                    return (
                      <motion.button
                        key={item.label}
                        type="button"
                        onClick={() => navigateToSection(item.targetId)}
                        initial={
                          prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }
                        }
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: prefersReduced ? 0 : 0.38,
                          delay: prefersReduced ? 0 : 0.18 + index * 0.06,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        aria-current={isActive ? "page" : undefined}
                        className={`whitespace-nowrap text-left font-[family-name:var(--font-condensed)] text-[clamp(2.3rem,6.5vw,2.9rem)] font-normal leading-[0.88] tracking-[0.005em] uppercase transition-all duration-200 hover:translate-x-1.5 hover:text-[#F4E000] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4E000] md:text-[clamp(2.4rem,3.8vw,3.8rem)] ${
                          isActive ? "text-[#F4E000]" : "text-white"
                        }`}
                      >
                        {item.label}
                      </motion.button>
                    );
                  })}
                </nav>

                {/* Lower-Right Clean White Social Icons reading from CONNECT_DATA.links */}
                <div
                  aria-label="Social links"
                  className="flex items-center gap-4 pt-1"
                >
                  {githubUrl ? (
                    <a
                      href={githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub profile"
                      className="text-white transition-colors hover:text-[#F4E000] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4E000]"
                    >
                      <Github className="h-5 w-5 sm:h-6 sm:w-6" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => navigateToSection("connect")}
                      aria-label="GitHub contact details"
                      className="text-white transition-colors hover:text-[#F4E000] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4E000]"
                    >
                      <Github className="h-5 w-5 sm:h-6 sm:w-6" />
                    </button>
                  )}

                  {linkedinUrl ? (
                    <a
                      href={linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn profile"
                      className="text-white transition-colors hover:text-[#F4E000] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4E000]"
                    >
                      <Linkedin className="h-5 w-5 sm:h-6 sm:w-6" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => navigateToSection("connect")}
                      aria-label="LinkedIn contact details"
                      className="text-white transition-colors hover:text-[#F4E000] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4E000]"
                    >
                      <Linkedin className="h-5 w-5 sm:h-6 sm:w-6" />
                    </button>
                  )}

                  {email ? (
                    <a
                      href={`mailto:${email}`}
                      aria-label="Send email"
                      className="text-white transition-colors hover:text-[#F4E000] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4E000]"
                    >
                      <Mail className="h-5 w-5 sm:h-6 sm:w-6" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => navigateToSection("connect")}
                      aria-label="Email contact details"
                      className="text-white transition-colors hover:text-[#F4E000] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4E000]"
                    >
                      <Mail className="h-5 w-5 sm:h-6 sm:w-6" />
                    </button>
                  )}

                  {instagramUrl ? (
                    <a
                      href={instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram profile"
                      className="text-white transition-colors hover:text-[#F4E000] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4E000]"
                    >
                      <Instagram className="h-5 w-5 sm:h-6 sm:w-6" />
                    </a>
                  ) : null}
                </div>
              </div>
            </div>

            <div className="h-4 shrink-0 sm:h-6" aria-hidden="true" />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
