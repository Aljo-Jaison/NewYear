"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  Lightbulb,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";

export interface RecentLetterSummary {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  status: "OG Live" | "Published" | "Draft";
  thumbSrc: string;
  deletable?: boolean;
}

interface DashboardHomeProps {
  recentLetters: RecentLetterSummary[];
  onCreateNew: () => void;
  onEditLetter: (id: string) => void;
  onViewAllLetters: () => void;
  onDeleteLetter: (slug: string) => void;
}

export function DashboardHome({
  recentLetters,
  onCreateNew,
  onEditLetter,
  onViewAllLetters,
  onDeleteLetter,
}: DashboardHomeProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, href: string) => {
    try {
      const url = `${window.location.origin}${href}`;
      await navigator.clipboard.writeText(url);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Ignore clipboard failures in restricted contexts
    }
  };

  return (
    <div className="space-y-7">
      {/* Clean Rounded Hero Banner ("Start a new letter") */}
      <section className="relative overflow-hidden rounded-2xl border border-[#E5C989]/75 bg-gradient-to-r from-[#FFF9E8] via-[#FDF2D4] to-[#FCEBC0] px-6 py-7 shadow-[0_12px_30px_rgba(76,52,26,0.08)] sm:px-9 sm:py-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          {/* Left: Tilted Polaroid + Tape + Yellow Wildflowers */}
          <div className="relative flex shrink-0 items-center justify-center pl-4 sm:pl-6">
            <img
              src="/images/theme/flowers-yellow.png"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-3 -left-3 z-20 h-auto w-20 -rotate-12 select-none drop-shadow-[0_4px_8px_rgba(76,52,26,0.16)]"
            />
            <div className="relative z-10 w-36 -rotate-6 rounded-sm border border-[#E2C892] bg-[#FFFDF7] p-2 pb-4 shadow-[0_10px_20px_rgba(76,52,26,0.18)] sm:w-44">
              <img
                src="/images/theme/masking-tape-hd.png?v=2"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute -top-2.5 left-1/2 z-20 h-auto w-14 -translate-x-1/2 select-none"
              />
              <img
                src="/images/demo/sunset.svg"
                alt="Sunset memory"
                className="aspect-[4/3] w-full object-cover"
              />
              <span className="mt-1.5 flex justify-end pr-0.5 text-xs text-[#6A4C2A]">
                ♡
              </span>
            </div>
          </div>

          {/* Center: Editorial Copy + Primary CTA */}
          <div className="flex-1 text-center md:text-left">
            <h2 className="font-editorial text-2xl font-semibold tracking-tight text-[#4C341A] sm:text-3xl">
              Start a new letter
            </h2>
            <p className="mt-1.5 max-w-md text-sm leading-relaxed text-[#6A4C2A]">
              Create a personalised website letter with your photos, favourite
              memories, and a custom magic link to send.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3 md:justify-start">
              <button
                type="button"
                onClick={onCreateNew}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#4C341A] px-5 py-2.5 text-sm font-medium text-[#FFF8E6] shadow-sm transition hover:bg-[#3A2712] active:scale-[0.98]"
              >
                <Plus className="h-4 w-4" />
                <span>Create New</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Right: Hand-Drawn Envelope Doodle */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden shrink-0 pr-2 lg:block"
          >
            <svg viewBox="0 0 180 110" className="h-24 w-auto" fill="none">
              <path
                d="M12 88 C38 82 54 64 70 72 C76 75 74 84 66 84 C58 84 62 72 80 68"
                stroke="#D6A13C"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <g transform="translate(86, 22) rotate(11)">
                <rect
                  x="0"
                  y="0"
                  width="76"
                  height="52"
                  rx="5"
                  fill="#FFF8E6"
                  fillOpacity="0.65"
                  stroke="#CE9A35"
                  strokeWidth="1.7"
                />
                <path
                  d="M2 3 L38 29 L74 3 M2 49 L27 25 M74 49 L49 25"
                  stroke="#CE9A35"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M38 33 C34.5 29.8 31 27 31 23.3 C31 20.9 32.8 19.3 35.1 19.7 C36.5 19.9 37.4 21 38 22.3 C38.6 21 39.5 19.9 40.9 19.7 C43.2 19.3 45 20.9 45 23.3 C45 27 41.5 29.8 38 33 Z"
                  fill="#E8B954"
                  stroke="#CE9A35"
                  strokeWidth="1.3"
                />
              </g>
              <path
                d="M78 16 L84 22 M74 26 L81 28"
                stroke="#D6A13C"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <path
                d="M172 16 L166 22 M176 26 L169 28"
                stroke="#D6A13C"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
      </section>

      {/* Bottom Two-Column Split: Recent Letters + Tips Card */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Your Recent Letters */}
        <div className="lg:col-span-7">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-editorial text-lg font-semibold text-[#4C341A] sm:text-xl">
              Your Recent Letters
            </h3>
            <button
              type="button"
              onClick={onViewAllLetters}
              className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-[#6A4C2A] transition hover:text-[#4C341A]"
            >
              <span>View All</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {recentLetters.length === 0 ? (
              <div className="rounded-2xl border border-[#E5C989]/75 bg-[#FFF9E8]/90 px-5 py-8 text-center">
                <p className="font-editorial text-lg text-[#4C341A]">
                  No letters created yet
                </p>
                <p className="mt-1 text-xs text-[#7A6345]">
                  Click &ldquo;Create New&rdquo; above to craft a personalised
                  keepsake letter.
                </p>
              </div>
            ) : (
              recentLetters.map((letter) => (
              <div
                key={letter.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E5C989]/75 bg-[#FFF9E8]/95 px-4 py-3 shadow-[0_4px_14px_rgba(76,52,26,0.05)] transition hover:border-[#CE9A35]/70"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="h-12 w-14 shrink-0 overflow-hidden rounded-lg border border-[#E5C989]/70 bg-[#FBEFC9] shadow-xs">
                    <img
                      src={letter.thumbSrc}
                      alt={letter.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <Link
                      href={letter.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-editorial text-base font-semibold text-[#4C341A] hover:underline"
                    >
                      <span className="truncate">{letter.title}</span>
                      <ExternalLink className="h-3 w-3 shrink-0 text-[#9B6D21]" />
                    </Link>
                    <p className="truncate text-xs text-[#7A6345]">
                      {letter.subtitle}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                      letter.status === "OG Live" || letter.status === "Published"
                        ? "bg-[#DFECCE] text-[#35592B]"
                        : "bg-[#FAE3B4] text-[#7D5218]"
                    }`}
                  >
                    {letter.status}
                  </span>

                  <button
                    type="button"
                    onClick={() => onEditLetter(letter.id)}
                    title="Edit keepsake"
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#D6A13C]/35 bg-[#FFFDF7] px-2.5 py-1 text-[11px] font-medium text-[#4C341A] transition hover:bg-[#FFEDAC]/65"
                  >
                    <Pencil className="h-3 w-3" />
                    <span>Edit</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCopy(letter.id, letter.href)}
                    title="Copy keepsake link"
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#D6A13C]/35 bg-[#FFFDF7] px-2.5 py-1 text-[11px] font-medium text-[#59452B] transition hover:bg-[#FFEDAC]/65"
                  >
                    <Copy className="h-3 w-3" />
                    <span>{copiedId === letter.id ? "Copied" : "Copy"}</span>
                  </button>

                  {letter.deletable && (
                    <button
                      type="button"
                      onClick={() => onDeleteLetter(letter.id)}
                      title="Remove recipient letter"
                      aria-label={`Delete ${letter.title}`}
                      className="inline-flex cursor-pointer items-center justify-center rounded-full border border-[#D9826C]/35 bg-[#FFFDF7] p-1.5 text-[#9A4230] transition hover:bg-[#FCE8E3]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
              ))
            )}
          </div>
        </div>

        {/* Right: Clean Rounded Tips Card */}
        <div className="relative lg:col-span-5 lg:pt-8">
          <div className="relative rounded-2xl border border-[#E5C989]/75 bg-gradient-to-b from-[#FFF9E9] to-[#FCEFC9] px-6 py-6 shadow-[0_10px_24px_rgba(76,52,26,0.08)]">
            <div className="flex items-center gap-2">
              <Lightbulb className="h-4 w-4 shrink-0 text-[#CE9A35]" />
              <h3 className="font-editorial text-lg font-semibold text-[#4C341A]">
                Tips for a Meaningful Letter
              </h3>
            </div>

            <ul className="mt-4 space-y-3 pr-10 text-xs leading-relaxed text-[#59452B] sm:text-sm">
              {[
                "Add your favourite photos together — each slot updates live",
                "Write from the heart, keep it warm and personal",
                "Publish to generate your own random shareable link",
                "Created letters & photos auto-delete after 30 days",
              ].map((tip) => (
                <li key={tip} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#CE9A35]" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>

            <img
              src="/images/theme/flowers-yellow.png"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-2 right-2 z-20 h-auto w-20 rotate-[8deg] select-none drop-shadow-[0_4px_8px_rgba(76,52,26,0.14)]"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
