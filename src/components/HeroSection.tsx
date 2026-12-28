"use client";

import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowDown, UserRound } from "lucide-react";
import { HERO_DATA } from "@/data/portfolio";
import { RedBrushUnderline, SparkStar } from "./BrandMarks";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const [imageError, setImageError] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : 48]);
  const shapesY = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : -32]);

  const showPortraitImage = Boolean(HERO_DATA.portraitImageSrc) && !imageError;

  const scrollToBeginning = () => {
    const el = document.getElementById("beginning");
    el?.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="chapter-section relative flex w-full flex-col justify-between overflow-hidden bg-[#0B2D6B] px-5 pt-8 pb-0 text-[#F8F8F8] sm:px-10 sm:pt-10 md:px-14 md:pt-8 lg:px-16 lg:pb-8"
    >
      {/* Background Geometric Blue Depth Planes (strictly within locked palette) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-y-0 left-0 w-[56%] bg-[#071F4D]/65"
          style={{ clipPath: "polygon(0 0, 100% 0, 74% 100%, 0% 100%)" }}
        />
        <div
          className="absolute -right-24 top-0 h-full w-[55%] bg-[#103985]/55"
          style={{ clipPath: "polygon(28% 0, 100% 0, 100% 100%, 0% 100%)" }}
        />
        {/* Subtle architectural lines at bottom-right matching reference atmosphere */}
        <svg
          viewBox="0 0 420 260"
          fill="none"
          className="absolute right-0 bottom-0 h-56 w-auto opacity-15 sm:h-72"
        >
          <path d="M60 260L170 40H420V260H60Z" stroke="#F8F8F8" strokeWidth="1.5" />
          <path d="M120 260L210 85H420" stroke="#F8F8F8" strokeWidth="1" />
          <path d="M180 260L250 130H420" stroke="#F8F8F8" strokeWidth="1" />
          <path d="M240 260L290 175H420" stroke="#F8F8F8" strokeWidth="1" />
          <line x1="210" y1="85" x2="210" y2="260" stroke="#F8F8F8" strokeWidth="1" />
          <line x1="290" y1="85" x2="290" y2="260" stroke="#F8F8F8" strokeWidth="1" />
          <line x1="360" y1="85" x2="360" y2="260" stroke="#F8F8F8" strokeWidth="1" />
        </svg>
      </div>

      {/* Top Portfolio Metadata Row */}
      <motion.div
        initial={prefersReduced ? undefined : { opacity: 0, y: -10 }}
        animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 flex flex-wrap items-center justify-between gap-4 font-mono text-xs tracking-[0.2em] uppercase"
      >
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center justify-center rounded-full bg-[#F4E000] px-2.5 py-0.5 font-bold text-[#0B2D6B]">
            {HERO_DATA.chapterNumber}
          </span>
          <span className="font-bold text-[#F4E000]">/</span>
          <span className="font-medium text-[#F8F8F8]/90">{HERO_DATA.chapterLabel}</span>
        </div>

        <div className="flex items-center gap-3 text-[#F8F8F8]/85">
          <span>{HERO_DATA.topMetaRight}</span>
          <SparkStar className="h-4 w-4" color="#F8F8F8" />
        </div>
      </motion.div>

      {/* Main Left Editorial Typography */}
      <div className="relative z-20 my-auto py-4 lg:grid lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <h1 className="display-slant uppercase select-none">
            <motion.span
              initial={prefersReduced ? undefined : { opacity: 0, y: 34 }}
              animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="block text-[clamp(2.9rem,8.4vw,6.8rem)] font-bold text-[#F8F8F8]"
            >
              {HERO_DATA.firstName}
            </motion.span>
            <motion.span
              initial={prefersReduced ? undefined : { opacity: 0, y: 38 }}
              animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative block text-[clamp(3.2rem,9.2vw,7.8rem)] font-bold text-[#F4E000]"
            >
              {HERO_DATA.lastName}
            </motion.span>
          </h1>

          {/* Vibrant Red Graphic Underline Accent */}
          <motion.div
            initial={prefersReduced ? undefined : { opacity: 0, scaleX: 0 }}
            animate={prefersReduced ? undefined : { opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.55, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "left center" }}
            className="mt-1 ml-12 sm:ml-28"
          >
            <RedBrushUnderline className="h-4 w-44 sm:w-64" />
          </motion.div>

          {/* Role, Tagline & Story Status */}
          <motion.div
            initial={prefersReduced ? undefined : { opacity: 0, y: 20 }}
            animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl space-y-3.5 sm:mt-7 sm:space-y-4"
          >
            <p className="font-mono text-xs font-semibold tracking-[0.26em] text-[#F8F8F8] uppercase sm:text-sm">
              {HERO_DATA.role}
            </p>
            <p className="font-sans text-lg font-normal text-[#F8F8F8]/90 sm:text-2xl">
              {HERO_DATA.tagline}
            </p>
            <div className="inline-flex items-center gap-3 border-l-2 border-[#FF2A2A] pl-3.5 pt-0.5">
              <span className="font-mono text-xs font-medium tracking-[0.2em] text-[#F4E000] uppercase">
                {HERO_DATA.statusLine}
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom-Anchored Portrait + Geometric Yellow Shapes Composition */}
      <div className="relative z-10 mt-auto flex items-end justify-end lg:pointer-events-none lg:absolute lg:right-4 lg:bottom-0 lg:mt-0 lg:w-[48vw] lg:max-w-[700px] xl:right-10">
        <div className="relative flex w-full items-end justify-end">
          {/* Bold Geometric Yellow Shapes Extending Out From Behind Portrait */}
          <motion.div
            aria-hidden="true"
            style={{ y: shapesY }}
            initial={prefersReduced ? undefined : { opacity: 0, x: 30, scale: 0.94 }}
            animate={prefersReduced ? undefined : { opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-x-0 bottom-4 top-2 flex items-center justify-end sm:bottom-8"
          >
            <svg
              viewBox="0 0 460 520"
              fill="none"
              className="h-full w-auto max-w-full overflow-visible"
            >
              {/* Upper-right bold diagonal yellow bar extending past frame */}
              <path d="M140 230L355 24H448L233 230H140Z" fill="#F4E000" />
              {/* Wide primary diagonal yellow chevron sweeping behind portrait */}
              <path d="M10 390L396 72V178L10 496V390Z" fill="#F4E000" />
              {/* Lower-right geometric yellow accent wedge */}
              <path d="M300 488L450 344V416L376 488H300Z" fill="#F4E000" opacity="0.95" />
              {/* Crisp white architectural corner rule */}
              <path
                d="M28 62H415V464"
                stroke="#F8F8F8"
                strokeOpacity="0.24"
                strokeWidth="1.5"
              />
            </svg>
          </motion.div>

          {/* Vibrant Red 4-Point Spark Accent */}
          <motion.div
            aria-hidden="true"
            initial={prefersReduced ? undefined : { opacity: 0, scale: 0.5, rotate: -20 }}
            animate={prefersReduced ? undefined : { opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute top-2 right-2 z-20 sm:top-4 sm:right-6"
          >
            <SparkStar className="h-10 w-10 sm:h-12 sm:w-12" color="#FF2A2A" />
          </motion.div>

          {/* Portrait Container Anchored Flush to Bottom Edge */}
          <motion.div
            style={{ y: portraitY }}
            initial={prefersReduced ? undefined : { opacity: 0, y: 28 }}
            animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex w-full items-end justify-end"
          >
            {showPortraitImage ? (
              <div className="relative flex h-[44svh] max-h-[750px] w-full items-end justify-end sm:h-[52svh] lg:h-[78svh] xl:h-[83svh]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={HERO_DATA.portraitImageSrc ?? ""}
                  alt="Portrait of Ashish S. Poduval"
                  onError={() => setImageError(true)}
                  className="h-full w-auto max-w-full object-contain object-bottom drop-shadow-[0_24px_44px_rgba(7,27,66,0.75)]"
                />
              </div>
            ) : (
              <div
                role="img"
                aria-label="Portrait image placeholder for Ashish S. Poduval"
                className="mb-8 flex aspect-[3/4] w-[78%] max-w-[340px] flex-col justify-between border-2 border-dashed border-[#F4E000]/70 bg-[#071B42]/85 p-5 shadow-[0_24px_50px_rgba(0,0,0,0.4)]"
              >
                <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-[#F4E000] uppercase">
                  <span>PORTRAIT SLOT // 00</span>
                  <span className="inline-block h-2 w-2 bg-[#FF2A2A]" />
                </div>

                <div className="flex flex-1 flex-col items-center justify-center gap-3 py-4">
                  <div className="flex h-24 w-24 items-center justify-center rounded-full border border-[#F8F8F8]/25 bg-[#0B2D6B]/80">
                    <UserRound className="h-12 w-12 text-[#F8F8F8]/65" strokeWidth={1.3} />
                  </div>
                  <div className="text-center">
                    <p className="font-display text-base font-bold tracking-wider text-[#F8F8F8] uppercase">
                      Personal Portrait
                    </p>
                    <p className="mt-1 font-mono text-[11px] leading-relaxed text-[#F8F8F8]/70">
                      Placeholder frame ready for cutout photo
                    </p>
                  </div>
                </div>

                <div className="border-t border-[#F8F8F8]/15 pt-3 font-mono text-[10px] leading-relaxed text-[#F8F8F8]/75">
                  <span className="text-[#F4E000]">ASSET:</span>{" "}
                  <code className="text-[#F8F8F8]">/public/images/portrait.png</code>
                  <br />
                  <span className="text-[#F8F8F8]/55">
                    Set HERO_DATA.portraitImageSrc to display
                  </span>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <motion.div
        initial={prefersReduced ? undefined : { opacity: 0, y: 12 }}
        animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.55 }}
        className="pointer-events-auto absolute bottom-6 left-5 z-30 flex items-center justify-between sm:left-10 lg:static lg:z-20 lg:pt-4"
      >
        <button
          type="button"
          onClick={scrollToBeginning}
          className="group inline-flex items-center gap-3 rounded-full bg-[#0B2D6B]/80 pr-3 py-1 text-left backdrop-blur-xs focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4E000] lg:rounded-none lg:bg-transparent lg:p-0 lg:backdrop-blur-none"
        >
          <motion.span
            animate={prefersReduced ? undefined : { y: [0, 4, 0] }}
            transition={
              prefersReduced
                ? undefined
                : { duration: 1.9, repeat: Infinity, ease: "easeInOut" }
            }
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F8F8F8]/45 text-[#F8F8F8] transition-colors group-hover:border-[#F4E000] group-hover:bg-[#F4E000] group-hover:text-[#0B2D6B]"
          >
            <ArrowDown className="h-4 w-4" />
          </motion.span>
          <span className="font-mono text-xs tracking-[0.16em] text-[#F8F8F8]/85 uppercase transition-colors group-hover:text-[#F4E000]">
            {HERO_DATA.scrollLabel}
          </span>
        </button>

        <span className="hidden font-mono text-[11px] tracking-[0.18em] text-[#F8F8F8]/55 uppercase lg:inline">
          00 — 06 CHAPTERS
        </span>
      </motion.div>
    </section>
  );
}
