"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUp, Menu, X } from "lucide-react";
import { PORTFOLIO_CHAPTERS, type NavChapter } from "@/data/portfolio";
import { MonogramLogo } from "./BrandMarks";

export function SidebarNavigation() {
  const [activeId, setActiveId] = useState<string>("hero");
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const sections = PORTFOLIO_CHAPTERS.map((ch) => document.getElementById(ch.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );

    if (sections.length === 0) return;

    let rafId: number | null = null;

    const updateActiveChapter = () => {
      rafId = null;
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const docHeight = document.documentElement.scrollHeight;
      const headerOffset = window.innerWidth < 768 ? 56 : 0;

      // Ensure final chapter activates cleanly at document bottom
      if (window.scrollY + vh >= docHeight - 4) {
        setActiveId(sections[sections.length - 1].id);
        return;
      }

      // Select the chapter occupying the greatest share of the active viewport
      let bestId = sections[0].id;
      let bestVisible = -1;
      const focalY = headerOffset + (vh - headerOffset) * 0.38;

      for (const sec of sections) {
        const rect = sec.getBoundingClientRect();
        const visibleTop = Math.max(rect.top, headerOffset);
        const visibleBottom = Math.min(rect.bottom, vh);
        const visible = Math.max(0, visibleBottom - visibleTop);

        if (visible > bestVisible) {
          bestVisible = visible;
          bestId = sec.id;
        } else if (visible === bestVisible && rect.top <= focalY && rect.bottom >= focalY) {
          bestId = sec.id;
        }
      }

      setActiveId(bestId);
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateActiveChapter);
    };

    updateActiveChapter();

    const observer = new IntersectionObserver(scheduleUpdate, {
      threshold: [0, 0.2, 0.5, 0.85],
    });

    sections.forEach((sec) => observer.observe(sec));
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("scrollend", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("scrollend", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  const activeIndex = Math.max(
    0,
    PORTFOLIO_CHAPTERS.findIndex((ch) => ch.id === activeId),
  );
  const activeChapter: NavChapter = PORTFOLIO_CHAPTERS[activeIndex] ?? PORTFOLIO_CHAPTERS[0];
  const progressPercent = ((activeIndex + 1) / PORTFOLIO_CHAPTERS.length) * 100;

  const scrollToSection = (id: string) => {
    const wasMobileOpen = mobileOpen;
    setMobileOpen(false);
    const performScroll = () => {
      const target = document.getElementById(id);
      if (!target) return;
      const mobileHeaderOffset = window.innerWidth < 768 ? 56 : 0;
      const top =
        target.getBoundingClientRect().top + window.scrollY - mobileHeaderOffset;
      window.scrollTo({
        top: Math.max(0, top),
        behavior: prefersReduced ? "auto" : "smooth",
      });
    };

    if (wasMobileOpen) {
      setTimeout(performScroll, 60);
    } else {
      performScroll();
    }
  };

  const handleStepNavigation = () => {
    const isLast = activeIndex >= PORTFOLIO_CHAPTERS.length - 1;
    const nextChapter = isLast
      ? PORTFOLIO_CHAPTERS[0]
      : PORTFOLIO_CHAPTERS[activeIndex + 1];
    scrollToSection(nextChapter.id);
  };

  return (
    <>
      {/* Desktop Fixed Vertical Sidebar */}
      <aside
        aria-label="Primary chapter navigation"
        className="fixed inset-y-0 left-0 z-40 hidden w-20 flex-col items-center justify-between border-r border-[#F8F8F8]/15 bg-[#071B42]/95 py-6 backdrop-blur-sm md:flex"
      >
        {/* Top-left yellow sidebar accent */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 w-[3px] bg-[#F4E000]"
          animate={{ height: `${progressPercent}%` }}
          transition={{ duration: prefersReduced ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Top Monogram */}
        <button
          type="button"
          onClick={() => scrollToSection("hero")}
          aria-label="Scroll to Hero section"
          className="group relative flex h-12 w-12 items-center justify-center rounded-sm transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4E000]"
        >
          <MonogramLogo className="h-9 w-9" />
        </button>

        {/* Chapter Numbers 00–06 */}
        <nav aria-label="Portfolio sections" className="flex flex-col items-center gap-2.5">
          {PORTFOLIO_CHAPTERS.map((chapter) => {
            const isActive = chapter.id === activeId;
            return (
              <div key={chapter.id} className="group relative flex items-center">
                <button
                  type="button"
                  onClick={() => scrollToSection(chapter.id)}
                  aria-current={isActive ? "step" : undefined}
                  aria-label={`${chapter.number} — ${chapter.label}`}
                  className="relative flex h-8 w-12 items-center justify-center font-mono text-xs font-semibold tracking-wider transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4E000]"
                >
                  {isActive && (
                    <motion.span
                      layoutId={prefersReduced ? undefined : "sidebar-active-pill"}
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-x-1.5 inset-y-0.5 rounded-full bg-[#F4E000]"
                    />
                  )}
                  <span
                    className={`relative z-10 transition-colors duration-200 ${
                      isActive
                        ? "font-bold text-[#0B2D6B]"
                        : "text-[#F8F8F8]/70 group-hover:text-[#F4E000]"
                    }`}
                  >
                    {chapter.number}
                  </span>
                </button>

                {/* Hover label popover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-16 whitespace-nowrap border border-[#F4E000]/50 bg-[#071B42] px-2.5 py-1 font-mono text-[11px] font-medium tracking-[0.14em] text-[#F8F8F8] opacity-0 shadow-lg transition-all duration-150 -translate-x-1 group-hover:translate-x-0 group-hover:opacity-100"
                >
                  <span className="text-[#F4E000]">{chapter.number}</span> — {chapter.label}
                </span>
              </div>
            );
          })}
        </nav>

        {/* Bottom Step Button */}
        <button
          type="button"
          onClick={handleStepNavigation}
          aria-label={
            activeIndex >= PORTFOLIO_CHAPTERS.length - 1
              ? "Back to top"
              : "Scroll to next section"
          }
          className="group flex h-10 w-10 items-center justify-center rounded-full border border-[#F8F8F8]/25 text-[#F8F8F8]/80 transition-colors hover:border-[#F4E000] hover:bg-[#F4E000] hover:text-[#0B2D6B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4E000]"
        >
          {activeIndex >= PORTFOLIO_CHAPTERS.length - 1 ? (
            <ArrowUp className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
          ) : (
            <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
          )}
        </button>
      </aside>

      {/* Mobile Compact Header + Expandable Chapter Drawer */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[#F8F8F8]/15 bg-[#071B42]/95 backdrop-blur-md md:hidden">
        <div className="flex h-14 items-center justify-between px-4">
          <button
            type="button"
            onClick={() => scrollToSection("hero")}
            className="flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-[#F4E000]"
            aria-label="Scroll to top"
          >
            <MonogramLogo className="h-7 w-7" />
            <span className="font-mono text-xs tracking-[0.16em] text-[#F8F8F8]/85 uppercase">
              <span className="font-bold text-[#F4E000]">{activeChapter.number}</span> /{" "}
              {activeChapter.shortLabel}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-chapter-drawer"
            aria-label={mobileOpen ? "Close chapter navigation" : "Open chapter navigation"}
            className="inline-flex items-center gap-1.5 border border-[#F4E000]/60 bg-[#0B2D6B] px-3 py-1.5 font-mono text-xs font-semibold tracking-[0.14em] text-[#F4E000] uppercase"
          >
            {mobileOpen ? (
              <>
                <span>CLOSE</span>
                <X className="h-3.5 w-3.5" />
              </>
            ) : (
              <>
                <span>CHAPTERS</span>
                <Menu className="h-3.5 w-3.5" />
              </>
            )}
          </button>
        </div>

        {/* Thin horizontal progress bar on mobile */}
        <div className="h-[2px] w-full bg-[#F8F8F8]/10">
          <div
            className="h-full bg-[#F4E000] transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              id="mobile-chapter-drawer"
              aria-label="Mobile portfolio sections"
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-[#F8F8F8]/15 bg-[#071B42]"
            >
              <ul className="grid grid-cols-1 divide-y divide-[#F8F8F8]/10 px-4 py-2">
                {PORTFOLIO_CHAPTERS.map((chapter) => {
                  const isActive = chapter.id === activeId;
                  return (
                    <li key={chapter.id}>
                      <button
                        type="button"
                        onClick={() => scrollToSection(chapter.id)}
                        className="flex w-full items-center justify-between py-3 text-left font-mono text-xs tracking-[0.16em] uppercase"
                      >
                        <span className="flex items-center gap-3">
                          <span
                            className={`inline-flex min-w-[2.25rem] justify-center rounded-full px-2 py-0.5 font-bold ${
                              isActive
                                ? "bg-[#F4E000] text-[#0B2D6B]"
                                : "border border-[#F8F8F8]/20 text-[#F8F8F8]/75"
                            }`}
                          >
                            {chapter.number}
                          </span>
                          <span
                            className={
                              isActive
                                ? "font-bold text-[#F4E000]"
                                : "text-[#F8F8F8]/90"
                            }
                          >
                            {chapter.label}
                          </span>
                        </span>
                        {isActive && (
                          <span className="h-2 w-2 rounded-full bg-[#FF2A2A]" />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
