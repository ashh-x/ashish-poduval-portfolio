"use client";

import React, { useState } from "react";
import { TOOLKIT_DATA } from "@/data/portfolio";
import { ChapterHeader, ChapterViewportShell, EditorialReveal } from "./MotionPrimitives";
import { ToolkitCard } from "./ToolkitCard";

export function ToolkitSection() {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <section
      id="toolkit"
      className="chapter-section laptop-compact-section bg-navy-grid relative flex w-full flex-col justify-between overflow-hidden border-t border-[#F8F8F8]/10 px-5 py-10 text-[#F8F8F8] sm:px-10 md:px-14 md:py-5 lg:px-16 xl:py-7"
    >
      <ChapterViewportShell className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-between">
        <ChapterHeader
          number={TOOLKIT_DATA.chapterNumber}
          label={TOOLKIT_DATA.chapterLabel}
          variant="dark"
          className="laptop-compact-header"
          rightMeta={
            <span className="font-mono text-xs tracking-[0.18em] text-[#F4E000] uppercase">
              06 CATEGORIES // DAILY TOOLS
            </span>
          }
        />

        <div className="mt-3 flex flex-col justify-between gap-2.5 lg:mt-3.5 lg:flex-row lg:items-end xl:mt-5 xl:gap-3">
          <EditorialReveal>
            <h2 className="display-slant text-4xl font-bold uppercase sm:text-5xl lg:text-[2.75rem] xl:text-6xl">
              <span className="block text-[#F8F8F8]">{TOOLKIT_DATA.headingLine1}</span>
              <span className="block text-[#F4E000]">{TOOLKIT_DATA.headingLine2}</span>
            </h2>
          </EditorialReveal>

          <EditorialReveal delay={0.1}>
            <p className="max-w-md border-l-2 border-[#FF2A2A] pl-4 font-sans text-sm leading-relaxed text-[#F8F8F8]/80">
              {TOOLKIT_DATA.subtitle}
            </p>
          </EditorialReveal>
        </div>

        {/* Clean Asymmetric 6-Category Grid */}
        <div className="my-auto grid grid-cols-1 gap-3 py-2.5 md:grid-cols-2 lg:grid-cols-12 lg:gap-3.5 xl:gap-4 xl:py-3.5">
          {TOOLKIT_DATA.categories.map((category, index) => (
            <ToolkitCard
              key={category.number}
              category={category}
              index={index}
              isActive={activeIndex === index}
              onSelect={() => setActiveIndex(index)}
            />
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-[#F8F8F8]/12 pt-3 font-mono text-[11px] tracking-[0.18em] text-[#F8F8F8]/55 uppercase">
          <span>04 — THE TOOLKIT</span>
          <span>FOUNDATIONS &amp; EXPLORATION</span>
        </div>
      </ChapterViewportShell>
    </section>
  );
}
