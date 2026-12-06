"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Image as ImageIcon, Link2, Pencil, Sparkles } from "lucide-react";
import { CornerWatercolorClouds, DreamyHeader } from "./DreamyBackdrop";
import { TRACED_VECTORS } from "./tracedVectors";

export function LandingPage() {
  const cyo = TRACED_VECTORS.landingCreateYourOwn;
  const ml = TRACED_VECTORS.landingMemoryLetter;
  const headerVec = TRACED_VECTORS.becauseOfYou;
  const heartVec = TRACED_VECTORS.subtitleHeart;

  return (
    <main className="watercolor-sky relative flex min-h-dvh w-full flex-col items-center justify-between overflow-x-hidden px-4 pt-[clamp(4.4rem,10dvh,6rem)] pb-8 text-center">
      <div className="paper-grain pointer-events-none fixed left-0 top-0 z-0 h-[100lvh] w-full [transform:translate3d(0,0,0)]" />
      <CornerWatercolorClouds />

      <DreamyHeader isOpened={false} isMuted={false} onToggleMute={() => {}} />

      <div className="relative z-10 flex w-full max-w-[min(94vw,540px)] flex-1 flex-col items-center justify-center gap-4 sm:gap-5">
        {/* Hero Headline: Traced "Create your own" + Torn Strip "memory letter" */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="relative flex w-full flex-col items-center"
        >
          <svg
            aria-label="Create your own"
            viewBox={`-6 -6 ${cyo.w + 12} ${cyo.h + 12}`}
            className="h-auto w-[clamp(15.5rem,72vw,24rem)] overflow-visible"
            fill="none"
          >
            <path d={cyo.ink} fill="#4C341A" fillRule="evenodd" />
          </svg>

          <div className="-mt-2 flex items-center justify-center gap-1.5 sm:-mt-3 sm:gap-2">
            <svg
              aria-hidden="true"
              viewBox={`-2 -2 ${TRACED_VECTORS.raysLeft.w + 4} ${TRACED_VECTORS.raysLeft.h + 4}`}
              className="h-auto w-5 shrink-0 overflow-visible sm:w-6"
            >
              <path
                d={TRACED_VECTORS.raysLeft.gold}
                fill="#D6A13C"
                fillRule="evenodd"
              />
            </svg>

            <div className="relative inline-flex w-[clamp(14.5rem,66vw,21.5rem)] items-center justify-center">
              <img
                src="/images/theme/cta-ribbon-warm.png"
                alt=""
                aria-hidden="true"
                draggable={false}
                className="h-auto w-full select-none drop-shadow-[0_6px_12px_rgba(76,52,26,0.16)]"
              />
              <svg
                aria-label="memory letter"
                viewBox={`-8 -8 ${ml.w + 16} ${ml.h + 16}`}
                className="pointer-events-none absolute inset-0 m-auto h-auto w-[84%] -rotate-[1.5deg] overflow-visible"
                fill="none"
              >
                <path d={ml.ink} fill="#4C341A" fillRule="evenodd" />
              </svg>
            </div>

            <svg
              aria-hidden="true"
              viewBox={`-2 -2 ${TRACED_VECTORS.raysRight.w + 4} ${TRACED_VECTORS.raysRight.h + 4}`}
              className="h-auto w-5 shrink-0 overflow-visible sm:w-6"
            >
              <path
                d={TRACED_VECTORS.raysRight.gold}
                fill="#D6A13C"
                fillRule="evenodd"
              />
            </svg>
          </div>
        </motion.div>

        {/* Editorial Italic Subtitle */}
        <p className="font-editorial text-[clamp(1.12rem,3.6vw,1.42rem)] font-medium italic leading-[1.3] text-[#4C341A]">
          Make a personalized experience
          <br />
          for someone who made your year special.
        </p>

        {/* Open Envelope Showcase with Peeking Card & Two Tilted Polaroids */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1 }}
          className="relative mt-1 flex w-full max-w-[min(92vw,420px)] flex-col items-center pt-4"
        >
          {/* Left golden 3-dash sunburst */}
          <svg
            aria-hidden="true"
            viewBox="0 0 36 32"
            fill="none"
            className="pointer-events-none absolute left-3 top-2 z-30 h-7 w-7 text-[#D6A13C] sm:left-6 sm:h-8 sm:w-8"
          >
            <path
              d="M8 22 L20 24 M12 12 L22 18 M20 4 L25 14"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>

          {/* Right golden cross-star */}
          <svg
            aria-hidden="true"
            viewBox="0 0 28 28"
            fill="none"
            className="animate-twinkle pointer-events-none absolute right-3 top-1 z-30 h-6 w-6 text-[#D6A13C] sm:right-6"
          >
            <path
              d="M14 4 L15.5 24 M5 14 L23 11 M8 8 L20 20"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
            />
          </svg>

          {/* Left golden loop swirl behind envelope */}
          <svg
            aria-hidden="true"
            viewBox="0 0 110 56"
            fill="none"
            className="pointer-events-none absolute -left-8 top-[52%] z-0 h-auto w-24 text-[#D6A13C]/85"
          >
            <path
              d="M4 46 C26 14 54 12 62 24 C67 31 58 38 52 32 C46 26 62 12 104 20"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
          </svg>

          {/* Peeking Polaroids + Center Keepsake Card Layer (behind envelope pocket) */}
          <div className="relative z-10 flex w-full items-end justify-center">
            {/* Left Polaroid peeking behind envelope */}
            <div className="absolute -bottom-2 left-[5%] z-0 w-[34%] -rotate-[12deg] border border-[#E2C892] bg-[#FFFDF7] p-1.5 pb-4 shadow-[0_10px_20px_rgba(76,52,26,0.2)]">
              <img
                src="/images/demo/sunset.svg"
                alt=""
                className="aspect-[4/3] w-full object-cover"
              />
            </div>

            {/* Right Polaroid peeking behind envelope */}
            <div className="absolute -bottom-2 right-[5%] z-0 w-[34%] rotate-[11deg] border border-[#E2C892] bg-[#FFFDF7] p-1.5 pb-4 shadow-[0_10px_20px_rgba(76,52,26,0.2)]">
              <img
                src="/images/demo/film-3.svg"
                alt=""
                className="aspect-[4/3] w-full object-cover"
              />
            </div>

            {/* Center Parchment Card Popping Out of Envelope */}
            <div
              className="relative z-10 mb-[22%] w-[52%] -rotate-[2deg] border border-[#E7CFA0] bg-[#FFF9E6] px-3.5 pt-3.5 pb-16 shadow-[0_12px_26px_rgba(76,52,26,0.2)] sm:pb-20"
              style={{
                backgroundImage:
                  "linear-gradient(180deg, rgba(255,249,230,0.96) 0%, rgba(252,232,175,0.85) 68%, rgba(238,186,98,0.75) 100%)",
              }}
            >
              <svg
                aria-hidden="true"
                viewBox={`-4 -4 ${headerVec.w + 8} ${headerVec.h + 8}`}
                className="mx-auto h-auto w-[68%] overflow-visible"
              >
                <path d={headerVec.gold} fill="#D6A13C" fillRule="evenodd" />
                <path d={headerVec.ink} fill="#4C341A" fillRule="evenodd" />
              </svg>
              <p className="mt-2 font-hand text-[clamp(0.95rem,3vw,1.2rem)] leading-[1.24] text-[#4C341A]">
                This year
                <br />
                was special
                <br />
                because you
                <br />
                were part of it.
              </p>
            </div>
          </div>

          {/* Front Open Envelope Pocket with Twine, Wax Seal & Baby's Breath */}
          <img
            src="/images/theme/landing-envelope-pocket.png"
            alt="Open keepsake envelope with golden heart seal and baby's breath"
            draggable={false}
            className="pointer-events-none relative z-20 -mt-[34%] h-auto w-[86%] select-none drop-shadow-[0_16px_26px_rgba(76,52,26,0.24)]"
          />
        </motion.div>

        {/* Primary Pill CTA Button -> /create */}
        <div className="relative mt-1 flex items-center justify-center gap-3">
          <svg
            aria-hidden="true"
            viewBox="0 0 40 44"
            fill="none"
            className="pointer-events-none h-auto w-8 text-[#D6A13C]"
          >
            <path
              d="M16 4 L18 24 M6 14 L26 11 M9 7 L23 21"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
            <path
              d="M32 26 V32 M29 29 H35 M28 38 V42 M26 40 H30"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>

          <Link
            href="/create"
            className="inline-flex items-center gap-2.5 rounded-full border border-[#F5DFAA]/60 bg-gradient-to-b from-[#7E5424] to-[#5B3B18] px-7 py-3 text-[#FFF8E6] shadow-[0_10px_24px_rgba(76,52,26,0.28),inset_0_1px_1px_rgba(255,244,212,0.35)] transition hover:scale-[1.03] active:scale-[0.98]"
          >
            <Sparkles className="h-4 w-4 text-[#F3CF7A]" />
            <span className="font-editorial text-[clamp(1.1rem,3.6vw,1.32rem)] italic leading-none">
              Create Yours Now
            </span>
            <ArrowRight className="h-4 w-4" />
          </Link>

          <svg
            aria-hidden="true"
            viewBox={`-2 -2 ${TRACED_VECTORS.raysRight.w + 4} ${TRACED_VECTORS.raysRight.h + 4}`}
            className="pointer-events-none h-auto w-5 shrink-0 overflow-visible"
          >
            <path
              d={TRACED_VECTORS.raysRight.gold}
              fill="#D6A13C"
              fillRule="evenodd"
            />
          </svg>
        </div>

        {/* 3-Column Feature Strip */}
        <div className="mt-2 grid w-full max-w-[430px] grid-cols-3 items-start text-center">
          <div className="flex flex-col items-center gap-1.5 border-r border-[#CE9A35]/40 px-2">
            <ImageIcon className="h-5 w-5 stroke-[1.6] text-[#59452B]" />
            <span className="font-editorial text-xs leading-tight text-[#4C341A] sm:text-sm">
              Add your
              <br />
              memories
            </span>
          </div>
          <div className="flex flex-col items-center gap-1.5 border-r border-[#CE9A35]/40 px-2">
            <Pencil className="h-5 w-5 stroke-[1.6] text-[#59452B]" />
            <span className="font-editorial text-xs leading-tight text-[#4C341A] sm:text-sm">
              Personalize
              <br />
              the message
            </span>
          </div>
          <div className="flex flex-col items-center gap-1.5 px-2">
            <Link2 className="h-5 w-5 stroke-[1.6] text-[#59452B]" />
            <span className="font-editorial text-xs leading-tight text-[#4C341A] sm:text-sm">
              Get your
              <br />
              shareable link
            </span>
          </div>
        </div>

        {/* Bottom Taped Torn-Paper Note Strip */}
        <div className="relative mt-2 inline-flex w-[clamp(15.5rem,68vw,21rem)] items-center justify-center">
          <img
            src="/images/theme/masking-tape-hd.png?v=2"
            alt=""
            aria-hidden="true"
            className="pointer-events-none -top-2.5 left-[20%] z-20 h-auto w-14 -rotate-3 opacity-85 select-none absolute"
          />
          <img
            src="/images/theme/cta-ribbon-warm.png"
            alt=""
            aria-hidden="true"
            draggable={false}
            className="h-auto w-full select-none drop-shadow-[0_6px_14px_rgba(76,52,26,0.16)]"
          />
          <span className="pointer-events-none absolute inset-0 flex -rotate-[2.5deg] items-center justify-center gap-1.5 font-hand text-[clamp(0.95rem,3.3vw,1.15rem)] text-[#4C341A]">
            <span>A little thank you, from you.</span>
            <svg
              aria-hidden="true"
              viewBox={`-2 -2 ${heartVec.w + 4} ${heartVec.h + 4}`}
              className="h-auto w-[0.95em] overflow-visible"
            >
              <path d={heartVec.ink} fill="#4C341A" fillRule="evenodd" />
            </svg>
          </span>
        </div>
      </div>

      {/* Subtle footer watermark */}
      <footer className="relative z-10 mt-5 text-center">
        <p className="font-hand text-[11px] tracking-wide text-[#7A6345]/75">
          made with love AJ ♡
        </p>
      </footer>
    </main>
  );
}
