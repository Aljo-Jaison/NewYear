"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  Image as ImageIcon,
  Link2,
  Pencil,
  Sparkles,
} from "lucide-react";
import { CornerWatercolorClouds, DreamyHeader } from "./DreamyBackdrop";
import { TRACED_VECTORS } from "./tracedVectors";

const HERO_ENVELOPE_URL =
  "https://res.cloudinary.com/dtr7fawdq/image/upload/v1796578913/Because_of_You_Memory_Envelope_dybo5k.png";

export function LandingPage() {
  const cyo = TRACED_VECTORS.landingCreateYourOwn;
  const ml = TRACED_VECTORS.landingMemoryLetter;
  const heartVec = TRACED_VECTORS.subtitleHeart;

  return (
    <main className="watercolor-sky relative flex h-dvh w-full flex-col items-center justify-between overflow-hidden px-4 pt-[clamp(3.6rem,8.5dvh,5.25rem)] pb-[clamp(0.65rem,2dvh,1.5rem)] text-center">
      <div className="paper-grain pointer-events-none fixed left-0 top-0 z-0 h-[100lvh] w-full [transform:translate3d(0,0,0)]" />
      <CornerWatercolorClouds />

      <DreamyHeader isOpened={false} isMuted={false} onToggleMute={() => {}} />

      <div className="relative z-10 flex min-h-0 w-full max-w-[min(94vw,520px)] flex-1 flex-col items-center justify-evenly gap-[clamp(0.25rem,1dvh,0.8rem)]">
        {/* Hero Headline: Traced "Create your own" + Torn Strip "memory letter" */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative flex w-full shrink-0 flex-col items-center"
        >
          <svg
            aria-label="Create your own"
            viewBox={`-6 -6 ${cyo.w + 12} ${cyo.h + 12}`}
            className="h-auto w-[min(64vw,26dvh,22rem)] overflow-visible"
            fill="none"
          >
            <path d={cyo.ink} fill="#4C341A" fillRule="evenodd" />
          </svg>

          <div className="-mt-1.5 flex items-center justify-center gap-1.5 sm:-mt-2.5 sm:gap-2">
            <svg
              aria-hidden="true"
              viewBox={`-2 -2 ${TRACED_VECTORS.raysLeft.w + 4} ${TRACED_VECTORS.raysLeft.h + 4}`}
              className="h-auto w-[clamp(0.95rem,3.6vw,1.35rem)] shrink-0 overflow-visible"
            >
              <path
                d={TRACED_VECTORS.raysLeft.gold}
                fill="#D6A13C"
                fillRule="evenodd"
              />
            </svg>

            <div className="relative inline-flex w-[min(58vw,24dvh,19.5rem)] items-center justify-center">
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
              className="h-auto w-[clamp(0.95rem,3.6vw,1.35rem)] shrink-0 overflow-visible"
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
        <p className="shrink-0 font-editorial text-[clamp(0.95rem,2.2dvh,1.32rem)] font-medium italic leading-[1.25] text-[#4C341A]">
          Make a personalized experience
          <br />
          for someone who made your year special.
        </p>

        {/* Hero Cloudinary Open Envelope Showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.08 }}
          className="relative flex min-h-0 shrink items-center justify-center"
        >
          <img
            src={HERO_ENVELOPE_URL}
            alt="Because of You open memory envelope with Polaroids and golden heart seal"
            draggable={false}
            className="max-h-[30dvh] w-auto max-w-[min(86vw,390px)] select-none object-contain drop-shadow-[0_14px_26px_rgba(76,52,26,0.2)] sm:max-h-[34dvh]"
          />
        </motion.div>

        {/* Primary Pill CTA Button -> /create */}
        <div className="relative flex shrink-0 items-center justify-center gap-2.5">
          <svg
            aria-hidden="true"
            viewBox="0 0 40 44"
            fill="none"
            className="pointer-events-none h-auto w-[clamp(1.35rem,4.5vw,1.85rem)] text-[#D6A13C]"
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
            className="inline-flex items-center gap-2 rounded-full border border-[#F5DFAA]/60 bg-gradient-to-b from-[#7E5424] to-[#5B3B18] px-6 py-[clamp(0.55rem,1.4dvh,0.8rem)] text-[#FFF8E6] shadow-[0_10px_24px_rgba(76,52,26,0.28),inset_0_1px_1px_rgba(255,244,212,0.35)] transition hover:scale-[1.03] active:scale-[0.98]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#F3CF7A] sm:h-4 sm:w-4" />
            <span className="font-editorial text-[clamp(1rem,2.3dvh,1.28rem)] italic leading-none">
              Create Yours Now
            </span>
            <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </Link>

          <svg
            aria-hidden="true"
            viewBox={`-2 -2 ${TRACED_VECTORS.raysRight.w + 4} ${TRACED_VECTORS.raysRight.h + 4}`}
            className="pointer-events-none h-auto w-[clamp(0.95rem,3.5vw,1.25rem)] shrink-0 overflow-visible"
          >
            <path
              d={TRACED_VECTORS.raysRight.gold}
              fill="#D6A13C"
              fillRule="evenodd"
            />
          </svg>
        </div>

        {/* 3-Column Feature Strip */}
        <div className="grid w-full max-w-[400px] shrink-0 grid-cols-3 items-start text-center">
          <div className="flex flex-col items-center gap-1 border-r border-[#CE9A35]/40 px-1.5">
            <ImageIcon className="h-4 w-4 stroke-[1.6] text-[#59452B] sm:h-[18px] sm:w-[18px]" />
            <span className="font-editorial text-[clamp(0.72rem,1.6dvh,0.85rem)] leading-tight text-[#4C341A]">
              Add your
              <br />
              memories
            </span>
          </div>
          <div className="flex flex-col items-center gap-1 border-r border-[#CE9A35]/40 px-1.5">
            <Pencil className="h-4 w-4 stroke-[1.6] text-[#59452B] sm:h-[18px] sm:w-[18px]" />
            <span className="font-editorial text-[clamp(0.72rem,1.6dvh,0.85rem)] leading-tight text-[#4C341A]">
              Personalize
              <br />
              the message
            </span>
          </div>
          <div className="flex flex-col items-center gap-1 px-1.5">
            <Link2 className="h-4 w-4 stroke-[1.6] text-[#59452B] sm:h-[18px] sm:w-[18px]" />
            <span className="font-editorial text-[clamp(0.72rem,1.6dvh,0.85rem)] leading-tight text-[#4C341A]">
              Get your
              <br />
              shareable link
            </span>
          </div>
        </div>

        {/* Bottom Taped Torn-Paper Note Strip */}
        <div className="relative inline-flex w-[min(60vw,24dvh,18.5rem)] shrink-0 items-center justify-center">
          <img
            src="/images/theme/masking-tape-hd.png?v=2"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -top-2 left-[20%] z-20 h-auto w-11 -rotate-3 opacity-85 select-none sm:w-12"
          />
          <img
            src="/images/theme/cta-ribbon-warm.png"
            alt=""
            aria-hidden="true"
            draggable={false}
            className="h-auto w-full select-none drop-shadow-[0_6px_14px_rgba(76,52,26,0.16)]"
          />
          <span className="pointer-events-none absolute inset-0 flex -rotate-[2.5deg] items-center justify-center gap-1 font-hand text-[clamp(0.8rem,1.9dvh,1.05rem)] text-[#4C341A]">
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
      <footer className="relative z-10 shrink-0 pt-1 text-center">
        <p className="font-hand text-[11px] tracking-wide text-[#7A6345]/80">
          made with love AJ ♡
        </p>
      </footer>
    </main>
  );
}
