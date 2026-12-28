"use client";

import React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { LearningMilestone } from "@/data/portfolio";

interface LearningTimelineProps {
  milestones: LearningMilestone[];
  activeIndex: number | null;
  onSelect: (index: number) => void;
}

export function LearningTimeline({
  milestones,
  activeIndex,
  onSelect,
}: LearningTimelineProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div className="relative">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-3 xl:mb-2.5">
        <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#F4E000] uppercase">
          LEARNING MILESTONES // 01 — 06
        </span>
        <span className="font-mono text-[11px] tracking-[0.14em] text-[#F8F8F8]/60 uppercase">
          Select a milestone to inspect
        </span>
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3 lg:gap-2.5 xl:gap-3">
        {milestones.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <motion.button
              key={item.number}
              type="button"
              onClick={() => onSelect(idx)}
              initial={prefersReduced ? undefined : { opacity: 0, y: 18 }}
              whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              aria-pressed={isActive}
              aria-expanded={isActive}
              className={`group relative flex flex-col justify-between border p-2.5 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4E000] xl:p-3.5 ${
                isActive
                  ? "border-[#F4E000] bg-[#0B2D6B] shadow-[0_12px_32px_rgba(0,0,0,0.35)]"
                  : "border-[#F8F8F8]/15 bg-[#071B42]/70 hover:border-[#F4E000]/55 hover:bg-[#0B2D6B]/60"
              }`}
            >
              <div>
                {/* Top red/yellow status bar */}
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-xs font-bold tracking-[0.18em] ${
                      isActive ? "text-[#F4E000]" : "text-[#F8F8F8]/55 group-hover:text-[#F4E000]"
                    }`}
                  >
                    {item.number} —
                  </span>
                  <span
                    className={`px-2 py-0.5 font-mono text-[10px] font-semibold tracking-[0.14em] uppercase ${
                      isActive
                        ? "bg-[#F4E000] text-[#0B2D6B]"
                        : "border border-[#F8F8F8]/20 text-[#F8F8F8]/70"
                    }`}
                  >
                    {item.stage}
                  </span>
                </div>

                <h3 className="mt-1.5 font-display text-base font-bold tracking-tight text-[#F8F8F8] xl:text-lg">
                  {item.title}
                </h3>

                {/* Keep card blank until clicked so the grid stays uncluttered */}
                <AnimatePresence initial={false}>
                  {isActive ? (
                    <motion.div
                      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
                      transition={{
                        duration: prefersReduced ? 0 : 0.24,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="overflow-hidden"
                    >
                      <p className="pt-1.5 font-sans text-xs leading-snug text-[#F8F8F8]/80">
                        {item.note}
                      </p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>

              {/* Active bottom accent line */}
              <div
                aria-hidden="true"
                className={`mt-2 h-[2px] transition-all duration-300 xl:mt-2.5 ${
                  isActive ? "w-full bg-[#FF2A2A]" : "w-8 bg-[#F8F8F8]/20 group-hover:w-16 group-hover:bg-[#F4E000]"
                }`}
              />
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
