"use client";

import { motion } from "motion/react";
import { TRACED_VECTORS } from "./tracedVectors";

interface ChapterMainMessageProps {
  lineBefore?: string;
  highlightWord?: string;
  lineAfter?: string;
}

export function ChapterMainMessage({
  lineBefore = "This year was special because",
  highlightWord = "you",
  lineAfter = "were part of it.",
}: ChapterMainMessageProps) {
  const { w, h, ink, gold } = TRACED_VECTORS.screen2You;
  const isExactYou = highlightWord.trim().toLowerCase() === "you";

  return (
    <section className="relative flex h-dvh min-h-dvh w-full flex-col items-center justify-center overflow-hidden px-6 py-20">
      {/* Centered 3-Line Editorial Statement with Encircled Word */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, ease: "easeOut" }}
        className="relative z-10 flex max-w-3xl flex-col items-center gap-2 text-center font-editorial text-[clamp(2rem,6.5vmin,3.75rem)] font-medium italic leading-[1.2] text-[#4C341A]"
      >
        {lineBefore && <span>{lineBefore}</span>}

        {highlightWord && (
          <span className="my-1 inline-flex items-center justify-center">
            {isExactYou ? (
              <svg
                aria-label="you"
                viewBox={`-4 -4 ${w + 8} ${h + 8}`}
                className="h-[1.75em] w-auto overflow-visible"
              >
                <path d={gold} fill="#D6A13C" fillRule="evenodd" />
                <path d={ink} fill="#4C341A" fillRule="evenodd" />
              </svg>
            ) : (
              <span className="relative inline-block px-7 py-2 font-script not-italic text-[1.45em] leading-none text-[#4C341A]">
                {highlightWord}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 220 96"
                  preserveAspectRatio="none"
                  fill="none"
                  className="pointer-events-none absolute inset-0 h-full w-full overflow-visible text-[#D6A13C]"
                >
                  <motion.path
                    d="M192 22 C164 8, 92 6, 46 20 C12 30, 4 54, 18 70 C36 90, 128 92, 178 76 C214 64, 218 36, 176 22"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.9, delay: 0.25, ease: "easeInOut" }}
                  />
                </svg>
              </span>
            )}
          </span>
        )}

        {lineAfter && <span>{lineAfter}</span>}
      </motion.div>
    </section>
  );
}
