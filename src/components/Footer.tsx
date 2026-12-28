import React from "react";
import { FOOTER_DATA } from "@/data/portfolio";
import { SparkStar } from "./BrandMarks";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[#F8F8F8]/15 bg-[#071B42] px-5 py-7 text-[#F8F8F8] sm:px-10 md:px-14 lg:px-16">
      {/* Bottom-right signature diagonal blue & red corner stripes from reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 flex items-stretch"
      >
        <div
          className="w-8 bg-[#0B2D6B]"
          style={{ transform: "skewX(-28deg) translateX(10px)" }}
        />
        <div
          className="w-6 bg-[#FF2A2A]"
          style={{ transform: "skewX(-28deg) translateX(10px)" }}
        />
      </div>

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 pr-12 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs tracking-[0.18em] uppercase">
          <span className="font-bold text-[#F8F8F8]">{FOOTER_DATA.name}</span>
          <span className="text-[#F8F8F8]/35">|</span>
          <span className="text-[#F4E000]">{FOOTER_DATA.subtitle}</span>
        </div>

        <div className="flex items-center gap-3 font-mono text-xs tracking-[0.22em] text-[#F8F8F8]/85 uppercase">
          <span>{FOOTER_DATA.motto}</span>
          <SparkStar className="h-3.5 w-3.5" color="#F8F8F8" />
        </div>
      </div>
    </footer>
  );
}
