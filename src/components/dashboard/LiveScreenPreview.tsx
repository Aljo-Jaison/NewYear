"use client";

import { RotateCcw, ZoomIn } from "lucide-react";
import type { ImageAdjust, Recipient } from "@/data/recipients";
import { CornerWatercolorClouds, DreamyHeader } from "../DreamyBackdrop";
import { EnvelopeOpener } from "../EnvelopeOpener";
import { ChapterMainMessage } from "../ChapterMainMessage";
import { ChapterScrapbook } from "../ChapterScrapbook";
import { ChapterLittleThings } from "../ChapterLittleThings";
import { ChapterHeroMemory } from "../ChapterHeroMemory";
import { ChapterLetter } from "../ChapterLetter";
import { ChapterClosing } from "../ChapterClosing";

export type PreviewScreenId = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export type PhotoSlotTarget =
  | { kind: "polaroid"; index: number }
  | { kind: "film"; index: number }
  | { kind: "hero" };

interface LiveScreenPreviewProps {
  recipient: Recipient;
  activeScreen: PreviewScreenId;
  onSelectScreen: (screen: PreviewScreenId) => void;
  onOpenFullPreview: () => void;
  selectedSlot: PhotoSlotTarget;
  onSelectSlot: (slot: PhotoSlotTarget) => void;
  onAdjustPolaroid: (index: number, adjust: ImageAdjust) => void;
  onAdjustFilm: (index: number, adjust: ImageAdjust) => void;
  onAdjustHero: (adjust: ImageAdjust) => void;
}

const SCREEN_LABELS: Record<PreviewScreenId, string> = {
  1: "01 · Opening",
  2: "02 · Statement",
  3: "03 · Polaroids",
  4: "04 · Little Things",
  5: "05 · Favourite",
  6: "06 · Letter",
  7: "07 · Finale",
};

export function LiveScreenPreview({
  recipient,
  activeScreen,
  onSelectScreen,
  onOpenFullPreview,
  selectedSlot,
  onSelectSlot,
  onAdjustPolaroid,
  onAdjustFilm,
  onAdjustHero,
}: LiveScreenPreviewProps) {
  // Determine active adjust values for the currently visible screen's selected slot
  const getActiveAdjust = (): {
    label: string;
    adjust: ImageAdjust;
    onChange: (next: ImageAdjust) => void;
  } | null => {
    if (activeScreen === 3) {
      const idx = selectedSlot.kind === "polaroid" ? selectedSlot.index : 0;
      const item = recipient.chapter3.polaroids[idx];
      if (!item) return null;
      return {
        label: `Polaroid ${idx + 1}`,
        adjust: item.adjust ?? { x: 50, y: 50, zoom: 1 },
        onChange: (next) => onAdjustPolaroid(idx, next),
      };
    }
    if (activeScreen === 4) {
      const idx = selectedSlot.kind === "film" ? selectedSlot.index : 0;
      return {
        label: `Film Frame ${idx + 1}`,
        adjust: recipient.chapter4.filmStripAdjust?.[idx] ?? {
          x: 50,
          y: 50,
          zoom: 1,
        },
        onChange: (next) => onAdjustFilm(idx, next),
      };
    }
    if (activeScreen === 5) {
      return {
        label: "Favourite Photo",
        adjust: recipient.chapter5.photoAdjust ?? { x: 50, y: 50, zoom: 1 },
        onChange: onAdjustHero,
      };
    }
    return null;
  };

  const activeAdjustInfo = getActiveAdjust();
  const zoomPercent = Math.round((activeAdjustInfo?.adjust.zoom ?? 1) * 100);

  return (
    <div className="rounded-2xl border border-[#E5C989]/80 bg-[#FFF9E8]/95 p-4 shadow-[0_12px_30px_rgba(76,52,26,0.08)]">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-editorial text-lg font-semibold text-[#4C341A]">
            Live Preview
          </p>
          <p className="text-[11px] text-[#7A6345]">
            {SCREEN_LABELS[activeScreen]}
            {activeAdjustInfo ? " — drag any photo to reframe" : ""}
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenFullPreview}
          className="cursor-pointer rounded-full border border-[#CE9A35]/45 bg-[#FFFDF7] px-3 py-1 text-[11px] font-medium text-[#4C341A] transition hover:bg-[#FFEDAC]/70"
        >
          Full Screen ↗
        </button>
      </div>

      {/* Quick 01..07 Screen Switcher */}
      <div className="mb-3 flex flex-wrap gap-1">
        {([1, 2, 3, 4, 5, 6, 7] as PreviewScreenId[]).map((num) => (
          <button
            key={num}
            type="button"
            onClick={() => onSelectScreen(num)}
            className={`cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
              activeScreen === num
                ? "bg-[#4C341A] text-[#FFF8E6]"
                : "border border-[#D6A13C]/30 bg-[#FFFDF7] text-[#6A4C2A] hover:bg-[#FFEDAC]/55"
            }`}
          >
            {String(num).padStart(2, "0")}
          </button>
        ))}
      </div>

      {/* Scaled Mobile Phone Preview Frame (actual rendered keepsake components) */}
      <div className="mx-auto w-[280px] rounded-[2rem] border-[6px] border-[#3F2A15] bg-[#2D1D0D] p-1 shadow-[0_18px_36px_rgba(76,52,26,0.22)] sm:w-[300px]">
        <div className="relative h-[520px] w-full overflow-x-hidden overflow-y-auto rounded-[1.55rem] bg-[#FDEAB8] sm:h-[560px]">
          <div
            style={{
              width: 390,
              transform: "scale(0.68)",
              transformOrigin: "top left",
            }}
            className="watercolor-sky relative min-h-[844px] origin-top-left"
          >
            <div className="paper-grain pointer-events-none absolute inset-0 z-0" />
            <CornerWatercolorClouds />
            <DreamyHeader
              isOpened={activeScreen !== 1}
              isMuted={true}
              onToggleMute={() => {}}
            />

            <div className="relative z-10">
              {activeScreen === 1 && (
                <EnvelopeOpener
                  recipientName={recipient.name}
                  greeting={recipient.chapter1.greeting}
                  subtitle={recipient.chapter1.subtitle}
                  buttonText={recipient.chapter1.buttonText}
                  onOpen={() => onSelectScreen(2)}
                />
              )}

              {activeScreen === 2 && (
                <ChapterMainMessage
                  lineBefore={recipient.chapter2.lineBefore}
                  highlightWord={recipient.chapter2.highlightWord}
                  lineAfter={recipient.chapter2.lineAfter}
                />
              )}

              {activeScreen === 3 && (
                <ChapterScrapbook
                  heading={recipient.chapter3.heading}
                  subheading={recipient.chapter3.subheading}
                  polaroids={recipient.chapter3.polaroids}
                  editablePhotoIndex={
                    selectedSlot.kind === "polaroid" ? selectedSlot.index : 0
                  }
                  onSelectPhoto={(idx) =>
                    onSelectSlot({ kind: "polaroid", index: idx })
                  }
                  onAdjustPhoto={onAdjustPolaroid}
                />
              )}

              {activeScreen === 4 && (
                <ChapterLittleThings
                  heading={recipient.chapter4.heading}
                  filmStrip={recipient.chapter4.filmStrip}
                  filmStripAdjust={recipient.chapter4.filmStripAdjust}
                  notes={recipient.chapter4.notes}
                  editableFilmIndex={
                    selectedSlot.kind === "film" ? selectedSlot.index : 0
                  }
                  onSelectFilm={(idx) =>
                    onSelectSlot({ kind: "film", index: idx })
                  }
                  onAdjustFilm={onAdjustFilm}
                />
              )}

              {activeScreen === 5 && (
                <ChapterHeroMemory
                  heading={recipient.chapter5.heading}
                  title={recipient.chapter5.title}
                  photoSrc={recipient.chapter5.photoSrc}
                  photoAdjust={recipient.chapter5.photoAdjust}
                  photoCaption={recipient.chapter5.photoCaption}
                  message={recipient.chapter5.message}
                  isHeroSelected={true}
                  onSelectHero={() => onSelectSlot({ kind: "hero" })}
                  onAdjustHero={onAdjustHero}
                />
              )}

              {activeScreen === 6 && (
                <ChapterLetter
                  heading={recipient.chapter6.heading}
                  paragraphs={recipient.chapter6.paragraphs}
                  signature={recipient.chapter6.signature}
                />
              )}

              {activeScreen === 7 && (
                <ChapterClosing
                  recipientName={recipient.name}
                  senderName={recipient.senderName}
                  heading={recipient.chapter7.heading}
                  year={recipient.chapter7.year}
                  highlightLine={`${recipient.chapter2.lineBefore} ${recipient.chapter2.highlightWord} ${recipient.chapter2.lineAfter}`}
                  heroPhotoSrc={recipient.chapter5.photoSrc}
                  onReplay={() => onSelectScreen(1)}
                />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Inline Drag & Zoom Adjustment Bar for Screens 03, 04, and 05 */}
      {activeAdjustInfo && (
        <div className="mt-3 space-y-2.5 rounded-xl border border-[#D6A13C]/40 bg-[#FFFDF7] px-3.5 py-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-semibold text-[#4C341A]">
              Adjusting: {activeAdjustInfo.label}
            </span>
            <button
              type="button"
              onClick={() =>
                activeAdjustInfo.onChange({ x: 50, y: 50, zoom: 1 })
              }
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#D6A13C]/35 bg-[#FFF9E8] px-2 py-0.5 text-[10px] font-medium text-[#6A4C2A] transition hover:bg-[#FFEDAC]"
            >
              <RotateCcw className="h-2.5 w-2.5" />
              Reset
            </button>
          </div>

          {activeScreen === 3 && (
            <div className="flex flex-wrap gap-1">
              {[0, 1, 2, 3].map((idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => onSelectSlot({ kind: "polaroid", index: idx })}
                  className={`cursor-pointer rounded-full px-2.5 py-0.5 text-[10px] font-medium transition ${
                    (selectedSlot.kind === "polaroid"
                      ? selectedSlot.index
                      : 0) === idx
                      ? "bg-[#CE9A35] text-white"
                      : "bg-[#FBEFC9] text-[#59452B] hover:bg-[#F5E0A6]"
                  }`}
                >
                  Slot {idx + 1}
                </button>
              ))}
            </div>
          )}

          {activeScreen === 4 && (
            <div className="flex flex-wrap gap-1">
              {[0, 1, 2].map((idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => onSelectSlot({ kind: "film", index: idx })}
                  className={`cursor-pointer rounded-full px-2.5 py-0.5 text-[10px] font-medium transition ${
                    (selectedSlot.kind === "film"
                      ? selectedSlot.index
                      : 0) === idx
                      ? "bg-[#CE9A35] text-white"
                      : "bg-[#FBEFC9] text-[#59452B] hover:bg-[#F5E0A6]"
                  }`}
                >
                  Frame {idx + 1}
                </button>
              ))}
            </div>
          )}

          <label className="flex items-center gap-2.5">
            <ZoomIn className="h-3.5 w-3.5 shrink-0 text-[#8A683B]" />
            <input
              type="range"
              min={100}
              max={180}
              step={2}
              value={zoomPercent}
              onChange={(e) =>
                activeAdjustInfo.onChange({
                  ...activeAdjustInfo.adjust,
                  zoom: Number(e.target.value) / 100,
                })
              }
              className="h-1.5 flex-1 cursor-pointer accent-[#CE9A35]"
            />
            <span className="w-9 text-right text-[11px] font-medium text-[#59452B]">
              {zoomPercent}%
            </span>
          </label>
        </div>
      )}
    </div>
  );
}
