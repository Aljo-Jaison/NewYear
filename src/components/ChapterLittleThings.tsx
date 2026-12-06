"use client";

import { motion } from "motion/react";
import type { ImageAdjust, NoteIconType, StickyNote } from "@/data/recipients";
import { TRACED_VECTORS } from "./tracedVectors";
import { AdjustableImage } from "./AdjustableImage";

interface ChapterLittleThingsProps {
  heading: string;
  filmStrip: string[];
  filmStripAdjust?: ImageAdjust[];
  notes: StickyNote[];
  editableFilmIndex?: number | null;
  onSelectFilm?: (idx: number) => void;
  onAdjustFilm?: (idx: number, adjust: ImageAdjust) => void;
}

export const NOTE_MAX_CHARS = 65;

export const NOTE_ICON_OPTIONS: Array<{ id: NoteIconType; label: string }> = [
  { id: "coffee", label: "Café / Drinks" },
  { id: "film", label: "Movies" },
  { id: "heart", label: "Heart" },
  { id: "moon", label: "Late Nights" },
  { id: "music", label: "Music / Playlists" },
  { id: "camera", label: "Photos" },
  { id: "food", label: "Food / Snacks" },
  { id: "car", label: "Long Drives" },
  { id: "sparkles", label: "Sparkles" },
  { id: "sun", label: "Sunsets / Days" },
  { id: "book", label: "Books / Study" },
  { id: "phone", label: "Calls / Texts" },
  { id: "plane", label: "Trips" },
  { id: "gift", label: "Surprises" },
];

export function NoteIcon({
  icon,
  className = "h-auto w-8 shrink-0 overflow-visible sm:w-9",
}: {
  icon: NoteIconType;
  className?: string;
}) {
  if (icon === "coffee") {
    const { w, h, ink } = TRACED_VECTORS.iconCoffee;
    return (
      <svg viewBox={`-4 -4 ${w + 8} ${h + 8}`} className={className}>
        <path d={ink} fill="#4C341A" fillRule="evenodd" />
      </svg>
    );
  }
  if (icon === "film") {
    const { w, h, ink } = TRACED_VECTORS.iconClapper;
    return (
      <svg viewBox={`-4 -4 ${w + 8} ${h + 8}`} className={className}>
        <path d={ink} fill="#4C341A" fillRule="evenodd" />
      </svg>
    );
  }
  if (icon === "moon") {
    const { w, h, ink } = TRACED_VECTORS.iconMoon;
    return (
      <svg viewBox={`-4 -4 ${w + 8} ${h + 8}`} className={className}>
        <path d={ink} fill="#4C341A" fillRule="evenodd" />
      </svg>
    );
  }
  if (icon === "heart") {
    const { w, h, ink } = TRACED_VECTORS.iconHeart;
    return (
      <svg viewBox={`-4 -4 ${w + 8} ${h + 8}`} className={className}>
        <path d={ink} fill="#4C341A" fillRule="evenodd" />
      </svg>
    );
  }

  // Hand-drawn ink SVG doodles matching the exact sketchy #4C341A pen style
  const paths: Record<Exclude<NoteIconType, "coffee" | "film" | "moon" | "heart">, React.ReactNode> = {
    music: (
      <>
        <path d="M12 27 V9 L28 6 V24" />
        <path d="M12 14 L28 11" />
        <circle cx="8.5" cy="27" r="3.5" />
        <circle cx="24.5" cy="24" r="3.5" />
      </>
    ),
    camera: (
      <>
        <path d="M5 12 H10 L12 8 H20 L22 12 H27 C28.5 12 29.5 13 29.5 14.5 V25.5 C29.5 27 28.5 28 27 28 H5 C3.5 28 2.5 27 2.5 25.5 V14.5 C2.5 13 3.5 12 5 12 Z" />
        <circle cx="16" cy="20" r="4.5" />
        <circle cx="24.5" cy="15.5" r="1" fill="#4C341A" />
      </>
    ),
    food: (
      <>
        <path d="M5 16 H27 C26.5 23.5 22 28 16 28 C10 28 5.5 23.5 5 16 Z" />
        <path d="M10 16 L13 6 M15 16 L18 5" />
        <path d="M9 11 Q12 8 15 11 M17 11 Q20 8 23 11" />
      </>
    ),
    car: (
      <>
        <path d="M4 21 L7 13 H22 L26 18 L29 19 V24 H25 M12 24 H20 M7 24 H4 V21 Z" />
        <circle cx="9.5" cy="24.5" r="2.8" />
        <circle cx="22.5" cy="24.5" r="2.8" />
        <path d="M14 13 V18" />
      </>
    ),
    sparkles: (
      <>
        <path d="M15 4 L17 12 L25 14 L17 16 L15 24 L13 16 L5 14 L13 12 Z" />
        <path d="M26 20 V26 M23 23 H29" />
        <path d="M7 22 V26 M5 24 H9" />
      </>
    ),
    sun: (
      <>
        <circle cx="16" cy="17" r="6" />
        <path d="M16 5 V8 M16 26 V29 M4 17 H7 M25 17 H28 M7.5 8.5 L9.8 10.8 M22.2 23.2 L24.5 25.5 M24.5 8.5 L22.2 10.8 M9.8 23.2 L7.5 25.5" />
      </>
    ),
    book: (
      <>
        <path d="M16 9 C12 7 7 7 4 9 V25 C7 23 12 23 16 25 C20 23 25 23 28 25 V9 C25 7 20 7 16 9 Z" />
        <path d="M16 9 V25 M8 13 H12 M8 17 H12 M20 13 H24 M20 17 H24" />
      </>
    ),
    phone: (
      <>
        <path d="M7 6 C6 6 5 7 5 8.5 C5 19.5 12.5 27 23.5 27 C25 27 26 26 26 25 V21.5 C26 20.5 25 19.8 24 19.5 L20.5 18.8 C19.6 18.6 18.8 19 18.3 19.7 L17 21.3 C14 19.8 12.2 18 10.7 15 L12.3 13.7 C13 13.2 13.4 12.4 13.2 11.5 L12.5 8 C12.2 7 11.5 6 10.5 6 Z" />
      </>
    ),
    plane: (
      <>
        <path d="M28 5 L4 15 L14 18 L17 28 L28 5 Z" />
        <path d="M14 18 L28 5" />
      </>
    ),
    gift: (
      <>
        <rect x="5" y="13" width="22" height="14" rx="1.5" />
        <path d="M4 13 H28 V10 H4 Z" />
        <path d="M16 10 V27" />
        <path d="M16 10 C13 6 9 6 9.5 9 C10 10.5 14 10 16 10 C18 10 22 10.5 22.5 9 C23 6 19 6 16 10 Z" />
      </>
    ),
  };

  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="#4C341A"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {paths[icon]}
    </svg>
  );
}

const FRAME_WINDOWS = [
  { top: "7.3%", height: "27.0%" },
  { top: "35.6%", height: "28.4%" },
  { top: "65.3%", height: "28.1%" },
] as const;

export function ChapterLittleThings({
  heading,
  filmStrip,
  filmStripAdjust,
  notes,
  editableFilmIndex,
  onSelectFilm,
  onAdjustFilm,
}: ChapterLittleThingsProps) {
  const frames = filmStrip.slice(0, 3);
  const noteItems = notes.slice(0, 4);
  const isEditing = Boolean(onAdjustFilm);
  const { w: ltW, h: ltH, ink: ltInk } = TRACED_VECTORS.itsTheLittleThings;
  const isDefaultHeading =
    heading.trim().toLowerCase() === "it's the little things. ♡" ||
    heading.trim().toLowerCase() === "it’s the little things. ♡";

  const noteRotations = [
    "-rotate-[2deg]",
    "rotate-[1.5deg]",
    "-rotate-[1deg]",
    "-rotate-[1deg]",
  ];

  return (
    <section className="relative mx-auto flex min-h-dvh w-full max-w-[min(95vw,760px)] flex-col justify-center overflow-visible px-4 pt-[clamp(4.5rem,10dvh,6rem)] pb-16 sm:px-8 lg:max-w-[840px]">
      {/* Top-right delicate golden loop flourish */}
      <svg
        aria-hidden="true"
        viewBox="0 0 220 70"
        fill="none"
        className="pointer-events-none absolute right-2 top-16 h-auto w-40 text-[#CE9A35] sm:right-6 sm:w-52"
      >
        <path
          d="M8 56 C42 22, 92 14, 114 30 C126 38, 112 52, 102 42 C92 32, 112 16, 152 24 C180 30, 198 24, 214 12"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>

      {/* Torn-Paper Heading Banner ("It's the little things. ♡") overlapping top of film strip */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="relative z-30 -mb-6 w-[80%] sm:-mb-8 sm:w-[68%]"
      >
        <img
          src="/images/theme/banner-little-things.png"
          alt=""
          aria-hidden="true"
          className="h-auto w-full select-none drop-shadow-[0_14px_24px_rgba(76,52,26,0.24)]"
          draggable={false}
        />
        {isDefaultHeading ? (
          <svg
            aria-label={heading}
            viewBox={`-8 -8 ${ltW + 16} ${ltH + 16}`}
            className="pointer-events-none absolute inset-0 m-auto h-auto w-[74%] -translate-y-[3%] overflow-visible"
          >
            <path d={ltInk} fill="#4C341A" fillRule="evenodd" />
          </svg>
        ) : (
          <h2 className="pointer-events-none absolute inset-0 flex -rotate-2 items-center justify-center px-8 text-center font-script text-[clamp(1.85rem,5.4vmin,2.9rem)] leading-tight text-[#4C341A]">
            {heading}
          </h2>
        )}
      </motion.div>

      {/* Main 2-Column Layout: Exact Bronze Film Strip (5 cols) + Wide Evenly Spaced Notes (7 cols) */}
      <div className="relative grid grid-cols-12 items-stretch gap-x-3 sm:gap-x-7">
        {/* LEFT: Exact Vintage 35mm Film Strip with 3 Dynamic Photo Windows */}
        <motion.div
          initial={{ opacity: 0, y: 18, rotate: -3.5 }}
          whileInView={{ opacity: 1, y: 0, rotate: -3.5 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.75 }}
          className="relative z-10 col-span-5 -ml-1 flex items-center sm:-ml-3"
        >
          <div className="relative aspect-[600/1468] w-full">
            {/* 3 Dynamic Photo Slots behind the exact bronze film frame */}
            {FRAME_WINDOWS.map((win, idx) => {
              const src = frames[idx];
              return (
                <div
                  key={idx}
                  style={{ top: win.top, height: win.height }}
                  className="absolute left-[13.5%] w-[74.5%] overflow-hidden rounded-[8px] bg-[#3B2A1B]"
                >
                  {src && (
                    <AdjustableImage
                      src={src}
                      alt={`Film frame ${idx + 1}`}
                      adjust={filmStripAdjust?.[idx]}
                      editable={isEditing}
                      isSelected={isEditing && editableFilmIndex === idx}
                      onSelect={() => onSelectFilm?.(idx)}
                      onChangeAdjust={(next) => onAdjustFilm?.(idx, next)}
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>
              );
            })}

            {/* Exact Distressed Bronze Film Strip Frame Overlay */}
            <img
              src="/images/theme/film-strip-frame.png"
              alt="Vintage 35mm film strip"
              className="pointer-events-none relative z-10 h-full w-full select-none drop-shadow-[0_18px_30px_rgba(76,52,26,0.34)]"
              draggable={false}
            />
          </div>
        </motion.div>

        {/* RIGHT: 4 Dynamically Sized, Evenly Spaced Torn-Paper Notes (no tape) */}
        <div className="relative z-20 col-span-7 flex flex-col justify-between gap-4 pt-6 pb-2 sm:gap-5 sm:pt-10 sm:pb-4">
          <div className="flex flex-1 flex-col items-start justify-evenly gap-4 sm:gap-5">
            {noteItems.map((note, idx) => {
              const rotClass = noteRotations[idx % noteRotations.length];
              const isFourthNote = idx === 3;
              const safeText = note.text.slice(0, NOTE_MAX_CHARS);

              return (
                <motion.div
                  key={note.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.08 }}
                  className={`relative inline-block w-fit max-w-full ${rotClass}`}
                >
                  {/* Yellow Wildflowers tucked on top-right of Note 4 */}
                  {isFourthNote && (
                    <img
                      src="/images/theme/flowers-yellow.png"
                      alt=""
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-4 -top-14 z-40 h-auto w-20 rotate-6 select-none sm:-right-6 sm:-top-16 sm:w-28"
                      draggable={false}
                    />
                  )}

                  {/* Torn-paper card sizing dynamically to its text content */}
                  <div className="relative inline-flex min-h-[76px] w-fit max-w-full items-center px-6 py-4 sm:min-h-[90px] sm:px-8 sm:py-5">
                    <img
                      src="/images/theme/note-card-clean.png"
                      alt=""
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 h-full w-full select-none object-fill drop-shadow-[0_10px_18px_rgba(76,52,26,0.2)]"
                      draggable={false}
                    />
                    <div className="relative z-10 flex items-center gap-3 sm:gap-4">
                      <NoteIcon icon={note.icon} />
                      <p className="min-w-0 break-words font-hand text-[clamp(1rem,2.7vmin,1.35rem)] leading-[1.3] text-[#4C341A]">
                        {safeText}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Bottom-right delicate golden loop flourish */}
          <svg
            aria-hidden="true"
            viewBox="0 0 220 70"
            fill="none"
            className="pointer-events-none self-end h-auto w-36 text-[#CE9A35] sm:w-48"
          >
            <path
              d="M10 58 C52 24, 108 16, 132 32 C144 40, 128 54, 118 44 C108 34, 128 18, 174 26 C196 30, 210 22, 218 12"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
