"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { ToolkitCategory } from "@/data/portfolio";
import { TechIcon } from "./BrandMarks";

interface ToolkitCardProps {
  category: ToolkitCategory;
  index: number;
  isActive: boolean;
  onSelect: () => void;
}

export function ToolkitCard({
  category,
  index,
  isActive,
  onSelect,
}: ToolkitCardProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? undefined : { opacity: 0, y: 20 }}
      whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{
        duration: 0.5,
        delay: index * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      onClick={onSelect}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect();
        }
      }}
      role="button"
      tabIndex={0}
      aria-pressed={isActive}
      className={`group relative flex cursor-pointer flex-col justify-between border p-3.5 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4E000] xl:p-5 ${
        category.spanClass
      } ${
        isActive
          ? "border-[#F4E000] bg-[#0B2D6B] shadow-[8px_8px_0px_0px_#F4E000]"
          : "border-[#F8F8F8]/18 bg-[#0B2D6B]/55 hover:-translate-y-1 hover:border-[#F4E000]/75 hover:bg-[#0B2D6B]/85"
      }`}
    >
      <div>
        {/* Category Header */}
        <div className="flex items-center justify-between gap-2">
          <span
            className={`font-mono text-xs font-bold tracking-[0.2em] ${
              isActive ? "text-[#F4E000]" : "text-[#F4E000]/80"
            }`}
          >
            {category.number} —
          </span>
          <span
            aria-hidden="true"
            className={`h-2 w-2 transition-colors ${
              isActive ? "bg-[#FF2A2A]" : "bg-[#F8F8F8]/25 group-hover:bg-[#F4E000]"
            }`}
          />
        </div>

        <h3 className="mt-2 font-display text-lg font-bold tracking-tight text-[#F8F8F8] uppercase xl:text-xl">
          {category.title}
        </h3>

        <p className="mt-1 font-sans text-xs leading-snug text-[#F8F8F8]/72 xl:text-sm">
          {category.focus}
        </p>
      </div>

      {/* Tool Badges Grid */}
      <div className="mt-2.5 flex flex-wrap gap-1.5 border-t border-[#F8F8F8]/12 pt-2.5 xl:mt-3 xl:gap-2 xl:pt-3">
        {category.tools.map((tool) => (
          <div
            key={tool.name}
            className="inline-flex items-center gap-2 border border-[#F8F8F8]/20 bg-[#071B42] px-2.5 py-1.5 text-[#F8F8F8] transition-colors group-hover:border-[#F4E000]/45 xl:gap-2.5 xl:px-3 xl:py-2"
          >
            <TechIcon iconKey={tool.iconKey} className="h-4 w-4 shrink-0 text-[#F8F8F8]" />
            <span className="font-mono text-xs font-medium tracking-wide text-[#F8F8F8]">
              {tool.name}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
