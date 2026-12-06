"use client";

import { motion } from "motion/react";
import { TRACED_VECTORS } from "./tracedVectors";

export const LETTER_PAPER_URL =
  "https://res.cloudinary.com/dtr7fawdq/image/upload/v1796538493/Torn_Paper_with_Yellow_Wildflowers_stqnz0.png";

export const LETTER_HEADING_MAX_CHARS = 42;
export const LETTER_MAX_WORDS = 95;

export function countLetterWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

export function clampLetterTextWords(
  text: string,
  maxWords: number = LETTER_MAX_WORDS
): string {
  const matches = Array.from(text.matchAll(/\S+/g));
  if (matches.length <= maxWords) return text;
  const lastKept = matches[maxWords - 1];
  const cutoff = (lastKept.index ?? 0) + lastKept[0].length;
  return text.slice(0, cutoff);
}

function clampParagraphs(
  paragraphs: string[],
  maxWords: number
): string[] {
  let remaining = maxWords;
  const result: string[] = [];

  for (const para of paragraphs) {
    if (remaining <= 0) break;
    const words = para.trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) continue;
    if (words.length <= remaining) {
      result.push(words.join(" "));
      remaining -= words.length;
    } else {
      result.push(`${words.slice(0, remaining).join(" ")}...`);
      remaining = 0;
    }
  }

  return result;
}

interface ChapterLetterProps {
  heading: string;
  paragraphs: string[];
  signature?: string;
}

export function ChapterLetter({ heading, paragraphs }: ChapterLetterProps) {
  const cleanHeading = heading.trim() || "Before this year ends...";
  const isDefaultHeading =
    cleanHeading.toLowerCase().replace(/[.…]+$/, "") ===
    "before this year ends";
  const displayHeading = cleanHeading.slice(0, LETTER_HEADING_MAX_CHARS);
  const safeParagraphs = clampParagraphs(paragraphs, LETTER_MAX_WORDS);
  const headingVec = TRACED_VECTORS.beforeThisYearEnds;
  const heartVec = TRACED_VECTORS.subtitleHeart;

  return (
    <section className="relative mx-auto flex min-h-dvh w-full max-w-[min(94vw,600px)] flex-col items-center justify-center px-3 py-12 sm:px-5 sm:py-16">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.85 }}
        className="relative flex min-h-[75dvh] w-full flex-col justify-center"
      >
        {/* Torn parchment paper with top-left tape & yellow wildflowers */}
        <img
          src={LETTER_PAPER_URL}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-fill drop-shadow-[0_14px_28px_rgba(89,69,43,0.12)] select-none"
        />

        {/* Dynamic heading + handwritten letter content inside safe parchment bounds */}
        <div className="relative z-10 px-[11%] pt-[11%] pb-[18%] sm:px-[12%] sm:pt-[10%] sm:pb-[17%]">
          <div className="flex flex-col items-center">
            {isDefaultHeading ? (
              <svg
                role="heading"
                aria-level={2}
                aria-label="Before this year ends..."
                viewBox={`0 0 ${headingVec.w} ${headingVec.h}`}
                className="mx-auto h-auto w-[84%] max-w-[360px] overflow-visible"
                fill="none"
              >
                <path d={headingVec.ink} fill="#59452B" />
                <path d={headingVec.gold} fill="#D6A13C" />
              </svg>
            ) : (
              <div className="flex flex-col items-center text-center">
                <h2 className="font-script text-[clamp(2rem,5.8vw,2.65rem)] leading-[1.08] tracking-[0.01em] text-[#59452B]">
                  {displayHeading}
                </h2>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 260 22"
                  className="-mt-0.5 h-auto w-[68%] max-w-[230px]"
                  fill="none"
                >
                  <path
                    d="M8 14 C72 4 176 3 246 11 C254 12 252 17 240 19"
                    stroke="#D6A13C"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            )}
          </div>

          <div className="mt-5 space-y-3.5 sm:mt-6 sm:space-y-4">
            {safeParagraphs.map((para, idx) => (
              <motion.p
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="font-hand text-[clamp(1.04rem,3.4vw,1.3rem)] font-normal leading-[1.46] tracking-[0.005em] text-[#59452B]"
              >
                {para}
              </motion.p>
            ))}

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.25 }}
              className="flex justify-center pt-1.5 sm:pt-2"
            >
              <svg
                aria-hidden="true"
                viewBox={`0 0 ${heartVec.w} ${heartVec.h}`}
                className="h-auto w-[26px] sm:w-[30px]"
                fill="none"
              >
                <path d={heartVec.ink} fill="#59452B" />
              </svg>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
