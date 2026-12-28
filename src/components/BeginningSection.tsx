"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, BookOpen, Activity } from "lucide-react";
import { BEGINNING_DATA } from "@/data/portfolio";
import { RedBrushUnderline } from "./BrandMarks";
import { ChapterHeader, ChapterViewportShell, EditorialReveal } from "./MotionPrimitives";

export function BeginningSection() {
  const prefersReduced = useReducedMotion();

  const scrollToDeveloper = () => {
    const el = document.getElementById("developer");
    el?.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
  };

  return (
    <section
      id="beginning"
      className="chapter-section laptop-compact-section bg-editorial-grid relative flex w-full flex-col justify-between overflow-hidden border-t border-[#0B2D6B]/10 px-5 py-10 text-[#0B2D6B] sm:px-10 md:px-14 md:py-6 lg:px-16 xl:py-8"
    >
      {/* Oversized Ghost Chapter Number */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-4 right-4 font-display text-[9rem] font-bold leading-none tracking-tighter text-[#0B2D6B]/[0.055] select-none sm:right-12 sm:text-[14rem] lg:text-[18rem]"
      >
        {BEGINNING_DATA.chapterNumber}
      </span>

      <ChapterViewportShell className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-between">
        <ChapterHeader
          number={BEGINNING_DATA.chapterNumber}
          label={BEGINNING_DATA.chapterLabel}
          variant="light"
          rightMeta={
            <span className="font-mono text-xs tracking-[0.18em] text-[#0B2D6B]/65 uppercase">
              FOUNDATIONS // CURIOSITY
            </span>
          }
        />

        <div className="my-auto grid grid-cols-1 items-center gap-6 py-2 lg:grid-cols-12 lg:gap-8 xl:gap-10 xl:py-3">
          {/* Left Editorial Story */}
          <div className="lg:col-span-6">
            <EditorialReveal>
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-sm font-bold tracking-[0.2em] text-[#FF2A2A] uppercase">
                  CHAPTER 01
                </span>
                <span className="h-[2px] w-10 bg-[#0B2D6B]/25" />
              </div>

              <h2 className="display-slant mt-2.5 text-4xl font-bold text-[#0B2D6B] uppercase sm:text-5xl lg:text-[3.1rem] xl:mt-3 xl:text-6xl">
                <span className="block">{BEGINNING_DATA.headingLine1}</span>
                <span className="block">{BEGINNING_DATA.headingLine2}</span>
              </h2>

              <div className="mt-2 ml-8 sm:ml-16">
                <RedBrushUnderline className="h-3.5 w-44 sm:w-52" />
              </div>
            </EditorialReveal>

            <div className="mt-4 space-y-2.5 font-sans text-sm leading-relaxed text-[#0B2D6B]/88 sm:text-base xl:mt-5 xl:space-y-3.5 xl:text-[17px]">
              {BEGINNING_DATA.paragraphs.map((paragraph, index) => (
                <EditorialReveal key={index} delay={0.08 * (index + 1)}>
                  <p>{paragraph}</p>
                </EditorialReveal>
              ))}
            </div>

            <EditorialReveal delay={0.3}>
              <div className="mt-5 flex flex-wrap items-center gap-4 xl:mt-6">
                <button
                  type="button"
                  onClick={scrollToDeveloper}
                  className="group inline-flex items-center gap-3 rounded-full border-2 border-[#0B2D6B] bg-transparent px-6 py-2.5 font-mono text-xs font-bold tracking-[0.16em] text-[#0B2D6B] uppercase transition-colors hover:bg-[#0B2D6B] hover:text-[#F4E000] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2D6B]"
                >
                  <span>{BEGINNING_DATA.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </EditorialReveal>
          </div>

          {/* Right Editorial Collage Composition */}
          <div className="relative lg:col-span-6">
            <EditorialReveal delay={0.15}>
              <div className="relative mx-auto max-w-md py-2 lg:max-w-[370px] xl:max-w-lg xl:py-3">
                {/* Yellow Handwritten Crown / Scribble Graphic Accent */}
                <motion.svg
                  aria-hidden="true"
                  viewBox="0 0 120 82"
                  fill="none"
                  initial={prefersReduced ? undefined : { opacity: 0, rotate: -14, scale: 0.9 }}
                  whileInView={prefersReduced ? undefined : { opacity: 1, rotate: -8, scale: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute -top-2 -left-2 z-20 h-16 w-24 sm:-top-3 sm:left-0 sm:h-20 sm:w-28"
                >
                  <path
                    d="M12 68L22 22L48 54L68 14L86 52L108 32"
                    stroke="#F4E000"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </motion.svg>

                {/* Primary Frame: Higher Secondary Education (CS) */}
                <div className="relative z-10 w-[78%] -rotate-2 border-2 border-[#0B2D6B] bg-[#F8F8F8] p-2.5 shadow-[10px_10px_0px_0px_#0B2D6B] transition-transform duration-300 hover:rotate-0 xl:p-3">
                  {BEGINNING_DATA.visualFrames[0].imageSrc ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={BEGINNING_DATA.visualFrames[0].imageSrc}
                      alt={BEGINNING_DATA.visualFrames[0].caption}
                      loading="eager"
                      className="aspect-[4/3] w-full bg-white object-contain object-bottom"
                    />
                  ) : (
                    <div className="relative flex aspect-[4/3] flex-col justify-between overflow-hidden bg-[#0B2D6B]/[0.06] p-4">
                      {/* Minimal monochrome architectural line art */}
                      <svg
                        viewBox="0 0 320 180"
                        fill="none"
                        aria-hidden="true"
                        className="absolute inset-0 h-full w-full opacity-25"
                      >
                        <rect x="24" y="42" width="272" height="114" stroke="#0B2D6B" strokeWidth="2" />
                        <line x1="24" y1="78" x2="296" y2="78" stroke="#0B2D6B" strokeWidth="1.5" />
                        <line x1="24" y1="114" x2="296" y2="114" stroke="#0B2D6B" strokeWidth="1.5" />
                        <line x1="92" y1="42" x2="92" y2="156" stroke="#0B2D6B" strokeWidth="1.5" />
                        <line x1="160" y1="42" x2="160" y2="156" stroke="#0B2D6B" strokeWidth="1.5" />
                        <line x1="228" y1="42" x2="228" y2="156" stroke="#0B2D6B" strokeWidth="1.5" />
                      </svg>
                      <div className="relative z-10 flex items-center justify-between">
                        <span className="bg-[#0B2D6B] px-2 py-0.5 font-mono text-[10px] font-bold tracking-[0.18em] text-[#F4E000]">
                          {BEGINNING_DATA.visualFrames[0].tag}
                        </span>
                        <BookOpen className="h-4 w-4 text-[#0B2D6B]" />
                      </div>
                      <div className="relative z-10">
                        <p className="font-display text-xl font-bold text-[#0B2D6B] uppercase">
                          Computer Science
                        </p>
                        <p className="font-mono text-[11px] text-[#0B2D6B]/70">
                          Curious about what happens behind the screen
                        </p>
                      </div>
                    </div>
                  )}
                  <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-[#0B2D6B]/75 uppercase">
                    <span>01.A — EDUCATION</span>
                    <span className="text-[#FF2A2A]">CS</span>
                  </div>
                </div>

                {/* Overlapping Secondary Frame: Athletics */}
                <div className="relative z-20 -mt-12 ml-auto w-[68%] rotate-3 border-2 border-[#0B2D6B] bg-[#F8F8F8] p-2.5 shadow-[10px_10px_0px_0px_#F4E000] transition-transform duration-300 hover:rotate-1 lg:-mt-14 xl:-mt-12 xl:p-3">
                  {BEGINNING_DATA.visualFrames[1].imageSrc ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={BEGINNING_DATA.visualFrames[1].imageSrc}
                      alt={BEGINNING_DATA.visualFrames[1].caption}
                      loading="eager"
                      className="aspect-[4/3] w-full object-cover object-[50%_58%] grayscale contrast-115"
                    />
                  ) : (
                    <div className="relative flex aspect-[4/3] flex-col justify-between overflow-hidden bg-[#0B2D6B] p-4 text-[#F8F8F8]">
                      {/* Track lane lines graphic */}
                      <svg
                        viewBox="0 0 280 180"
                        fill="none"
                        aria-hidden="true"
                        className="absolute inset-0 h-full w-full opacity-35"
                      >
                        <path d="M-10 155L290 45" stroke="#F4E000" strokeWidth="2" />
                        <path d="M-10 175L290 65" stroke="#F8F8F8" strokeWidth="1.2" />
                        <path d="M-10 195L290 85" stroke="#F8F8F8" strokeWidth="1.2" />
                        <path d="M120 180L215 10" stroke="#FF2A2A" strokeWidth="2" strokeDasharray="6 6" />
                      </svg>
                      <div className="relative z-10 flex items-center justify-between">
                        <span className="bg-[#F4E000] px-2 py-0.5 font-mono text-[10px] font-bold tracking-[0.18em] text-[#0B2D6B]">
                          {BEGINNING_DATA.visualFrames[1].tag}
                        </span>
                        <Activity className="h-4 w-4 text-[#F4E000]" />
                      </div>
                      <div className="relative z-10">
                        <p className="font-display text-xl font-bold text-[#F8F8F8] uppercase">
                          Track &amp; Discipline
                        </p>
                        <p className="font-mono text-[11px] text-[#F8F8F8]/75">
                          Consistency &amp; daily momentum
                        </p>
                      </div>
                    </div>
                  )}
                  <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-[#0B2D6B]/75 uppercase">
                    <span>01.B — ATHLETICS</span>
                    <span className="h-1.5 w-6 bg-[#FF2A2A]" />
                  </div>
                </div>
              </div>
            </EditorialReveal>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#0B2D6B]/12 pt-3 font-mono text-[11px] tracking-[0.18em] text-[#0B2D6B]/55 uppercase">
          <span>01 — THE BEGINNING</span>
          <span>CS &amp; ATHLETICS</span>
        </div>
      </ChapterViewportShell>
    </section>
  );
}
