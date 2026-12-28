"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Send,
  X,
} from "lucide-react";
import { CONNECT_DATA } from "@/data/portfolio";

interface ContactPanelProps {
  open: boolean;
  onClose: () => void;
}

interface ChannelItem {
  id: "email" | "github" | "linkedin" | "instagram";
  label: string;
  value: string | null;
  href: string | null;
  configKey: string;
  icon: React.ReactNode;
}

export function ContactPanel({ open, onClose }: ContactPanelProps) {
  const prefersReduced = useReducedMotion();
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [senderName, setSenderName] = useState("");
  const [messageText, setMessageText] = useState("");
  const [draftCopied, setDraftCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  const { email, githubUrl, linkedinUrl, instagramUrl } = CONNECT_DATA.links;

  const channels: ChannelItem[] = [
    {
      id: "email",
      label: "Email",
      value: email,
      href: email ? `mailto:${email}` : null,
      configKey: "CONNECT_DATA.links.email",
      icon: <Mail className="h-4 w-4" />,
    },
    {
      id: "github",
      label: "GitHub",
      value: githubUrl,
      href: githubUrl,
      configKey: "CONNECT_DATA.links.githubUrl",
      icon: <Github className="h-4 w-4" />,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      value: linkedinUrl,
      href: linkedinUrl,
      configKey: "CONNECT_DATA.links.linkedinUrl",
      icon: <Linkedin className="h-4 w-4" />,
    },
    // Instagram is ONLY included when an appropriate public profile URL is provided
    ...(instagramUrl
      ? [
          {
            id: "instagram" as const,
            label: "Instagram",
            value: instagramUrl,
            href: instagramUrl,
            configKey: "CONNECT_DATA.links.instagramUrl",
            icon: <Instagram className="h-4 w-4" />,
          },
        ]
      : []),
  ];

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Clipboard blocked in restricted contexts
    }
  };

  const handleDraftSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const formatted = `Hi Ashish,\n\nFrom: ${senderName.trim() || "Visitor"}\n\n${messageText.trim()}`;
    if (email) {
      const subject = encodeURIComponent(
        `Portfolio Inquiry from ${senderName.trim() || "a visitor"}`,
      );
      const body = encodeURIComponent(formatted);
      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
      return;
    }

    try {
      await navigator.clipboard.writeText(formatted);
      setDraftCopied(true);
      setTimeout(() => setDraftCopied(false), 2500);
    } catch {
      // Ignore if clipboard unavailable
    }
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          key="contact-panel-overlay"
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex justify-end bg-[#071B42]/80 backdrop-blur-sm"
        >
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-panel-title"
            initial={prefersReduced ? undefined : { x: "100%" }}
            animate={prefersReduced ? undefined : { x: 0 }}
            exit={prefersReduced ? undefined : { x: "100%" }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-lg flex-col justify-between overflow-y-auto border-l-4 border-[#F4E000] bg-[#0B2D6B] p-6 text-[#F8F8F8] shadow-2xl sm:p-8"
          >
            <div>
              {/* Header */}
              <div className="flex items-start justify-between border-b border-[#F8F8F8]/15 pb-5">
                <div>
                  <div className="flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-[#F4E000] uppercase">
                    <span className="inline-block h-2 w-2 bg-[#FF2A2A]" />
                    <span>06 / DIRECT CONTACT</span>
                  </div>
                  <h3
                    id="contact-panel-title"
                    className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F8F8F8] uppercase"
                  >
                    LET&apos;S CONNECT.
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close contact panel"
                  className="inline-flex h-9 w-9 items-center justify-center border border-[#F8F8F8]/25 text-[#F8F8F8] transition-colors hover:border-[#F4E000] hover:bg-[#F4E000] hover:text-[#0B2D6B]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-5 font-sans text-sm leading-relaxed text-[#F8F8F8]/82">
                {CONNECT_DATA.supportingCopy} Reach out via any active channel below or
                compose an idea note.
              </p>

              {/* Contact Channels */}
              <div className="mt-6 space-y-3">
                {channels.map((channel) => (
                  <div
                    key={channel.id}
                    className="border border-[#F8F8F8]/20 bg-[#071B42] p-4 transition-colors hover:border-[#F4E000]/65"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center border border-[#F4E000]/45 bg-[#0B2D6B] text-[#F4E000]">
                          {channel.icon}
                        </span>
                        <div>
                          <div className="font-mono text-xs font-bold tracking-[0.16em] text-[#F8F8F8] uppercase">
                            {channel.label}
                          </div>
                          {channel.value ? (
                            <div className="mt-0.5 break-all font-mono text-xs text-[#F4E000]">
                              {channel.value}
                            </div>
                          ) : (
                            <div className="mt-0.5 font-mono text-[11px] text-[#F8F8F8]/60">
                              Not configured yet — set <code className="text-[#F4E000]">{channel.configKey}</code>
                            </div>
                          )}
                        </div>
                      </div>

                      {channel.href ? (
                        <div className="flex items-center gap-2">
                          {channel.id === "email" && channel.value ? (
                            <button
                              type="button"
                              onClick={() => handleCopy(channel.id, channel.value!)}
                              aria-label="Copy email address"
                              className="inline-flex h-8 w-8 items-center justify-center border border-[#F8F8F8]/25 text-[#F8F8F8] transition-colors hover:border-[#F4E000] hover:text-[#F4E000]"
                            >
                              {copiedId === channel.id ? (
                                <Check className="h-3.5 w-3.5 text-[#F4E000]" />
                              ) : (
                                <Copy className="h-3.5 w-3.5" />
                              )}
                            </button>
                          ) : null}
                          <a
                            href={channel.href}
                            target={channel.id === "email" ? undefined : "_blank"}
                            rel={
                              channel.id === "email" ? undefined : "noopener noreferrer"
                            }
                            className="inline-flex items-center gap-1.5 bg-[#F4E000] px-3 py-1.5 font-mono text-[11px] font-bold tracking-[0.14em] text-[#0B2D6B] uppercase transition-colors hover:bg-[#FF2A2A] hover:text-[#F8F8F8]"
                          >
                            <span>Open</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      ) : (
                        <span className="border border-[#F8F8F8]/20 px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-[#F8F8F8]/55 uppercase">
                          Pending URL
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Idea / Message Composer */}
              <form
                onSubmit={handleDraftSubmit}
                className="mt-7 border-t border-[#F8F8F8]/15 pt-6"
              >
                <div className="font-mono text-xs font-bold tracking-[0.18em] text-[#F4E000] uppercase">
                  {email ? "SEND A QUICK NOTE" : "DRAFT AN IDEA BRIEF"}
                </div>

                <div className="mt-3 space-y-3">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[10px] tracking-[0.16em] text-[#F8F8F8]/70 uppercase"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Alex"
                      className="mt-1.5 w-full border border-[#F8F8F8]/25 bg-[#071B42] px-3.5 py-2.5 font-sans text-sm text-[#F8F8F8] placeholder:text-[#F8F8F8]/35 focus:border-[#F4E000] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-mono text-[10px] tracking-[0.16em] text-[#F8F8F8]/70 uppercase"
                    >
                      Idea or Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      required
                      value={messageText}
                      onChange={(e) => setMessageText(e.target.value)}
                      placeholder="Tell me what we could build or collaborate on..."
                      className="mt-1.5 w-full resize-none border border-[#F8F8F8]/25 bg-[#071B42] px-3.5 py-2.5 font-sans text-sm text-[#F8F8F8] placeholder:text-[#F8F8F8]/35 focus:border-[#F4E000] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 bg-[#F4E000] px-5 py-3 font-mono text-xs font-bold tracking-[0.18em] text-[#0B2D6B] uppercase transition-colors hover:bg-[#FF2A2A] hover:text-[#F8F8F8]"
                  >
                    {email ? (
                      <>
                        <Send className="h-3.5 w-3.5" />
                        <span>Open in Email Client</span>
                      </>
                    ) : draftCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Formatted Note Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Formatted Note</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>

            <div className="mt-8 border-t border-[#F8F8F8]/15 pt-4 font-mono text-[10px] tracking-[0.18em] text-[#F8F8F8]/55 uppercase">
              ASHISH S. PODUVAL // GENUINE CONTACT CONFIG
            </div>
          </motion.aside>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
