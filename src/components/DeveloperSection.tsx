"use client";

import React, { useState } from "react";
import { Terminal } from "lucide-react";
import { DEVELOPER_DATA } from "@/data/portfolio";
import { SparkStar } from "./BrandMarks";
import { ChapterHeader, ChapterViewportShell, EditorialReveal } from "./MotionPrimitives";
import { LearningTimeline } from "./LearningTimeline";
import { InfiniteTypewriterCode } from "./InfiniteTypewriter";

export function DeveloperSection() {
  const [activeMilestoneIdx, setActiveMilestoneIdx] = useState<number | null>(null);

  const activeMilestone =
    (activeMilestoneIdx !== null
      ? DEVELOPER_DATA.milestones[activeMilestoneIdx]
      : DEVELOPER_DATA.milestones[0]) ?? DEVELOPER_DATA.milestones[0];

  const handleSelectMilestone = (idx: number) => {
    setActiveMilestoneIdx((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="developer"
      className="chapter-section laptop-compact-section bg-navy-grid relative flex w-full flex-col justify-between overflow-hidden border-t border-[#F8F8F8]/10 px-5 py-10 text-[#F8F8F8] sm:px-10 md:px-14 md:py-4 lg:px-16 xl:py-7"
    >
      {/* Subtle Electric Blue Diagonal Graphic Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-full w-[42%] bg-[#0B2D6B]/45"
        style={{ clipPath: "polygon(35% 0, 100% 0, 100% 100%, 0% 100%)" }}
      />

      <ChapterViewportShell className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-between">
        <ChapterHeader
          number={DEVELOPER_DATA.chapterNumber}
          label={DEVELOPER_DATA.chapterLabel}
          variant="dark"
          rightMeta={
            <span className="font-mono text-xs tracking-[0.18em] text-[#F4E000] uppercase">
              FIRST SEMESTER // IN PROGRESS
            </span>
          }
        />

        {/* Top Editorial Narrative + Tilted Code Card */}
        <div className="my-auto grid grid-cols-1 items-center gap-5 py-1.5 lg:grid-cols-12 lg:gap-7 xl:gap-8 xl:py-2">
          <div className="lg:col-span-6">
            <EditorialReveal>
              <h2 className="display-slant text-4xl font-bold uppercase sm:text-5xl lg:text-[2.75rem] xl:text-6xl">
                <span className="block text-[#F8F8F8]">{DEVELOPER_DATA.headingLine1}</span>
                <span className="block text-[#F4E000]">{DEVELOPER_DATA.headingLine2}</span>
              </h2>
            </EditorialReveal>

            <div className="mt-2.5 space-y-2 font-sans text-sm leading-snug text-[#F8F8F8]/88 sm:text-[14.5px] xl:mt-3 xl:space-y-2.5 xl:text-base">
              {DEVELOPER_DATA.paragraphs.map((paragraph, index) => (
                <EditorialReveal key={index} delay={0.08 * (index + 1)}>
                  <p>{paragraph}</p>
                </EditorialReveal>
              ))}
            </div>
          </div>

          {/* Tilted Editorial Code Card (inspired directly by reference Section 02) */}
          <div className="lg:col-span-6">
            <EditorialReveal delay={0.14}>
              <div className="relative mx-auto max-w-md lg:ml-auto lg:mr-0">
                <div className="relative rotate-0 border border-[#F4E000]/45 bg-[#0B2D6B] p-3.5 shadow-[12px_12px_0px_0px_rgba(244,224,0,0.16)] transition-transform duration-300 lg:-rotate-2 lg:hover:rotate-0 xl:p-5">
                  {/* Window Header */}
                  <div className="flex items-center justify-between border-b border-[#F8F8F8]/15 pb-2">
                    <div className="flex items-center gap-2 font-mono text-xs text-[#F8F8F8]/80">
                      <Terminal className="h-4 w-4 text-[#F4E000]" />
                      <span>
                        {activeMilestone.number}_{activeMilestone.title.toLowerCase().replace(/[^a-z0-9]+/g, "_")}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#FF2A2A]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#F4E000]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#F8F8F8]/50" />
                    </div>
                  </div>

                  {/* Base Mantra + Dynamic Milestone Code */}
                  <div className="mt-2.5 font-mono text-xs leading-5 sm:text-[13px] xl:mt-3.5 xl:text-sm xl:leading-6">
                    <div className="mb-1.5 text-[11px] tracking-[0.16em] text-[#F8F8F8]/55 uppercase xl:mb-2">
                      {`// ${activeMilestone.stage}: ${activeMilestone.title}`}
                    </div>

                    <InfiniteTypewriterCode
                      key={activeMilestone.number}
                      lines={activeMilestone.codeSnippet}
                    />

                    {/* Core Mantra matching reference */}
                    <div className="mt-3 flex items-center justify-between border-t border-[#F8F8F8]/15 pt-2.5 text-[11px] tracking-[0.16em] text-[#F8F8F8]/70 uppercase xl:mt-4 xl:pt-3">
                      <span>dream() → learn() → build() → grow()</span>
                      <SparkStar className="h-4 w-4 shrink-0" color="#F4E000" />
                    </div>
                  </div>
                </div>
              </div>
            </EditorialReveal>
          </div>
        </div>

        {/* 6-Milestone Learning Timeline */}
        <div className="border-t border-[#F8F8F8]/15 pt-2.5 xl:pt-4">
          <LearningTimeline
            milestones={DEVELOPER_DATA.milestones}
            activeIndex={activeMilestoneIdx}
            onSelect={handleSelectMilestone}
          />
        </div>
      </ChapterViewportShell>
    </section>
  );
}
