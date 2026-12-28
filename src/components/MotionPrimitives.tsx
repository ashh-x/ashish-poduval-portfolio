"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface EditorialRevealProps {
  children: React.ReactNode;
  delay?: number;
  yOffset?: number;
  className?: string;
}

export function EditorialReveal({
  children,
  delay = 0,
  yOffset = 22,
  className = "",
}: EditorialRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{
        duration: 0.62,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ChapterViewportShell({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0.72, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.08 }}
      transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ChapterHeaderProps {
  number: string;
  label: string;
  variant?: "dark" | "light" | "yellow";
  rightMeta?: React.ReactNode;
  className?: string;
}

export function ChapterHeader({
  number,
  label,
  variant = "dark",
  rightMeta,
  className = "",
}: ChapterHeaderProps) {
  const prefersReduced = useReducedMotion();

  const badgeClasses =
    variant === "yellow"
      ? "bg-[#0B2D6B] text-[#F4E000]"
      : "bg-[#F4E000] text-[#0B2D6B]";

  const labelClasses =
    variant === "light" || variant === "yellow"
      ? "text-[#0B2D6B]"
      : "text-[#F8F8F8]";

  const slashClasses =
    variant === "light" || variant === "yellow"
      ? "text-[#FF2A2A]"
      : "text-[#F4E000]";

  const borderClasses =
    variant === "light"
      ? "border-[#0B2D6B]/15"
      : variant === "yellow"
        ? "border-[#0B2D6B]/25"
        : "border-[#F8F8F8]/15";

  return (
    <motion.div
      initial={prefersReduced ? undefined : { opacity: 0, x: -12 }}
      whileInView={prefersReduced ? undefined : { opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-wrap items-center justify-between gap-4 border-b pb-3 xl:pb-4 ${borderClasses} ${className}`}
    >
      <div className="flex items-center gap-3 font-mono text-xs sm:text-sm tracking-[0.2em] uppercase">
        <span
          className={`inline-flex items-center justify-center rounded-full px-2.5 py-0.5 font-bold tracking-[0.12em] ${badgeClasses}`}
        >
          {number}
        </span>
        <span className={`font-bold ${slashClasses}`} aria-hidden="true">
          /
        </span>
        <span className={`font-semibold ${labelClasses}`}>{label}</span>
      </div>
      {rightMeta ? <div>{rightMeta}</div> : null}
    </motion.div>
  );
}
