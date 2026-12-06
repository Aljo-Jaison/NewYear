"use client";

import { motion } from "motion/react";
import type { ImageAdjust } from "@/data/recipients";
import { TRACED_VECTORS } from "./tracedVectors";
import { AdjustableImage } from "./AdjustableImage";

interface ChapterHeroMemoryProps {
  heading: string;
  title?: string;
  photoSrc: string;
  photoAdjust?: ImageAdjust;
  photoCaption: string;
  message: string;
  isHeroSelected?: boolean;
  onSelectHero?: () => void;
  onAdjustHero?: (adjust: ImageAdjust) => void;
}

export function ChapterHeroMemory({
  title = "Thank you for being you.",
  photoSrc,
  photoAdjust,
  photoCaption,
  message,
  isHeroSelected = false,
  onSelectHero,
  onAdjustHero,
}: ChapterHeroMemoryProps) {
  const isEditing = Boolean(onAdjustHero);
  const { w: tyW, h: tyH, ink: tyInk, gold: tyGold } =
    TRACED_VECTORS.thankYouForBeingYou;
  const { w: hW, h: hH, ink: hInk } = TRACED_VECTORS.subtitleHeart;
  const isDefaultTitle =
    title.trim().toLowerCase() === "thank you for being you.";

  return (
    <section className="relative mx-auto flex min-h-dvh w-full max-w-[min(94vw,640px)] flex-col items-center justify-center overflow-visible px-5 pt-[clamp(4.5rem,10dvh,6rem)] pb-16 text-center">
      {/* Tilted Polaroid Card over Torn Parchment Mat */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 16 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative w-full max-w-[clamp(17.5rem,68vw,25rem)]"
      >
        {/* Top-left golden 3-dash sunburst */}
        <svg
          aria-hidden="true"
          viewBox="0 0 36 32"
          fill="none"
          className="pointer-events-none absolute -left-4 -top-2 z-30 h-7 w-7 text-[#CE9A35] sm:-left-6 sm:h-8 sm:w-8"
        >
          <path
            d="M8 22 L20 24 M12 12 L22 18 M20 4 L25 14"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>

        {/* Right-edge golden 3-dash sunburst above baby's breath */}
        <svg
          aria-hidden="true"
          viewBox="0 0 36 32"
          fill="none"
          className="pointer-events-none absolute -right-7 top-[44%] z-30 h-7 w-7 text-[#CE9A35] sm:-right-9 sm:h-8 sm:w-8"
        >
          <path
            d="M6 12 L18 6 M8 18 L22 16 M6 24 L18 26"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>

        {/* Torn-edge Parchment Backing Mat tilted opposite to Polaroid */}
        <img
          src="/images/theme/hero-torn-mat.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -inset-4 z-0 h-[calc(100%+2rem)] w-[calc(100%+2rem)] rotate-[8deg] select-none object-fill drop-shadow-[0_14px_24px_rgba(76,52,26,0.2)] sm:-inset-5 sm:h-[calc(100%+2.5rem)] sm:w-[calc(100%+2.5rem)]"
          draggable={false}
        />

        {/* Hero Polaroid Frame (-rotate-[5deg]) */}
        <div className="relative z-10 -rotate-[5deg] border border-[#DFC99B]/85 bg-gradient-to-b from-[#FCF6E8] to-[#F7EBD2] p-3 pb-6 shadow-[0_20px_42px_-12px_rgba(76,52,26,0.34),0_4px_12px_-2px_rgba(76,52,26,0.16)] sm:p-4 sm:pb-7">
          <div className="paper-grain pointer-events-none absolute inset-0 opacity-60" />

          {/* Realistic translucent masking tape at top */}
          <img
            src="/images/theme/masking-tape-hd.png?v=2"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -top-[7%] left-1/2 z-20 h-auto w-[34%] -translate-x-1/2 rotate-1 select-none drop-shadow-[0_2px_4px_rgba(76,52,26,0.18)]"
            draggable={false}
          />

          {/* Dynamic Photo Window */}
          <div className="relative aspect-square w-full overflow-hidden bg-[#EFE0BE] ring-1 ring-[#D7BC8A]/70 shadow-[inset_0_2px_6px_rgba(76,52,26,0.18)]">
            <AdjustableImage
              src={photoSrc}
              alt={photoCaption || "A moment worth keeping"}
              adjust={photoAdjust}
              editable={isEditing}
              isSelected={isEditing && isHeroSelected}
              onSelect={onSelectHero}
              onChangeAdjust={onAdjustHero}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Dynamic Handwritten Caption matching Screen 03 & 04 font */}
          <div className="relative z-10 mt-3 min-h-[1.8rem] text-center">
            {photoCaption?.trim() && (
              <p className="font-hand text-[clamp(1.15rem,3.1vmin,1.5rem)] leading-tight text-[#4C341A]">
                {photoCaption}
              </p>
            )}
          </div>
        </div>

        {/* Pressed White Baby's Breath Sprig on Bottom-Right */}
        <img
          src="/images/theme/babys-breath-s5.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-7 -right-7 z-30 h-auto w-28 rotate-[10deg] select-none sm:-bottom-9 sm:-right-9 sm:w-36"
          draggable={false}
        />
      </motion.div>

      {/* Dynamic Title ("Thank you for being you.") + Sub-caption + Heart */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.75, delay: 0.15 }}
        className="relative z-20 mt-10 flex w-full max-w-md flex-col items-center sm:mt-12"
      >
        {isDefaultTitle ? (
          <svg
            aria-label={title}
            viewBox={`-6 -6 ${tyW + 12} ${tyH + 28}`}
            className="h-auto w-[clamp(16rem,82vw,26rem)] overflow-visible"
          >
            <path d={tyGold} fill="#D6A13C" fillRule="evenodd" />
            {/* Smooth golden underline placed strictly below y's descender (y_max=191) */}
            <path
              d="M252 206 Q326 192 400 198"
              stroke="#D6A13C"
              strokeWidth="4.4"
              strokeLinecap="round"
              fill="none"
            />
            <path d={tyInk} fill="#4C341A" fillRule="evenodd" />
          </svg>
        ) : (
          <div className="relative inline-block px-6">
            <h2 className="font-script -rotate-1 text-[clamp(2.5rem,7.2vmin,3.8rem)] leading-[1.1] text-[#4C341A]">
              {title}
            </h2>
            <svg
              aria-hidden="true"
              className="mx-auto mt-1 h-4 w-44 text-[#D6A13C]"
              viewBox="0 0 180 18"
              fill="none"
            >
              <path
                d="M10 14 Q90 2 170 11"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </div>
        )}

        {message?.trim() && (
          <p className="mt-3 font-editorial text-[clamp(1.35rem,3.8vmin,1.95rem)] font-medium italic text-[#4C341A]">
            {message}
          </p>
        )}

        <svg
          aria-hidden="true"
          viewBox={`-4 -4 ${hW + 8} ${hH + 8}`}
          className="mt-2 h-auto w-[clamp(1.7rem,4.5vmin,2.2rem)] overflow-visible"
        >
          <path d={hInk} fill="#4C341A" fillRule="evenodd" />
        </svg>
      </motion.div>

      {/* Bottom-right sweeping golden loop flourish */}
      <svg
        aria-hidden="true"
        viewBox="0 0 360 90"
        fill="none"
        className="pointer-events-none mt-2 h-auto w-[clamp(14rem,65vw,24rem)] self-end text-[#CE9A35]"
      >
        <path
          d="M12 72 C76 48, 168 48, 226 30 C252 22, 232 10, 224 22 C216 34, 248 28, 304 14 C328 8, 344 6, 356 10"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    </section>
  );
}
