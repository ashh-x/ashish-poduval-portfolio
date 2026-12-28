"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  animate,
  AnimatePresence,
  motion,
  useDragControls,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  GripHorizontal,
  X,
} from "lucide-react";
import { BUILDER_DATA, type ProjectItem } from "@/data/portfolio";
import { RedBrushUnderline } from "./BrandMarks";
import { ChapterHeader, ChapterViewportShell } from "./MotionPrimitives";
import { ProjectCard, ProjectPreviewVisual } from "./ProjectCard";

const PROJECTS = BUILDER_DATA.projects;
const TOTAL_PROJECTS = PROJECTS.length;
const VIRTUAL_SLOTS = [-2, -1, 0, 1, 2, 3, 4] as const;

interface CarouselSlotProps {
  virtualIndex: number;
  cursor: MotionValue<number>;
  stepX: number;
  isCompactOpacity: boolean;
  prefersReduced: boolean;
  activeIndex: number;
  onSelectVirtual: (virtualIndex: number) => void;
  onInspect: (project: ProjectItem) => void;
}

function CarouselSlot({
  virtualIndex,
  cursor,
  stepX,
  isCompactOpacity,
  prefersReduced,
  activeIndex,
  onSelectVirtual,
  onInspect,
}: CarouselSlotProps) {
  const projectIndex =
    ((virtualIndex % TOTAL_PROJECTS) + TOTAL_PROJECTS) % TOTAL_PROJECTS;
  const project = PROJECTS[projectIndex];

  const rel = useTransform(cursor, (c) => virtualIndex - c);
  const x = useTransform(
    rel,
    [-2, -1, 0, 1, 2],
    [-stepX * 1.72, -stepX, 0, stepX, stepX * 1.72],
  );
  const rotateY = useTransform(rel, [-2, -1, 0, 1, 2], [38, 25, 0, -25, -38]);
  const scale = useTransform(rel, [-2, -1, 0, 1, 2], [0.7, 0.84, 1, 0.84, 0.7]);
  const opacity = useTransform(
    rel,
    [-1.65, -1, 0, 1, 1.65],
    isCompactOpacity ? [0, 0.35, 1, 0.35, 0] : [0, 0.82, 1, 0.82, 0],
  );
  const zIndex = useTransform(rel, (r) => {
    const abs = Math.abs(r);
    if (abs < 0.45) return 30;
    if (abs < 1.25) return 20;
    return 10;
  });
  const blurPx = useTransform(rel, (r) => {
    if (prefersReduced) return 0;
    const abs = Math.abs(r);
    const depthBlur = abs < 0.1 ? 0 : Math.min(1.5, abs * 1.1);
    const transitFrac = Math.abs(r - Math.round(r));
    const motionBlur = transitFrac * 2.4;
    return Number((depthBlur + motionBlur).toFixed(2));
  });
  const filter = useMotionTemplate`blur(${blurPx}px)`;

  const isCenter = virtualIndex === activeIndex;
  const isSideVisible = Math.abs(virtualIndex - activeIndex) === 1;
  const isInRenderWindow = Math.abs(virtualIndex - activeIndex) <= 2;

  return (
    <motion.div
      style={{
        x,
        rotateY: prefersReduced ? 0 : rotateY,
        scale: prefersReduced ? (isCenter ? 1 : 0.88) : scale,
        opacity,
        zIndex,
        filter: prefersReduced ? undefined : filter,
        transformStyle: "preserve-3d",
      }}
      onClick={() => {
        if (isSideVisible) {
          onSelectVirtual(virtualIndex);
        }
      }}
      className={`absolute top-1/2 left-1/2 w-[268px] -translate-x-1/2 -translate-y-1/2 sm:w-[344px] lg:w-[346px] xl:w-[376px] 2xl:w-[404px] ${
        isSideVisible ? "cursor-pointer" : ""
      } ${!isInRenderWindow ? "pointer-events-none invisible" : ""}`}
    >
      <ProjectCard
        project={project}
        index={projectIndex}
        total={TOTAL_PROJECTS}
        isActive={isCenter}
        onInspect={onInspect}
      />
    </motion.div>
  );
}

export function BuilderSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isCompactMobile, setIsCompactMobile] = useState(false);
  const [stepX, setStepX] = useState(390);
  const [isDragging, setIsDragging] = useState(false);

  const prefersReduced = Boolean(useReducedMotion());
  const modalConstraintsRef = useRef<HTMLDivElement>(null);
  const modalDragControls = useDragControls();
  const activeAnimRef = useRef<ReturnType<typeof animate> | null>(null);
  const lastWheelAtRef = useRef(0);

  const carouselCursor = useMotionValue(0);
  const activeIndexRef = useRef(activeIndex);
  activeIndexRef.current = activeIndex;

  useEffect(() => {
    const updateViewportMetrics = () => {
      const w = window.innerWidth;
      setIsCompactMobile(w < 640);
      if (w >= 1536) {
        setStepX(465);
      } else if (w >= 1400) {
        setStepX(432);
      } else if (w >= 1280) {
        setStepX(376);
      } else if (w >= 1024) {
        setStepX(318);
      } else if (w >= 640) {
        setStepX(290);
      } else {
        setStepX(300);
      }
    };

    updateViewportMetrics();
    window.addEventListener("resize", updateViewportMetrics, { passive: true });
    return () => window.removeEventListener("resize", updateViewportMetrics);
  }, []);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  // Smooth pure-GPU 3D glide without vertical page scroll or pointer capture blocking
  const navigateByVirtualIndex = useCallback(
    (virtualTarget: number) => {
      const normalized =
        ((virtualTarget % TOTAL_PROJECTS) + TOTAL_PROJECTS) % TOTAL_PROJECTS;

      activeAnimRef.current?.stop();
      setActiveIndex(normalized);

      activeAnimRef.current = animate(carouselCursor, virtualTarget, {
        duration: prefersReduced ? 0.01 : 0.44,
        ease: [0.22, 1, 0.36, 1],
        onComplete: () => {
          carouselCursor.jump(normalized);
          activeAnimRef.current = null;
        },
      });
    },
    [carouselCursor, prefersReduced],
  );

  const handleStageKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      navigateByVirtualIndex(activeIndex + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      navigateByVirtualIndex(activeIndex - 1);
    }
  };

  // Support natural two-finger / trackpad horizontal swipe while leaving vertical page scroll untouched
  const handleStageWheel = (event: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(event.deltaX) <= Math.abs(event.deltaY) || Math.abs(event.deltaX) < 26) {
      return;
    }
    const now = performance.now();
    if (now - lastWheelAtRef.current < 420) return;
    lastWheelAtRef.current = now;
    navigateByVirtualIndex(event.deltaX > 0 ? activeIndexRef.current + 1 : activeIndexRef.current - 1);
  };

  // Non-capturing mouse drag via window listeners so buttons/links everywhere remain clickable
  const handleMouseDragStart = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    const targetEl = event.target as HTMLElement | null;
    if (targetEl?.closest("button, a, [role='button']")) return;

    const startX = event.clientX;
    const startY = event.clientY;
    const baseCursor = activeIndexRef.current;
    let dragging = false;
    let lastDx = 0;

    const onMove = (moveEvent: PointerEvent) => {
      const dx = moveEvent.clientX - startX;
      const dy = moveEvent.clientY - startY;

      if (!dragging) {
        if (Math.abs(dx) < 10 || Math.abs(dx) <= Math.abs(dy)) return;
        dragging = true;
        activeAnimRef.current?.stop();
        setIsDragging(true);
      }

      lastDx = dx;
      const clampedDelta = Math.max(-0.85, Math.min(0.85, -dx / Math.max(220, stepX)));
      carouselCursor.set(baseCursor + clampedDelta);
    };

    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      setIsDragging(false);

      if (!dragging) return;

      if (lastDx < -40) {
        navigateByVirtualIndex(baseCursor + 1);
      } else if (lastDx > 40) {
        navigateByVirtualIndex(baseCursor - 1);
      } else {
        navigateByVirtualIndex(baseCursor);
      }
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
  };

  // Dedicated single-pass touch swipe gesture for mobile/tablet touchscreens
  const touchStartRef = useRef<{ x: number; y: number; baseCursor: number; swiping: boolean } | null>(null);
  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    if (event.touches.length !== 1) return;
    const targetEl = event.target as HTMLElement | null;
    if (targetEl?.closest("button, a, [role='button']")) return;
    touchStartRef.current = {
      x: event.touches[0].clientX,
      y: event.touches[0].clientY,
      baseCursor: activeIndexRef.current,
      swiping: false,
    };
  };

  const handleTouchMove = (event: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    if (!start || event.touches.length !== 1) return;
    const dx = event.touches[0].clientX - start.x;
    const dy = event.touches[0].clientY - start.y;
    if (!start.swiping) {
      if (Math.abs(dx) < 8 || Math.abs(dx) <= Math.abs(dy)) return;
      start.swiping = true;
      activeAnimRef.current?.stop();
    }
    const clampedDelta = Math.max(-0.85, Math.min(0.85, -dx / Math.max(220, stepX)));
    carouselCursor.set(start.baseCursor + clampedDelta);
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || event.changedTouches.length === 0) return;

    const dx = event.changedTouches[0].clientX - start.x;
    const dy = event.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      navigateByVirtualIndex(dx < 0 ? start.baseCursor + 1 : start.baseCursor - 1);
    } else if (start.swiping) {
      navigateByVirtualIndex(start.baseCursor);
    }
  };

  const currentProject = PROJECTS[activeIndex] ?? PROJECTS[0];

  return (
    <section
      id="builder"
      aria-roledescription="carousel"
      aria-label="Builder project exhibition"
      className="chapter-section bg-editorial-grid relative flex min-h-[100svh] w-full flex-col justify-between overflow-x-clip border-t border-[#0B2D6B]/10 pt-5 pb-0 text-[#0B2D6B] sm:pt-7 md:pt-5 lg:h-[100svh] lg:overflow-hidden lg:pt-4 xl:pt-6"
    >
      {/* Top-Right Architectural Navy & Yellow Diagonal Geometry matching reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 hidden h-[48%] w-[38%] lg:block"
      >
        <div
          className="bg-navy-grid absolute inset-0 bg-[#071B42]"
          style={{ clipPath: "polygon(46% 0, 100% 0, 100% 100%, 12% 100%)" }}
        />
        <div
          className="absolute inset-0 bg-[#F4E000]"
          style={{ clipPath: "polygon(42% 0, 47% 0, 13% 100%, 8% 100%)" }}
        />
        <div
          className="absolute right-0 bottom-0 h-20 w-44 bg-[#F4E000]"
          style={{ clipPath: "polygon(100% 0, 100% 42%, 44% 100%, 0 100%)" }}
        />
        <div className="relative z-10 flex h-full flex-col items-end justify-center pr-12 pb-6 text-right">
          <div className="-rotate-3 font-display text-2xl font-bold tracking-tight text-[#F8F8F8]/95 italic xl:text-3xl">
            <span className="block">BUILD</span>
            <span className="block text-[#F4E000]">EXPLORE</span>
            <span className="block">INNOVATE</span>
          </div>
          <div className="mt-1.5 h-1 w-20 -rotate-3 bg-[#FF2A2A]" />
        </div>
      </div>

      {/* Oversized Subtle Ghost Chapter Number matching reference */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2 left-1/2 -translate-x-1/4 font-display text-[9rem] font-bold leading-none tracking-tighter text-[#0B2D6B]/[0.055] select-none sm:text-[13rem] lg:text-[15rem]"
      >
        {BUILDER_DATA.chapterNumber}
      </span>

      <ChapterViewportShell className="relative z-10 flex w-full flex-1 flex-col justify-between">
        {/* Top Editorial Header Container */}
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-10 md:px-14 lg:px-16">
          {/* Clean Chapter Rule (top-right corner project text removed) */}
          <ChapterHeader
            number={BUILDER_DATA.chapterNumber}
            label={BUILDER_DATA.chapterLabel}
            variant="light"
            className="laptop-compact-header"
          />

          {/* Editorial Header + Dynamic Active Showcase Word */}
          <div className="mt-2 flex flex-col justify-between gap-2 lg:mt-2 lg:flex-row lg:items-end xl:mt-3">
            <div className="max-w-lg">
              <h2 className="display-slant laptop-compact-heading text-4xl font-bold uppercase sm:text-5xl lg:text-[2.35rem] xl:text-[2.95rem]">
                <span className="block text-[#0B2D6B]">{BUILDER_DATA.headingLine1}</span>
                <span
                  className="block text-[#F4E000]"
                  style={{
                    WebkitTextStroke: "2.5px #0B2D6B",
                    paintOrder: "stroke fill",
                  }}
                >
                  {BUILDER_DATA.headingLine2}
                </span>
              </h2>
              <RedBrushUnderline className="mt-1 h-2.5 w-40 sm:w-52" />
              <p className="mt-1.5 max-w-md border-l-2 border-[#FF2A2A] pl-3 font-sans text-xs leading-snug text-[#0B2D6B]/85 sm:text-[13px] xl:text-sm">
                {BUILDER_DATA.supportingText}
              </p>
            </div>

            {/* Active Slide Display Word Morph over clear light canvas */}
            <div className="hidden lg:flex lg:flex-1 lg:flex-col lg:items-center lg:justify-center lg:pr-32 xl:pr-44">
              <span className="font-mono text-[10px] tracking-[0.2em] text-[#0B2D6B]/60 uppercase">
                ACTIVE PROJECT // {currentProject.number}
              </span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={currentProject.id}
                  initial={
                    prefersReduced
                      ? { opacity: 1 }
                      : { opacity: 0, filter: "blur(6px)", y: 4 }
                  }
                  animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                  exit={
                    prefersReduced
                      ? { opacity: 1 }
                      : { opacity: 0, filter: "blur(6px)", y: -4 }
                  }
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="display-slant mt-0.5 text-3xl font-bold tracking-tight text-[#0B2D6B] uppercase xl:text-4xl"
                >
                  {currentProject.title}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Full-Page Width 3D Curved Perspective Track with Outer Screen-Edge Swipe Arrows */}
        <div
          tabIndex={0}
          onKeyDown={handleStageKeyDown}
          onWheel={handleStageWheel}
          onPointerDown={handleMouseDragStart}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          style={{
            perspective: "1300px",
            touchAction: "pan-y",
          }}
          className={`relative my-auto h-[426px] w-full overflow-hidden py-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B2D6B] sm:h-[430px] lg:h-[392px] xl:h-[454px] ${
            isDragging ? "cursor-grabbing select-none" : "cursor-grab"
          }`}
        >
          {VIRTUAL_SLOTS.map((virtualIdx) => (
            <CarouselSlot
              key={virtualIdx}
              virtualIndex={virtualIdx}
              cursor={carouselCursor}
              stepX={stepX}
              isCompactOpacity={isCompactMobile}
              prefersReduced={prefersReduced}
              activeIndex={activeIndex}
              onSelectVirtual={navigateByVirtualIndex}
              onInspect={setSelectedProject}
            />
          ))}

          {/* Outer Page-Edge Swipe Arrows positioned cleanly outside all project cards */}
          <button
            type="button"
            onClick={() => navigateByVirtualIndex(activeIndex - 1)}
            aria-label="Swipe left to previous project"
            className="absolute top-1/2 left-2 z-40 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#0B2D6B] bg-[#F8F8F8]/95 text-[#0B2D6B] shadow-md transition-colors hover:bg-[#F4E000] hover:text-[#0B2D6B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2D6B] sm:left-4 sm:h-10 sm:w-10 lg:left-3 xl:left-4 2xl:left-7"
          >
            <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>

          <button
            type="button"
            onClick={() => navigateByVirtualIndex(activeIndex + 1)}
            aria-label="Swipe right to next project"
            className="absolute top-1/2 right-2 z-40 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#0B2D6B] bg-[#F8F8F8]/95 text-[#0B2D6B] shadow-md transition-colors hover:bg-[#F4E000] hover:text-[#0B2D6B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2D6B] sm:right-4 sm:h-10 sm:w-10 lg:right-3 xl:right-4 2xl:right-7"
          >
            <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>
        </div>
      </ChapterViewportShell>

      {/* Bottom Navy Exhibition Control Bar */}
      <div className="relative z-20 w-full border-t-2 border-[#0B2D6B] bg-[#071B42] px-4 py-2.5 text-[#F8F8F8] sm:px-10 sm:py-3 md:px-14 lg:px-16 lg:py-3.5">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2.5 sm:gap-4">
          {/* Bottom-Left Exit CTA matching Reference Picture 2 */}
          <div className="hidden items-center gap-3 border-l-2 border-[#F4E000] pl-3 sm:flex">
            <div>
              <span className="block font-mono text-[9.5px] tracking-[0.18em] text-[#F8F8F8]/60 uppercase">
                MORE PROJECTS?
              </span>
              <button
                type="button"
                onClick={() => {
                  const next = document.getElementById("toolkit");
                  next?.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
                }}
                className="inline-flex items-center gap-2 font-mono text-xs font-bold tracking-[0.16em] text-[#F8F8F8] uppercase transition-colors hover:text-[#F4E000] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4E000]"
              >
                <span>Explore My Journey</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#F4E000]" />
              </button>
            </div>
          </div>

          {/* Center Video-Style Controls: Circular Arrow <- + 01 / 03 + Circular Arrow -> */}
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => navigateByVirtualIndex(activeIndex - 1)}
              aria-label="Previous project"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F8F8F8]/40 bg-[#0B2D6B]/60 text-[#F8F8F8] transition-colors hover:border-[#F4E000] hover:bg-[#F4E000] hover:text-[#0B2D6B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4E000] sm:h-10 sm:w-10"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>

            <div
              aria-live="polite"
              className="flex items-baseline gap-1 font-mono text-xs font-bold tracking-[0.16em] uppercase"
            >
              <span className="text-sm text-[#F8F8F8]">
                {String(activeIndex + 1).padStart(2, "0")}
              </span>
              <span className="text-[#F8F8F8]/55">
                / {String(TOTAL_PROJECTS).padStart(2, "0")}
              </span>
            </div>

            <button
              type="button"
              onClick={() => navigateByVirtualIndex(activeIndex + 1)}
              aria-label="Next project"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F8F8F8] bg-[#F8F8F8] text-[#0B2D6B] transition-colors hover:border-[#F4E000] hover:bg-[#F4E000] hover:text-[#0B2D6B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4E000] sm:h-10 sm:w-10"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* Right Clickable Project Progress Indicators + Active Progress Track */}
          <div className="flex flex-col items-end gap-1.5">
            <div
              role="tablist"
              aria-label="Project slide navigation"
              className="flex items-center gap-1.5"
            >
              {PROJECTS.map((project, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={project.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`Show project ${project.number}: ${project.title}`}
                    onClick={() => navigateByVirtualIndex(idx)}
                    className={`border px-2.5 py-1 font-mono text-[10.5px] font-bold tracking-[0.14em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4E000] ${
                      active
                        ? "border-[#F4E000] bg-[#F4E000] text-[#0B2D6B]"
                        : "border-[#F8F8F8]/20 bg-[#0B2D6B]/60 text-[#F8F8F8]/80 hover:border-[#F4E000] hover:text-[#F4E000]"
                    }`}
                  >
                    <span>{project.number}</span>
                    <span className="ml-1.5 hidden md:inline">{project.title}</span>
                  </button>
                );
              })}
            </div>

            <div
              aria-hidden="true"
              className="relative h-0.5 w-full overflow-hidden bg-[#F8F8F8]/20"
            >
              <div
                style={{ width: `${((activeIndex + 1) / TOTAL_PROJECTS) * 100}%` }}
                className="h-full bg-[#F4E000] transition-all duration-300"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Case Study / Inspect Details Modal */}
      <AnimatePresence>
        {selectedProject ? (
          <motion.div
            key="project-modal-backdrop"
            ref={modalConstraintsRef}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#071B42]/50 p-4 backdrop-blur-[2px] sm:p-6"
          >
            <motion.div
              key={selectedProject.id}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              drag
              dragControls={modalDragControls}
              dragListener={false}
              dragMomentum={false}
              dragElastic={0.05}
              dragConstraints={modalConstraintsRef}
              initial={prefersReduced ? undefined : { opacity: 0, y: 16, scale: 0.98 }}
              animate={prefersReduced ? undefined : { opacity: 1, y: 0, scale: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[88vh] w-full max-w-2xl flex-col border-2 border-[#0B2D6B] bg-[#F8F8F8] text-[#0B2D6B] shadow-[0_24px_56px_rgba(7,27,66,0.38)]"
            >
              <div
                onPointerDown={(e) => modalDragControls.start(e)}
                className="flex shrink-0 cursor-grab touch-none items-center justify-between border-b border-[#0B2D6B]/15 bg-[#0B2D6B] px-5 py-3.5 text-[#F8F8F8] select-none active:cursor-grabbing sm:px-6"
              >
                <div className="flex items-center gap-3 font-mono text-xs tracking-[0.18em] uppercase">
                  <span className="bg-[#F4E000] px-2 py-0.5 font-bold text-[#0B2D6B]">
                    PROJECT {selectedProject.number}
                  </span>
                  <span className="text-[#F8F8F8]/85">{selectedProject.type}</span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="hidden items-center gap-1.5 font-mono text-[10px] tracking-[0.16em] text-[#F8F8F8]/60 uppercase sm:inline-flex">
                    <GripHorizontal className="h-3.5 w-3.5 text-[#F4E000]" />
                    <span>Drag Window</span>
                  </span>

                  <button
                    type="button"
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={() => setSelectedProject(null)}
                    aria-label="Close project details"
                    className="inline-flex h-8 w-8 items-center justify-center border border-[#F8F8F8]/25 text-[#F8F8F8] transition-colors hover:border-[#F4E000] hover:bg-[#F4E000] hover:text-[#0B2D6B]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="overflow-y-auto">
                <div className="relative h-60 w-full overflow-hidden border-b border-[#0B2D6B]/15 sm:h-72">
                  <ProjectPreviewVisual project={selectedProject} />
                </div>

                <div className="p-6 sm:p-8">
                  {selectedProject.category ? (
                    <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#FF2A2A] uppercase">
                      {selectedProject.category}
                    </p>
                  ) : null}

                  <h3
                    id="project-modal-title"
                    className="mt-1 font-display text-3xl font-bold text-[#0B2D6B] uppercase sm:text-4xl"
                  >
                    {selectedProject.title}
                  </h3>

                  <p className="mt-3 font-sans text-base font-medium text-[#0B2D6B]">
                    {selectedProject.summary}
                  </p>

                  <p className="mt-3 font-sans text-sm leading-relaxed text-[#0B2D6B]/85 sm:text-base">
                    {selectedProject.description}
                  </p>

                  {selectedProject.technologies && selectedProject.technologies.length > 0 ? (
                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      {selectedProject.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="border border-[#0B2D6B]/25 bg-white px-2.5 py-1 font-mono text-[11px] font-semibold tracking-[0.14em] text-[#0B2D6B] uppercase"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  ) : null}

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#0B2D6B]/15 pt-5">
                    {selectedProject.liveUrl ? (
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#0B2D6B] px-5 py-2.5 font-mono text-xs font-bold tracking-[0.16em] text-[#F4E000] uppercase transition-colors hover:bg-[#FF2A2A] hover:text-[#F8F8F8]"
                      >
                        <span>Live Project</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    ) : (
                      <span className="font-mono text-xs tracking-[0.14em] text-[#0B2D6B]/60 uppercase">
                        No public live URL listed
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => setSelectedProject(null)}
                      className="border border-[#0B2D6B]/30 px-4 py-2 font-mono text-xs font-semibold tracking-[0.14em] text-[#0B2D6B] uppercase transition-colors hover:border-[#0B2D6B] hover:bg-[#0B2D6B] hover:text-[#F8F8F8]"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
