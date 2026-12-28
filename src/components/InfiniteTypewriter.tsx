"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useReducedMotion } from "framer-motion";

type TypePhase = "typing" | "pauseFull" | "deleting" | "pauseEmpty";

interface InfiniteTypewriterCodeProps {
  lines: string[];
}

export function InfiniteTypewriterCode({
  lines,
}: InfiniteTypewriterCodeProps) {
  const prefersReduced = useReducedMotion();
  const totalChars = useMemo(
    () => lines.reduce((sum, line) => sum + line.length, 0),
    [lines],
  );

  const [charCount, setCharCount] = useState(0);
  const [phase, setPhase] = useState<TypePhase>("typing");

  useEffect(() => {
    if (prefersReduced || totalChars === 0) return;

    let timer: ReturnType<typeof setTimeout>;

    if (phase === "typing") {
      if (charCount < totalChars) {
        timer = setTimeout(() => {
          setCharCount((prev) => Math.min(totalChars, prev + 1));
        }, 32);
      } else {
        timer = setTimeout(() => {
          setPhase("pauseFull");
        }, 50);
      }
    } else if (phase === "pauseFull") {
      timer = setTimeout(() => {
        setPhase("deleting");
      }, 2100);
    } else if (phase === "deleting") {
      if (charCount > 0) {
        timer = setTimeout(() => {
          setCharCount((prev) => Math.max(0, prev - 2));
        }, 16);
      } else {
        timer = setTimeout(() => {
          setPhase("pauseEmpty");
        }, 60);
      }
    } else {
      timer = setTimeout(() => {
        setPhase("typing");
      }, 360);
    }

    return () => clearTimeout(timer);
  }, [charCount, phase, prefersReduced, totalChars]);

  const effectiveChars = prefersReduced ? totalChars : charCount;

  // Compute visible slice and active cursor line index
  let remaining = effectiveChars;
  let activeLineIdx = 0;
  const lineSlices = lines.map((line, idx) => {
    if (remaining <= 0) {
      return "";
    }
    const take = Math.min(line.length, remaining);
    remaining -= take;
    activeLineIdx = idx;
    return line.slice(0, take);
  });

  const getLineColorClass = (idx: number) => {
    if (idx === 0) return "font-semibold text-[#F4E000]";
    if (idx === lines.length - 1) return "text-[#FF2A2A]";
    return "text-[#F8F8F8]/92";
  };

  return (
    <div className="relative grid font-mono text-xs leading-6 sm:text-sm">
      {/* Screen-reader accessible full snippet */}
      <span className="sr-only">{lines.join("\n")}</span>

      {/* Invisible ghost layout to prevent any vertical or horizontal jitter */}
      <pre
        aria-hidden="true"
        className="col-start-1 row-start-1 pointer-events-none select-none overflow-x-auto whitespace-pre-wrap break-words font-mono text-xs leading-6 opacity-0 sm:text-sm"
      >
        {lines.map((line, i) => (
          <div key={i} className="flex gap-3">
            <span className="select-none">0{i + 1}</span>
            <span>{line}</span>
          </div>
        ))}
      </pre>

      {/* Active animated typing code lines */}
      <pre
        aria-hidden="true"
        className="col-start-1 row-start-1 overflow-x-auto whitespace-pre-wrap break-words font-mono text-xs leading-6 text-[#F8F8F8] sm:text-sm"
      >
        {lines.map((_, i) => {
          const slice = lineSlices[i] ?? "";
          const showCursorOnLine = !prefersReduced && i === activeLineIdx;
          const hasReachedLine = i <= activeLineIdx && (effectiveChars > 0 || i === 0);

          return (
            <div key={i} className="flex gap-3">
              <span
                className={`select-none transition-opacity duration-150 ${
                  hasReachedLine ? "text-[#F8F8F8]/35" : "text-[#F8F8F8]/15"
                }`}
              >
                0{i + 1}
              </span>
              <span className={getLineColorClass(i)}>
                {slice}
                {showCursorOnLine ? (
                  <span className="terminal-cursor ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[0.16em] bg-[#F4E000]" />
                ) : null}
              </span>
            </div>
          );
        })}
      </pre>
    </div>
  );
}

interface InfiniteTypewriterTextProps {
  text: string;
  className?: string;
  cursorClassName?: string;
}

export function InfiniteTypewriterText({
  text,
  className = "",
  cursorClassName = "bg-[#F4E000]",
}: InfiniteTypewriterTextProps) {
  const prefersReduced = useReducedMotion();
  const [charCount, setCharCount] = useState(0);
  const [phase, setPhase] = useState<TypePhase>("typing");

  useEffect(() => {
    if (prefersReduced || text.length === 0) return;

    let timer: ReturnType<typeof setTimeout>;

    if (phase === "typing") {
      if (charCount < text.length) {
        timer = setTimeout(() => {
          setCharCount((prev) => Math.min(text.length, prev + 1));
        }, 68);
      } else {
        timer = setTimeout(() => {
          setPhase("pauseFull");
        }, 80);
      }
    } else if (phase === "pauseFull") {
      timer = setTimeout(() => {
        setPhase("deleting");
      }, 1800);
    } else if (phase === "deleting") {
      if (charCount > 0) {
        timer = setTimeout(() => {
          setCharCount((prev) => Math.max(0, prev - 1));
        }, 32);
      } else {
        timer = setTimeout(() => {
          setPhase("pauseEmpty");
        }, 120);
      }
    } else {
      timer = setTimeout(() => {
        setPhase("typing");
      }, 400);
    }

    return () => clearTimeout(timer);
  }, [charCount, phase, prefersReduced, text]);

  const visibleText = prefersReduced ? text : text.slice(0, charCount);

  return (
    <span className={`relative inline-grid items-center ${className}`}>
      <span className="sr-only">{text}</span>
      <span
        aria-hidden="true"
        className="col-start-1 row-start-1 pointer-events-none select-none opacity-0"
      >
        {text}
      </span>
      <span aria-hidden="true" className="col-start-1 row-start-1 whitespace-nowrap">
        {visibleText}
        {!prefersReduced ? (
          <span
            className={`terminal-cursor ml-0.5 inline-block h-[1em] w-[1.5px] translate-y-[0.15em] ${cursorClassName}`}
          />
        ) : null}
      </span>
    </span>
  );
}
