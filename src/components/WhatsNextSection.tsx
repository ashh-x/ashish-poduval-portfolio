"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Compass } from "lucide-react";
import { WHATS_NEXT_DATA } from "@/data/portfolio";
import { ChapterHeader, ChapterViewportShell, EditorialReveal } from "./MotionPrimitives";

export function WhatsNextSection() {
  const prefersReduced = useReducedMotion();
  const [imageError, setImageError] = useState(false);
  const showJourneyImage = Boolean(WHATS_NEXT_DATA.journeyImageSrc) && !imageError;

  return (
    <section
      id="whats-next"
      className="chapter-section laptop-compact-section relative flex w-full flex-col justify-between overflow-hidden border-t border-[#0B2D6B]/10 bg-[#F8F8F8] px-5 py-10 text-[#0B2D6B] sm:px-10 md:px-14 md:py-5 lg:px-16 xl:py-8"
    >
      {/* Background Right-Side Geometric Diagonal Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[44%] lg:block"
      >
        <div
          className="absolute inset-0 bg-[#0B2D6B]/[0.04]"
          style={{ clipPath: "polygon(34% 0, 100% 0, 100% 100%, 4% 100%)" }}
        />
      </div>

      <ChapterViewportShell className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-between">
        <ChapterHeader
          number={WHATS_NEXT_DATA.chapterNumber}
          label={WHATS_NEXT_DATA.chapterLabel}
          variant="light"
          className="laptop-compact-header"
          rightMeta={
            <span className="font-mono text-xs tracking-[0.18em] text-[#FF2A2A] uppercase">
              ASPIRATION // DIRECTION
            </span>
          }
        />

        {/* Main Split Editorial Layout */}
        <div className="laptop-compact-whatsnext-grid my-auto grid w-full grid-cols-1 items-center gap-5 py-1.5 lg:grid-cols-12 lg:gap-8 xl:py-4">
          {/* Left Statement & Aspiration Copy */}
          <div className="lg:col-span-6">
            <EditorialReveal>
              <h2 className="display-slant laptop-compact-whatsnext-heading text-4xl font-bold uppercase sm:text-5xl lg:text-[2.35rem] xl:text-6xl">
              {WHATS_NEXT_DATA.headlineLines.map((line, i) => (
                <span
                  key={line}
                  className={`block ${
                    i === 2 ? "text-[#0B2D6B]" : "text-[#0B2D6B]"
                  }`}
                >
                  {line}
                </span>
              ))}
            </h2>
            <div className="mt-2 h-1.5 w-24 bg-[#FF2A2A] xl:mt-3" />
          </EditorialReveal>

            <div className="laptop-compact-whatsnext-stack mt-2.5 space-y-2 font-sans text-sm leading-snug text-[#0B2D6B]/88 sm:text-[14.5px] xl:mt-5 xl:space-y-3 xl:text-base xl:leading-relaxed">
              {WHATS_NEXT_DATA.paragraphs.map((paragraph, idx) => (
                <EditorialReveal key={idx} delay={0.08 * (idx + 1)}>
                  <p>{paragraph}</p>
                </EditorialReveal>
              ))}
            </div>

            {/* Career Aspiration Callout (clearly framed as an aspiration, never current affiliation) */}
            <EditorialReveal delay={0.24}>
              <div className="laptop-compact-whatsnext-callout mt-2.5 border-l-4 border-[#FF2A2A] bg-[#0B2D6B]/[0.045] p-2.5 sm:p-3 xl:mt-5 xl:p-5">
                <div className="flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.2em] text-[#FF2A2A] uppercase">
                  <Compass className="h-3.5 w-3.5" />
                  <span>{WHATS_NEXT_DATA.aspirationEyebrow}</span>
                </div>
                <h3 className="mt-1 font-display text-xl font-bold tracking-tight text-[#0B2D6B] uppercase sm:text-2xl xl:mt-1.5 xl:text-3xl">
                  {WHATS_NEXT_DATA.aspirationTitle}
                </h3>
                <p className="mt-0.5 font-sans text-sm font-medium text-[#0B2D6B]/85 sm:text-base xl:mt-1">
                  {WHATS_NEXT_DATA.aspirationCopy}
                </p>
                <p className="mt-1 font-mono text-[10px] tracking-[0.12em] text-[#0B2D6B]/60 uppercase xl:mt-1.5">
                  {WHATS_NEXT_DATA.aspirationDisclaimer}
                </p>
              </div>
            </EditorialReveal>
          </div>

        {/* Right Slanted Architectural & Trajectory Composition */}
        <div className="lg:col-span-6">
          <EditorialReveal delay={0.16}>
            <div className="relative mx-auto max-w-lg lg:ml-auto lg:mr-0">
              {/* Sharp Red Diagonal Slash Behind Structure */}
              <motion.div
                aria-hidden="true"
                initial={prefersReduced ? undefined : { opacity: 0, x: -16 }}
                whileInView={prefersReduced ? undefined : { opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6 }}
                className="absolute -bottom-5 -left-5 h-56 w-56 bg-[#FF2A2A]"
                style={{ clipPath: "polygon(0 58%, 100% 0, 100% 42%, 0 100%)" }}
              />

              {/* Bright Yellow Accent Block */}
              <div
                aria-hidden="true"
                className="absolute -top-4 -right-4 h-28 w-28 bg-[#F4E000]"
              />

                {/* Upward Architectural Grid Monolith */}
                <div className="relative z-10 border-2 border-[#0B2D6B] bg-[#0B2D6B] p-4 text-[#F8F8F8] shadow-[14px_14px_0px_0px_#0B2D6B] sm:p-5 xl:p-6">
                  <div className="flex items-center justify-between border-b border-[#F8F8F8]/15 pb-2.5 font-mono text-[11px] tracking-[0.18em] uppercase xl:pb-3">
                    <span className="text-[#F4E000]">CAREER TRAJECTORY</span>
                    <span className="text-[#F8F8F8]/70">GOAL // 05</span>
                  </div>

                  {/* 4-Year Journey to Destination AI Artwork */}
                  <div className="relative my-2.5 aspect-video w-full overflow-hidden border border-[#F8F8F8]/20 bg-[#071B42] xl:my-4">
                    {showJourneyImage ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={WHATS_NEXT_DATA.journeyImageSrc ?? ""}
                        alt="Four-year engineering journey ascending toward career destination tower"
                        loading="eager"
                        onError={() => setImageError(true)}
                        className="h-full w-full object-cover object-center"
                      />
                    ) : (
                      <svg
                        viewBox="0 0 320 200"
                        fill="none"
                        aria-hidden="true"
                        className="laptop-compact-whatsnext-svg h-full w-full p-3"
                      >
                        <path
                          d="M70 200L135 28L255 62L220 200H70Z"
                          fill="#0B2D6B"
                          stroke="#F8F8F8"
                          strokeOpacity="0.35"
                          strokeWidth="1.5"
                        />
                        <path d="M135 28L135 200" stroke="#F4E000" strokeWidth="2.5" />
                        <path
                          d="M28 182L135 28"
                          stroke="#FF2A2A"
                          strokeWidth="3"
                          strokeDasharray="6 6"
                        />
                        <circle cx="135" cy="28" r="5" fill="#F4E000" />
                      </svg>
                    )}
                  </div>

                {/* Grounded Milestone Roadmap */}
                <div className="space-y-2 font-mono text-xs xl:space-y-2.5">
                  <div className="flex items-center justify-between border border-[#F8F8F8]/15 px-3 py-1.5 xl:py-2">
                    <span className="text-[#F8F8F8]/70">NOW</span>
                    <span className="font-semibold text-[#F8F8F8]">
                      First-Semester Exploration
                    </span>
                  </div>
                  <div className="flex items-center justify-between border border-[#F4E000]/50 bg-[#071B42] px-3 py-1.5 xl:py-2">
                    <span className="text-[#F4E000]">NEXT TARGET</span>
                    <span className="font-semibold text-[#F4E000]">
                      Internship Aspiration
                    </span>
                  </div>
                  <div className="flex items-center justify-between border border-[#FF2A2A]/50 px-3 py-1.5 xl:py-2">
                    <span className="text-[#FF2A2A]">HORIZON</span>
                    <span className="font-semibold text-[#F8F8F8]">
                      Full-Time Software Engineering
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </EditorialReveal>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#0B2D6B]/12 pt-2.5 font-mono text-[11px] tracking-[0.18em] text-[#0B2D6B]/60 uppercase xl:pt-3">
        <span>05 — WHAT&apos;S NEXT</span>
        <span>BUILT THROUGH LEARNING</span>
      </div>
      </ChapterViewportShell>
    </section>
  );
}
