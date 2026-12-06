"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import type { ImageAdjust, PolaroidMemory } from "@/data/recipients";
import { TRACED_VECTORS } from "./tracedVectors";
import { VectorHeart } from "./HandwrittenVectors";
import { AdjustableImage } from "./AdjustableImage";

interface ChapterScrapbookProps {
  heading?: string;
  subheading?: string;
  polaroids: PolaroidMemory[];
  editablePhotoIndex?: number | null;
  onSelectPhoto?: (idx: number) => void;
  onAdjustPhoto?: (idx: number, adjust: ImageAdjust) => void;
}

export function ChapterScrapbook({
  polaroids,
  editablePhotoIndex,
  onSelectPhoto,
  onAdjustPhoto,
}: ChapterScrapbookProps) {
  const [selected, setSelected] = useState<PolaroidMemory | null>(null);
  const items = polaroids.slice(0, 4);
  const { w: lmW, h: lmH, ink: lmInk } = TRACED_VECTORS.littleMoments;
  const isEditing = Boolean(onAdjustPhoto);

  const renderPolaroid = (
    item: PolaroidMemory,
    index: number,
    extraClass: string,
    tapeClass: string,
    showInnerWhiteHeart = false
  ) => {
    const cardClass = `group relative overflow-visible border border-[#DFC99B]/85 bg-gradient-to-b from-[#FCF6E8] to-[#F7EBD2] p-2.5 pb-5 text-left shadow-[0_18px_38px_-10px_rgba(76,52,26,0.34),0_4px_10px_-2px_rgba(76,52,26,0.14)] focus:outline-none sm:p-3.5 sm:pb-7 ${extraClass}`;

    const content = (
      <>
        {/* Subtle parchment fiber overlay */}
        <div className="paper-grain pointer-events-none absolute inset-0 opacity-60" />

        {/* Realistic translucent crinkled masking tape */}
        <img
          src="/images/theme/masking-tape-hd.png?v=2"
          alt=""
          aria-hidden="true"
          className={`pointer-events-none absolute z-20 h-auto w-[42%] select-none drop-shadow-[0_2px_4px_rgba(76,52,26,0.18)] ${tapeClass}`}
          draggable={false}
        />

        {/* Photo window with subtle inset frame shadow */}
        <div className="relative aspect-square w-full overflow-hidden bg-[#EFE0BE] ring-1 ring-[#D7BC8A]/70 shadow-[inset_0_2px_6px_rgba(76,52,26,0.18)]">
          <AdjustableImage
            src={item.src}
            alt={item.caption || `Memory ${index + 1}`}
            adjust={item.adjust}
            editable={isEditing}
            isSelected={isEditing && editablePhotoIndex === index}
            onSelect={() => onSelectPhoto?.(index)}
            onChangeAdjust={(next) => onAdjustPhoto?.(index, next)}
            className={`h-full w-full object-cover ${
              isEditing ? "" : "transition duration-500 group-hover:scale-105"
            }`}
          />
          {showInnerWhiteHeart && (
            <VectorHeart className="pointer-events-none absolute left-2.5 top-2.5 h-5 w-5 -rotate-12 text-white/85 drop-shadow sm:h-6 sm:w-6" />
          )}
        </div>

        {/* Optional handwritten caption / tag */}
        <div className="relative z-10 mt-2.5 min-h-[1.75rem] text-center sm:mt-3">
          {item.caption?.trim() && (
            <p className="font-hand text-[clamp(1.05rem,2.9vmin,1.45rem)] leading-tight text-[#4C341A]">
              {item.caption}
            </p>
          )}
        </div>
      </>
    );

    if (isEditing) {
      return (
        <div key={item.id} className={cardClass}>
          {content}
        </div>
      );
    }

    return (
      <motion.button
        key={item.id}
        type="button"
        onClick={() => setSelected(item)}
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        whileHover={{ scale: 1.03, zIndex: 25 }}
        whileTap={{ scale: 0.98 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55, delay: index * 0.08 }}
        className={`cursor-pointer ${cardClass}`}
      >
        {content}
      </motion.button>
    );
  };

  return (
    <section className="relative mx-auto flex min-h-dvh w-full max-w-[min(94vw,680px)] flex-col justify-center overflow-visible px-4 pt-[clamp(4.75rem,11dvh,6.5rem)] pb-16 sm:px-8 lg:max-w-[740px]">
      {/* Staggered Asymmetric Collage matching Screen 03 */}
      <div className="relative grid grid-cols-12 items-start gap-x-3 sm:gap-x-6">
        {/* LEFT COLUMN: Polaroid #1 + Golden Heart + Yellow Flowers + Polaroid #3 */}
        <div className="relative col-span-6 flex flex-col overflow-visible">
          {/* Polaroid 1 (Top-Left, tilted -5deg) */}
          {items[0] &&
            renderPolaroid(
              items[0],
              0,
              "-rotate-[5deg] z-10 w-[103%] -ml-1",
              "-top-[7%] left-1/2 -translate-x-1/2 -rotate-2",
              true
            )}

          {/* Floating Golden Heart Doodle */}
          <div className="relative z-30 my-2 flex h-10 items-center justify-end pr-2 sm:my-3 sm:h-12 sm:pr-4">
            <VectorHeart className="h-8 w-8 -rotate-6 text-[#CE9A35] sm:h-10 sm:w-10" />
          </div>

          {/* Polaroid 3 (Bottom-Left, tilted -4deg) + Top-Left Yellow Flowers always above on z-40 */}
          <div className="relative overflow-visible">
            <img
              src="/images/theme/flowers-yellow.png"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute -left-8 -top-14 z-40 h-auto w-28 -scale-x-100 rotate-12 select-none sm:-left-12 sm:-top-20 sm:w-36 md:w-40"
              draggable={false}
            />
            {items[2] &&
              renderPolaroid(
                items[2],
                2,
                "-rotate-[4deg] z-10 w-[103%] -ml-1",
                "-top-[7%] left-1/2 -translate-x-1/2 rotate-1"
              )}
          </div>

          {/* Delicate Golden Loop Swirl under Polaroid #3 */}
          <svg
            aria-hidden="true"
            viewBox="0 0 180 70"
            fill="none"
            className="pointer-events-none ml-4 mt-3 h-auto w-36 text-[#CE9A35] sm:ml-8 sm:mt-4 sm:w-48"
          >
            <path
              d="M8 54 C36 22, 82 14, 102 30 C112 38, 98 50, 90 42 C82 34, 100 18, 134 26 C154 30, 166 28, 174 20"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* RIGHT COLUMN: Golden Loop + Torn Banner + Golden Heart + Polaroid #2 + Polaroid #4 + Bottom-Right Flowers */}
        <div className="relative col-span-6 flex flex-col overflow-visible pt-1">
          {/* Delicate Golden Loop above Banner */}
          <svg
            aria-hidden="true"
            viewBox="0 0 220 55"
            fill="none"
            className="pointer-events-none ml-4 h-auto w-40 text-[#CE9A35] sm:ml-6 sm:w-52"
          >
            <path
              d="M6 42 C36 14, 72 10, 88 24 C96 32, 84 42, 76 34 C68 26, 86 12, 134 18 C174 22, 198 16, 214 8"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
          </svg>

          {/* Torn-Paper Banner with Traced "Little moments, big memories. ♡" */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="relative z-30 -ml-10 -mr-5 mt-0 sm:-ml-14 sm:-mr-6"
          >
            <img
              src="/images/theme/banner-paper-v2.png"
              alt=""
              aria-hidden="true"
              className="h-auto w-full scale-[1.06] select-none drop-shadow-[0_18px_28px_rgba(76,52,26,0.34)] drop-shadow-[0_4px_8px_rgba(76,52,26,0.2)]"
              draggable={false}
            />
            <svg
              aria-label="Little moments, big memories."
              viewBox={`-4 -4 ${lmW + 8} ${lmH + 8}`}
              className="pointer-events-none absolute inset-0 m-auto h-auto w-[68%] -rotate-[5deg] translate-y-[4%] overflow-visible"
            >
              <path d={lmInk} fill="#4C341A" fillRule="evenodd" />
            </svg>
          </motion.div>

          {/* Small golden heart right below banner */}
          <div className="relative z-30 flex justify-end pr-2 pt-1 sm:pr-4">
            <VectorHeart className="h-6 w-6 rotate-12 text-[#CE9A35] sm:h-8 sm:w-8" />
          </div>

          {/* Polaroid 2 (Mid-Right, tilted +5deg) */}
          <div className="mt-1">
            {items[1] &&
              renderPolaroid(
                items[1],
                1,
                "rotate-[5deg] z-10 w-[103%] ml-1",
                "-top-[6.5%] left-1/2 -translate-x-1/2 rotate-[12deg]"
              )}
          </div>

          {/* Polaroid 4 (Bottom-Right, tilted +4deg) + Bottom-right flowers always above on z-40 */}
          <div className="relative mt-6 overflow-visible sm:mt-8">
            {items[3] &&
              renderPolaroid(
                items[3],
                3,
                "rotate-[4deg] z-20 w-[103%] -ml-1",
                "-top-[7%] right-4 rotate-3 sm:right-6"
              )}

            <img
              src="/images/theme/flowers-yellow.png"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-10 -right-5 z-40 h-auto w-28 select-none sm:-bottom-14 sm:-right-8 sm:w-36 md:w-40"
              draggable={false}
            />
          </div>
        </div>
      </div>

      {/* Clean Enlarged Photo Lightbox (no notes UI) */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#3B2E20]/55 p-5 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 12 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-sm border border-[#DFC99B] bg-gradient-to-b from-[#FCF6E8] to-[#F7EBD2] p-4 pb-7 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close photo"
                className="absolute -right-3 -top-3 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#FDEAB8] text-[#4C341A] shadow-md ring-1 ring-[#D6AF54]/50 transition hover:scale-105"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="aspect-square w-full overflow-hidden bg-[#EFE0BE] ring-1 ring-[#D7BC8A]/70 shadow-[inset_0_2px_6px_rgba(76,52,26,0.18)]">
                <img
                  src={selected.src}
                  alt={selected.caption || "Memory"}
                  className="h-full w-full object-cover"
                />
              </div>

              {selected.caption?.trim() && (
                <p className="mt-4 text-center font-script text-2xl text-[#4C341A]">
                  {selected.caption}
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
