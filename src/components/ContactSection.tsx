"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Github, Instagram, Linkedin, Mail } from "lucide-react";
import { CONNECT_DATA } from "@/data/portfolio";
import { ChapterHeader, ChapterViewportShell, EditorialReveal } from "./MotionPrimitives";
import { ContactPanel } from "./ContactPanel";
import { Footer } from "./Footer";

export function ContactSection() {
  const [panelOpen, setPanelOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  const { email, githubUrl, linkedinUrl, instagramUrl } = CONNECT_DATA.links;

  return (
    <section
      id="connect"
      className="chapter-section relative flex w-full flex-col justify-between overflow-hidden bg-[#F4E000] text-[#0B2D6B]"
    >
      {/* Subtle Graphic Red Corner Stroke */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-2 w-48 bg-[#FF2A2A]"
      />

      <ChapterViewportShell className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-between px-5 py-10 sm:px-10 md:px-14 md:py-8 lg:px-16">
        <ChapterHeader
          number={CONNECT_DATA.chapterNumber}
          label={CONNECT_DATA.chapterLabel}
          variant="yellow"
          rightMeta={
            <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#0B2D6B]/80 uppercase">
              OPEN TO COLLABORATE &amp; LEARN
            </span>
          }
        />

        <div className="my-auto grid grid-cols-1 items-center gap-8 py-4 lg:grid-cols-12 lg:gap-12 lg:py-6">
          {/* Left Headline & CTA */}
          <div className="lg:col-span-7">
            <EditorialReveal>
              <h2 className="display-slant text-5xl font-bold uppercase sm:text-6xl lg:text-7xl">
                <span className="block text-[#0B2D6B]">{CONNECT_DATA.headlineLine1}</span>
                <span className="block text-[#FF2A2A]">{CONNECT_DATA.headlineLine2}</span>
              </h2>
            </EditorialReveal>

            <EditorialReveal delay={0.1}>
              <p className="mt-6 max-w-lg font-sans text-lg font-medium text-[#0B2D6B]/90 sm:text-xl">
                {CONNECT_DATA.supportingCopy}
              </p>
            </EditorialReveal>

            <EditorialReveal delay={0.18}>
              <div className="mt-9 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => setPanelOpen(true)}
                  className="group inline-flex items-center gap-3 rounded-full bg-[#0B2D6B] px-7 py-4 font-mono text-sm font-bold tracking-[0.18em] text-[#F4E000] uppercase shadow-[6px_6px_0px_0px_#FF2A2A] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FF2A2A] hover:text-[#F8F8F8] hover:shadow-[8px_8px_0px_0px_#0B2D6B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B2D6B]"
                >
                  <span>{CONNECT_DATA.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>

                {/* Quick Channel Buttons (functional links when configured, panel trigger otherwise) */}
                <div className="flex items-center gap-2.5">
                  {githubUrl ? (
                    <a
                      href={githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub profile"
                      className="flex h-11 w-11 items-center justify-center border-2 border-[#0B2D6B] text-[#0B2D6B] transition-colors hover:bg-[#0B2D6B] hover:text-[#F4E000]"
                    >
                      <Github className="h-4 w-4" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setPanelOpen(true)}
                      aria-label="Open GitHub channel details"
                      className="flex h-11 w-11 items-center justify-center border-2 border-[#0B2D6B]/45 text-[#0B2D6B] transition-colors hover:border-[#0B2D6B] hover:bg-[#0B2D6B] hover:text-[#F4E000]"
                    >
                      <Github className="h-4 w-4" />
                    </button>
                  )}

                  {linkedinUrl ? (
                    <a
                      href={linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn profile"
                      className="flex h-11 w-11 items-center justify-center border-2 border-[#0B2D6B] text-[#0B2D6B] transition-colors hover:bg-[#0B2D6B] hover:text-[#F4E000]"
                    >
                      <Linkedin className="h-4 w-4" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setPanelOpen(true)}
                      aria-label="Open LinkedIn channel details"
                      className="flex h-11 w-11 items-center justify-center border-2 border-[#0B2D6B]/45 text-[#0B2D6B] transition-colors hover:border-[#0B2D6B] hover:bg-[#0B2D6B] hover:text-[#F4E000]"
                    >
                      <Linkedin className="h-4 w-4" />
                    </button>
                  )}

                  {instagramUrl ? (
                    <a
                      href={instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram profile"
                      className="flex h-11 w-11 items-center justify-center border-2 border-[#0B2D6B] text-[#0B2D6B] transition-colors hover:bg-[#0B2D6B] hover:text-[#F4E000]"
                    >
                      <Instagram className="h-4 w-4" />
                    </a>
                  ) : null}

                  {email ? (
                    <a
                      href={`mailto:${email}`}
                      aria-label="Send email"
                      className="flex h-11 w-11 items-center justify-center border-2 border-[#0B2D6B] text-[#0B2D6B] transition-colors hover:bg-[#0B2D6B] hover:text-[#F4E000]"
                    >
                      <Mail className="h-4 w-4" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setPanelOpen(true)}
                      aria-label="Open Email channel details"
                      className="flex h-11 w-11 items-center justify-center border-2 border-[#0B2D6B]/45 text-[#0B2D6B] transition-colors hover:border-[#0B2D6B] hover:bg-[#0B2D6B] hover:text-[#F4E000]"
                    >
                      <Mail className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            </EditorialReveal>
          </div>

          {/* Right Paper Airplane Minimal Graphic Illustration (matching reference) */}
          <div className="relative flex items-center justify-center lg:col-span-5 lg:justify-end">
            <motion.svg
              viewBox="0 0 340 240"
              fill="none"
              aria-hidden="true"
              initial={prefersReduced ? undefined : { opacity: 0, x: -18, y: 12 }}
              whileInView={prefersReduced ? undefined : { opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="h-48 w-auto sm:h-60"
            >
              {/* Dashed flight arc */}
              <path
                d="M28 210C125 225 190 155 215 102"
                stroke="#0B2D6B"
                strokeWidth="3"
                strokeDasharray="7 8"
                strokeLinecap="round"
              />
              {/* Paper Airplane */}
              <path
                d="M178 72L305 24L252 138L218 98L178 72Z"
                fill="#F8F8F8"
                stroke="#0B2D6B"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <path
                d="M305 24L218 98L232 130L252 138"
                stroke="#0B2D6B"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              {/* Red kinetic accent spark */}
              <path d="M268 158L298 150" stroke="#FF2A2A" strokeWidth="3.5" strokeLinecap="round" />
            </motion.svg>
          </div>
        </div>
      </ChapterViewportShell>

      <Footer />
      <ContactPanel open={panelOpen} onClose={() => setPanelOpen(false)} />
    </section>
  );
}
