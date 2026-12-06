"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { TRACED_VECTORS } from "./tracedVectors";

interface EnvelopeOpenerProps {
  recipientName?: string;
  greeting: string;
  subtitle: string;
  buttonText: string;
  onStartTransition?: () => void;
  onOpen: () => void;
}

export function EnvelopeOpener({
  recipientName,
  greeting,
  subtitle,
  buttonText,
  onStartTransition,
  onOpen,
}: EnvelopeOpenerProps) {
  const [opening, setOpening] = useState(false);

  // Extract display name cleanly from recipientName or greeting ("Hey, Maya." -> "Maya")
  const derivedName =
    recipientName?.trim() ||
    greeting.replace(/^hey,?\s*/i, "").replace(/\.$/, "").trim() ||
    "you";
  const isExactYou = derivedName.toLowerCase() === "you";
  const isExactButton = buttonText.trim().toLowerCase() === "tap to open ♡";

  const handleOpen = () => {
    if (opening) return;
    onStartTransition?.();
    setOpening(true);
    setTimeout(() => {
      onOpen();
    }, 550);
  };

  // Split subtitle into two balanced lines matching the design
  const words = subtitle.split(" ");
  const mid = Math.ceil(words.length / 2);
  const line1 = words.length > 3 ? words.slice(0, mid).join(" ") : subtitle;
  const line2 = words.length > 3 ? words.slice(mid).join(" ") : "";

  return (
    <section className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden px-4 pt-[clamp(4.2rem,11dvh,6.2rem)] pb-[clamp(1.2rem,3.5dvh,2.5rem)]">
      {/* Mobile-only outer flourishes (desktop uses bg-clouds-4k.jpg's painted outer flourishes) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden md:hidden"
      >
        <svg
          viewBox="0 0 60 60"
          fill="none"
          className="animate-twinkle absolute left-[7%] top-[12%] h-7 w-7 text-[#CE9A35]/80"
          style={{ animationDelay: "0.4s" }}
        >
          <path
            d="M24 10 L26 20 L36 22 L26 24 L24 34 L22 24 L12 22 L22 20 Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>

        <svg
          viewBox="0 0 180 180"
          fill="none"
          className="absolute bottom-[4%] right-[-10px] h-auto w-[clamp(6.5rem,24vw,11rem)] text-[#CE9A35]/80"
        >
          <path
            d="M54 108 L56 115 L63 117 L56 119 L54 126 L52 119 L45 117 L52 115 Z"
            fill="currentColor"
            opacity="0.75"
          />
        </svg>
      </div>

      {/* Fluid Centered Content Stack */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
        className="relative z-10 flex w-full max-w-2xl flex-col items-center gap-[clamp(0.4rem,1.4dvh,1rem)] text-center"
      >
        {/* Hybrid Greeting: Exact Vector "Hey," + Dynamic [Name]. */}
        {isExactYou ? (
          <div className="relative flex w-full max-w-[min(86vw,430px)] items-center justify-center">
            <svg
              aria-label="Hey, you."
              viewBox={`-6 -6 ${TRACED_VECTORS.heyYou.w + 12} ${TRACED_VECTORS.heyYou.h + 12}`}
              className="h-auto w-full overflow-visible"
            >
              <path d={TRACED_VECTORS.heyYou.gold} fill="#D6A13C" fillRule="evenodd" />
              <path d={TRACED_VECTORS.heyYou.ink} fill="#4C341A" fillRule="evenodd" />
            </svg>

            <svg
              aria-hidden="true"
              viewBox="0 0 48 64"
              fill="none"
              className="animate-twinkle pointer-events-none absolute -right-3 top-[34%] h-auto w-[clamp(2rem,8vw,3.2rem)] text-[#D6A13C]"
              style={{ animationDelay: "0.7s" }}
            >
              <path
                d="M28 6 L31 18 L43 21 L31 24 L28 36 L25 24 L13 21 L25 18 Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M12 46 V56 M7 51 H17"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          </div>
        ) : (
          <div className="relative inline-flex max-w-[94vw] items-center justify-center gap-2 px-8 sm:gap-3">
            {/* Exact traced left golden star & curved arc */}
            <svg
              aria-hidden="true"
              viewBox="6 14 75 128"
              className="pointer-events-none h-auto w-[clamp(2.2rem,7vw,3.4rem)] shrink-0 overflow-visible"
            >
              <path d={TRACED_VECTORS.heyOnly.gold} fill="#D6A13C" fillRule="evenodd" />
            </svg>

            {/* Unified Sedgwick Ave brush script for both "Hey," and dynamic [Name]. */}
            <h1 className="font-greeting flex -rotate-2 flex-wrap items-baseline justify-center gap-x-[0.28em] text-[clamp(2.9rem,9.6vmin,4.9rem)] leading-[0.98] tracking-[0.01em] text-[#4C341A]">
              <span>Hey,</span>
              <span className="relative inline-block">
                <span>{derivedName}.</span>
                <svg
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-2.5 left-0 h-4 w-full text-[#D6A13C]"
                  viewBox="0 0 120 18"
                  preserveAspectRatio="none"
                  fill="none"
                >
                  <path
                    d="M4 14 Q58 2 114 10"
                    stroke="currentColor"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <svg
              aria-hidden="true"
              viewBox="0 0 48 64"
              fill="none"
              className="animate-twinkle pointer-events-none h-auto w-[clamp(1.7rem,6vw,2.6rem)] shrink-0 translate-y-[0.35em] text-[#D6A13C]"
              style={{ animationDelay: "0.7s" }}
            >
              <path
                d="M28 6 L31 18 L43 21 L31 24 L28 36 L25 24 L13 21 L25 18 Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M12 46 V56 M7 51 H17"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          </div>
        )}

        {/* Editorial Italic Subtitle + Unclipped Traced Heart */}
        <div className="-mt-1 flex flex-col items-center">
          <p className="font-editorial text-[clamp(1.3rem,3.6vmin,1.9rem)] font-medium italic leading-[1.22] tracking-[0.01em] text-[#4C341A]">
            {line1}
            {line2 && (
              <>
                <br />
                {line2}
              </>
            )}
          </p>
          <svg
            aria-hidden="true"
            viewBox={`-4 -4 ${TRACED_VECTORS.subtitleHeart.w + 8} ${TRACED_VECTORS.subtitleHeart.h + 8}`}
            className="mt-1.5 h-auto w-[clamp(1.75rem,4.5vmin,2.35rem)] overflow-visible"
          >
            <path d={TRACED_VECTORS.subtitleHeart.ink} fill="#4C341A" fillRule="evenodd" />
          </svg>
        </div>

        {/* Large Scaled-Up Interactive Parchment Envelope */}
        <motion.button
          type="button"
          onClick={handleOpen}
          whileHover={{ scale: 1.02, y: -3 }}
          whileTap={{ scale: 0.98 }}
          animate={
            opening
              ? { scale: 1.05, opacity: 0, y: -20 }
              : { scale: 1, opacity: 1, y: 0 }
          }
          transition={{ duration: 0.5, ease: "easeInOut" }}
          aria-label="Open your sealed envelope"
          className="group relative mt-1 w-[min(88vw,46dvh,470px)] cursor-pointer focus:outline-none"
        >
          <img
            src="/images/theme/envelope-cutout-warm.png?v=3"
            alt="Sealed parchment envelope with twine bow, wax seal, and baby's breath"
            className="h-auto w-full select-none drop-shadow-[0_18px_28px_rgba(76,52,26,0.22)]"
            draggable={false}
          />
        </motion.button>

        {/* Exact Uploaded CTA Image ("Tap to open ♡" with torn paper & rays) */}
        <div className="mt-2 flex items-center justify-center">
          {isExactButton ? (
            <motion.button
              type="button"
              onClick={handleOpen}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              animate={opening ? { opacity: 0, y: 10 } : { opacity: 1, y: 0 }}
              aria-label={buttonText}
              className="relative w-[clamp(16rem,62vw,22rem)] cursor-pointer focus:outline-none"
            >
              <img
                src="/images/theme/cta-tap-to-open-warm.png?v=3"
                alt={buttonText}
                className="h-auto w-full select-none"
                draggable={false}
              />
            </motion.button>
          ) : (
            <div className="flex items-center justify-center gap-2 sm:gap-3">
              <svg
                aria-hidden="true"
                viewBox={`-2 -2 ${TRACED_VECTORS.raysLeft.w + 4} ${TRACED_VECTORS.raysLeft.h + 4}`}
                className="h-auto w-[clamp(1.1rem,3.5vmin,1.65rem)] overflow-visible"
              >
                <path d={TRACED_VECTORS.raysLeft.gold} fill="#D6A13C" fillRule="evenodd" />
              </svg>

              <motion.button
                type="button"
                onClick={handleOpen}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                animate={opening ? { opacity: 0, y: 10 } : { opacity: 1, y: 0 }}
                className="relative inline-flex w-[clamp(13.5rem,52vw,18.5rem)] cursor-pointer items-center justify-center focus:outline-none"
              >
                <img
                  src="/images/theme/torn-strip-exact.png"
                  alt=""
                  aria-hidden="true"
                  className="h-auto w-full select-none drop-shadow-[0_6px_12px_rgba(76,52,26,0.2)]"
                  draggable={false}
                />
                <span className="pointer-events-none absolute inset-0 flex -rotate-3 items-center justify-center font-hand text-[clamp(1.2rem,3.3vmin,1.55rem)] text-[#4C341A]">
                  {buttonText}
                </span>
              </motion.button>

              <svg
                aria-hidden="true"
                viewBox={`-2 -2 ${TRACED_VECTORS.raysRight.w + 4} ${TRACED_VECTORS.raysRight.h + 4}`}
                className="h-auto w-[clamp(1.1rem,3.5vmin,1.65rem)] overflow-visible"
              >
                <path d={TRACED_VECTORS.raysRight.gold} fill="#D6A13C" fillRule="evenodd" />
              </svg>
            </div>
          )}
        </div>
      </motion.div>
    </section>
  );
}
