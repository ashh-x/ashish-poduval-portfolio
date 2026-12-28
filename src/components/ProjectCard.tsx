"use client";

import React, { useState } from "react";
import { ArrowUpRight, ExternalLink, Eye, Layers, Search, ShieldCheck } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { InfiniteTypewriterText } from "./InfiniteTypewriter";

interface ProjectPreviewVisualProps {
  project: ProjectItem;
}

/**
 * Renders the visual preview canvas inside each project card and modal.
 * Uses the verified screenshot for NOCAP and custom-coded schematics for Buildora and Project Alpha.
 */
export function ProjectPreviewVisual({ project }: ProjectPreviewVisualProps) {
  const [imgErr, setImgErr] = useState(false);

  if (project.previewImageSrc && !imgErr) {
    return (
      <div className="flex h-full w-full flex-col overflow-hidden bg-[#071B42]">
        <div className="flex shrink-0 items-center justify-between border-b border-[#F8F8F8]/12 bg-[#071B42] py-1.5 pr-3 pl-12">
          <div className="hidden items-center gap-1 sm:flex" aria-hidden="true">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF2A2A]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#F4E000]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#F8F8F8]/35" />
          </div>
          <span className="font-mono text-[9px] tracking-[0.16em] text-[#F8F8F8]/70 uppercase">
            {project.title} {"//"} VERIFICATION DESK
          </span>
        </div>

        <div className="relative min-h-0 flex-1 overflow-hidden bg-[#F8F8F8]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.previewImageSrc}
            alt={`${project.title} project preview`}
            loading="eager"
            draggable={false}
            onError={() => setImgErr(true)}
            className="h-[114%] w-full -translate-y-[10.5%] object-cover object-top select-none"
          />
        </div>
      </div>
    );
  }

  if (project.visualVariant === "nocap") {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#071B42] p-4 text-[#F8F8F8]">
        <div className="flex items-center justify-between pl-10">
          <span className="inline-flex items-center gap-1.5 border border-[#F4E000]/50 bg-[#0B2D6B] px-2 py-0.5 font-mono text-[9px] font-bold tracking-[0.16em] text-[#F4E000] uppercase">
            <ShieldCheck className="h-3 w-3" />
            VERIFICATION DESK
          </span>
        </div>
        <div className="my-auto font-display text-2xl font-bold tracking-tight text-[#F8F8F8] uppercase">
          NOCAP
        </div>
        <div className="font-mono text-[9px] tracking-[0.16em] text-[#F8F8F8]/70 uppercase">
          THINK. VERIFY. KNOW.
        </div>
      </div>
    );
  }

  if (project.visualVariant === "buildora") {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0B2D6B] p-3.5 text-[#F8F8F8] sm:p-4">
        {/* Diagonal yellow lightning stroke matching visual identity */}
        <svg
          viewBox="0 0 360 220"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute -top-3 -right-4 h-36 w-48 opacity-80"
        >
          <path
            d="M190 16L280 14L225 84L305 82L205 175"
            stroke="#F4E000"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        {/* Search Mock Bar */}
        <div className="relative z-10 flex shrink-0 items-center justify-between border border-[#F8F8F8]/25 bg-[#071B42] py-1 pr-2.5 pl-11">
          <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#F8F8F8]/85">
            <Search className="h-3 w-3 text-[#F4E000]" />
            <InfiniteTypewriterText text="search images..." />
          </div>
          <span className="bg-[#F4E000] px-1.5 py-0.5 font-mono text-[8px] font-bold text-[#0B2D6B] uppercase">
            SEARCH
          </span>
        </div>

        {/* Dynamic Masonry Schematic */}
        <div className="relative z-10 my-2 grid min-h-0 flex-1 grid-cols-12 gap-2">
          <div className="col-span-7 flex h-full flex-col justify-between border border-[#F8F8F8]/20 bg-[#071B42] p-2.5">
            <div className="grid grid-cols-3 gap-1.5">
              <div className="h-7 border border-[#F8F8F8]/20 bg-[#0B2D6B]" />
              <div className="h-7 border border-[#F4E000]/55 bg-[#0B2D6B]" />
              <div className="h-7 border border-[#F8F8F8]/20 bg-[#0B2D6B]" />
            </div>
            <div className="flex items-end justify-between">
              <span className="font-display text-2xl font-bold leading-none text-[#F8F8F8]">
                B
              </span>
              <span className="font-mono text-[8px] tracking-[0.14em] text-[#F4E000] uppercase">
                DYNAMIC GRID
              </span>
            </div>
          </div>

          <div className="col-span-5 flex h-full flex-col gap-1.5">
            <div className="flex flex-1 items-center border border-[#F4E000]/60 bg-[#F4E000] px-2 text-[#0B2D6B]">
              <span className="font-mono text-[9px] font-bold uppercase">HTML / CSS</span>
            </div>
            <div className="flex flex-1 items-center border border-[#F8F8F8]/25 bg-[#FF2A2A] px-2 text-[#F8F8F8]">
              <span className="font-mono text-[9px] font-bold uppercase">JAVASCRIPT</span>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex shrink-0 items-center justify-between border-t border-[#F8F8F8]/15 pt-1.5 font-mono text-[9px] tracking-[0.14em] text-[#F8F8F8]/80 uppercase">
          <span>IMAGE SEARCH</span>
          <span className="font-bold text-[#F4E000]">RESPONSIVE UI</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#071B42] p-3.5 text-[#F8F8F8] sm:p-4">
      <svg
        viewBox="0 0 380 220"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
      >
        <path d="M40 110H150L220 55H340" stroke="#F4E000" strokeWidth="2.5" />
        <path d="M150 110L220 165H340" stroke="#FF2A2A" strokeWidth="2.5" />
        <circle cx="40" cy="110" r="5" fill="#F8F8F8" />
        <circle cx="150" cy="110" r="5" fill="#F4E000" />
        <circle cx="340" cy="55" r="5" fill="#F4E000" />
        <circle cx="340" cy="165" r="5" fill="#FF2A2A" />
      </svg>

      <div className="relative z-10 flex shrink-0 items-center justify-between pl-10">
        <span className="inline-flex items-center gap-1.5 border border-[#FF2A2A]/60 bg-[#0B2D6B] px-2 py-0.5 font-mono text-[9px] font-bold tracking-[0.16em] text-[#F8F8F8] uppercase">
          <Layers className="h-3 w-3 text-[#FF2A2A]" />
          DECISION ENGINE
        </span>
        <span className="font-mono text-[9px] tracking-[0.16em] text-[#F4E000] uppercase">
          ALPHA {"//"} 03
        </span>
      </div>

      <div className="relative z-10 my-2 grid min-h-0 flex-1 grid-cols-2 items-center gap-2">
        <div className="flex h-full flex-col justify-center border border-[#F8F8F8]/20 bg-[#0B2D6B]/85 p-2.5">
          <span className="font-mono text-[8px] tracking-[0.14em] text-[#F4E000] uppercase">
            CHALLENGE
          </span>
          <p className="mt-1 font-display text-xs font-bold leading-tight text-[#F8F8F8] sm:text-sm">
            Assumptions &amp; Weak Points
          </p>
        </div>
        <div className="flex h-full flex-col justify-center border border-[#FF2A2A]/55 bg-[#0B2D6B]/85 p-2.5">
          <span className="font-mono text-[8px] tracking-[0.14em] text-[#FF2A2A] uppercase">
            OUTCOME
          </span>
          <p className="mt-1 font-display text-xs font-bold leading-tight text-[#F8F8F8] sm:text-sm">
            Structured Verdicts
          </p>
        </div>
      </div>

      <div className="relative z-10 flex shrink-0 items-center justify-between border-t border-[#F8F8F8]/15 pt-1.5 font-mono text-[9px] tracking-[0.14em] text-[#F8F8F8]/75 uppercase">
        <span>ANALYZE. DECIDE. ACT.</span>
        <span className="font-bold text-[#F4E000]">TEAM PROJECT</span>
      </div>
    </div>
  );
}

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  total: number;
  isActive: boolean;
  onInspect: (project: ProjectItem) => void;
}

/**
 * Poster-framed showcase card used inside the 3D perspective exhibition carousel.
 * Matches the visual identity of the approved design reference (yellow corner badge,
 * project visual frame, editorial typography, TEAM/SOLO pill, and crisp accent edges).
 */
export function ProjectCard({
  project,
  index,
  total,
  isActive,
  onInspect,
}: ProjectCardProps) {
  const isSolo = project.type === "SOLO PROJECT";
  const isYellowAccent = project.visualVariant === "buildora";

  return (
    <article
      aria-label={`Project ${project.number}: ${project.title}`}
      aria-roledescription="slide"
      aria-current={isActive ? "true" : undefined}
      className="laptop-compact-slide relative flex h-[410px] w-full flex-col bg-white sm:h-[412px] lg:h-[388px] xl:h-[438px]"
    >
      {/* Subtle geometric corner shadow edge matching the second reference picture */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-2 left-2 right-5 h-2 transition-opacity duration-300 ${
          isActive ? "opacity-100" : "opacity-45"
        } ${isYellowAccent ? "bg-[#F4E000]" : "bg-[#FF2A2A]"}`}
        style={{ clipPath: "polygon(0 0, 100% 0, 96% 100%, 0 100%)" }}
      />

      <div className="relative flex h-full w-full flex-col overflow-hidden border-2 border-[#0B2D6B] bg-[#F8F8F8]">
        {/* Top Project Preview Window */}
        <div className="laptop-compact-slide-preview relative h-[156px] w-full shrink-0 overflow-hidden border-b-2 border-[#0B2D6B] bg-[#071B42] sm:h-[172px] lg:h-[144px] xl:h-[184px]">
          {/* Yellow Corner Project Number Pill */}
          <span className="pointer-events-none absolute top-2.5 left-2.5 z-20 bg-[#F4E000] px-2 py-0.5 font-mono text-[11px] font-bold tracking-[0.14em] text-[#0B2D6B]">
            {project.number}
          </span>

          <ProjectPreviewVisual project={project} />
        </div>

        {/* Lower Editorial White Body */}
        <div className="flex min-h-0 flex-1 flex-col justify-between p-3.5 text-[#0B2D6B] sm:p-5">
          <div className="min-h-0">
            <div className="flex items-center justify-between gap-2">
              <h3 className="display-slant text-xl font-bold tracking-tight text-[#0B2D6B] uppercase sm:text-2xl xl:text-[1.7rem]">
                {project.title}
              </h3>

              <span
                className={`inline-flex shrink-0 items-center rounded-full border px-2 py-0.5 font-mono text-[8.5px] font-bold tracking-[0.14em] uppercase sm:px-2.5 sm:text-[9px] ${
                  isSolo
                    ? "border-[#0B2D6B] bg-[#0B2D6B]/5 text-[#0B2D6B]"
                    : "border-[#FF2A2A] bg-[#FF2A2A]/5 text-[#FF2A2A]"
                }`}
              >
                {project.type}
              </span>
            </div>

            {project.category ? (
              <p className="mt-1 font-mono text-[9px] font-semibold tracking-[0.14em] text-[#0B2D6B]/60 uppercase sm:text-[9.5px]">
                {project.category}
              </p>
            ) : null}

            <p className="mt-1.5 font-sans text-[11.5px] leading-snug text-[#0B2D6B]/85 sm:text-[12px] xl:text-[13px]">
              {project.description}
            </p>

            {project.technologies && project.technologies.length > 0 ? (
              <div
                aria-label="Technologies used"
                className="mt-2 flex flex-wrap items-center gap-1"
              >
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="border border-[#0B2D6B]/25 bg-white px-2 py-0.5 font-mono text-[9px] font-bold tracking-[0.12em] text-[#0B2D6B] uppercase"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            ) : null}
          </div>

          {/* Card Footer Action Row + Indicator Dots */}
          <div className="mt-2 flex items-center justify-between gap-2 border-t border-[#0B2D6B]/12 pt-2.5">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#0B2D6B] px-3 py-1 font-mono text-[10px] font-bold tracking-[0.14em] text-[#F4E000] uppercase transition-colors hover:bg-[#FF2A2A] hover:text-[#F8F8F8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2D6B]"
              >
                <span>Live Project</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            ) : (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onInspect(project);
                }}
                className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold tracking-[0.14em] text-[#0B2D6B] uppercase transition-colors hover:text-[#FF2A2A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2D6B]"
              >
                <ArrowUpRight className="h-3.5 w-3.5" />
                <span>Learn More</span>
              </button>
            )}

            <div className="flex items-center gap-2">
              {project.liveUrl ? (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onInspect(project);
                  }}
                  aria-label={`Inspect ${project.title} details`}
                  className="inline-flex h-6 w-6 items-center justify-center border border-[#0B2D6B]/20 text-[#0B2D6B] transition-colors hover:border-[#0B2D6B] hover:bg-[#0B2D6B] hover:text-[#F4E000]"
                >
                  <Eye className="h-3 w-3" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onInspect(project);
                  }}
                  aria-label={`Inspect ${project.title} details`}
                  className="inline-flex h-6 w-6 items-center justify-center border border-[#0B2D6B]/20 text-[#0B2D6B] transition-colors hover:border-[#0B2D6B] hover:bg-[#0B2D6B] hover:text-[#F4E000]"
                >
                  <ExternalLink className="h-3 w-3" />
                </button>
              )}

              {/* Miniature dot progress sequence inside card matching reference */}
              <div className="flex items-center gap-1" aria-hidden="true">
                {Array.from({ length: total }).map((_, dotIdx) => (
                  <span
                    key={dotIdx}
                    className={`h-1.5 w-1.5 rounded-full ${
                      dotIdx === index
                        ? dotIdx === 1
                          ? "bg-[#F4E000] ring-1 ring-[#0B2D6B]"
                          : "bg-[#FF2A2A]"
                        : "bg-[#0B2D6B]/25"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
