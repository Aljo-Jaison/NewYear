"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Download, RotateCcw } from "lucide-react";
import { toPng } from "html-to-image";
import { CelebrationCanvas } from "./CelebrationCanvas";
import { NewYearDecorations } from "./NewYearDecorations";
import { TRACED_VECTORS } from "./tracedVectors";

interface ChapterClosingProps {
  recipientName: string;
  senderName: string;
  heading: string;
  year: string;
  subtext?: string;
  replyButtonText?: string;
  whatsappNumber?: string;
  whatsappPrefill?: string;
  highlightLine: string;
  heroPhotoSrc: string;
  onReplay: () => void;
}

export function ChapterClosing({
  recipientName,
  senderName,
  heading,
  year,
  highlightLine,
  heroPhotoSrc,
  onReplay,
}: ChapterClosingProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [saving, setSaving] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [hasLanded, setHasLanded] = useState(false);
  const [burstTrigger, setBurstTrigger] = useState(0);
  const hasTriggeredEntryRef = useRef(false);
  const hasSnappedRef = useRef(false);
  const lastScrollYRef = useRef(0);
  const scrollingDownRef = useRef(true);

  useEffect(() => {
    lastScrollYRef.current = window.scrollY;
    const onScroll = () => {
      const curr = window.scrollY;
      scrollingDownRef.current = curr >= lastScrollYRef.current;
      lastScrollYRef.current = curr;

      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      // Reset snap & drop state only once Screen 07 is completely below the viewport
      if (rect.top > window.innerHeight + 60) {
        hasSnappedRef.current = false;
        hasTriggeredEntryRef.current = false;
        setHasLanded(false);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const ratio = entry.intersectionRatio;
        setIsVisible(entry.isIntersecting);

        // Smoothly land onto Screen 07 when scrolling down into it
        if (
          !reducedMotion &&
          scrollingDownRef.current &&
          !hasSnappedRef.current &&
          ratio >= 0.22 &&
          ratio < 0.72 &&
          entry.boundingClientRect.top > 24
        ) {
          hasSnappedRef.current = true;
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }

        // Trigger ornament fall-down, swing/spin & fireworks once Screen 07 is completely on screen
        if (ratio >= 0.68 || (reducedMotion && entry.isIntersecting)) {
          hasSnappedRef.current = true;
          setHasLanded(true);
          if (!hasTriggeredEntryRef.current) {
            hasTriggeredEntryRef.current = true;
            setBurstTrigger((n) => n + 1);
          }
        }
      },
      { threshold: [0.22, 0.45, 0.68, 0.85] }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleSaveKeepsake = async () => {
    if (!cardRef.current || saving) return;
    setSaving(true);
    try {
      const dataUrl = await toPng(cardRef.current, {
        cacheBust: true,
        pixelRatio: 2,
      });
      const link = document.createElement("a");
      link.download = `because-of-you-${recipientName.toLowerCase().replace(/\s+/g, "-")}.png`;
      link.href = dataUrl;
      link.click();
    } catch {
      // Fallback silently if browser blocks canvas export
    } finally {
      setSaving(false);
    }
  };

  const cleanHeading = heading.trim() || "Here's to more memories. ♡";
  const nyVec = TRACED_VECTORS.wishingHappyNewYear;

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden px-10 pt-24 pb-20 text-center sm:px-14"
    >
      {/* Rotating hanging ornaments + shrinking/growing golden watercolor stars */}
      <NewYearDecorations active={hasLanded} />

      {/* Celebratory firecrackers & warm gold confetti */}
      <CelebrationCanvas active={isVisible} burstTrigger={burstTrigger} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.85 }}
        className="relative z-10 flex w-full max-w-[min(86vw,520px)] flex-col items-center"
      >
        {/* Traced "Wishing Happy New Year" typography */}
        <svg
          role="heading"
          aria-level={2}
          aria-label="Wishing Happy New Year"
          viewBox={`-10 -10 ${nyVec.w + 20} ${nyVec.h + 20}`}
          className="mx-auto h-auto w-[clamp(15rem,68vw,25rem)] overflow-visible drop-shadow-[0_4px_10px_rgba(76,52,26,0.08)]"
          fill="none"
        >
          <path d={nyVec.ink} fill="#4C341A" fillRule="evenodd" />
          <path
            d={nyVec.gold}
            fill="#C88D2B"
            stroke="#FDEAB8"
            strokeWidth="6"
            strokeLinejoin="round"
            style={{ paintOrder: "stroke fill" }}
            fillRule="evenodd"
          />
        </svg>

        {/* Hero 2027 in matching heavy geometric display typography + gold flourish */}
        <button
          type="button"
          onClick={() => setBurstTrigger((n) => n + 1)}
          title="Tap for fireworks"
          aria-label={`Celebrate ${year} with fireworks`}
          className="group relative mt-1 flex cursor-pointer flex-col items-center focus:outline-none sm:mt-2"
        >
          <span className="font-display text-[clamp(3.3rem,13vw,4.9rem)] font-black leading-[0.95] tracking-[-0.02em] text-[#4C341A] drop-shadow-[0_4px_10px_rgba(76,52,26,0.16)] transition-transform duration-300 group-hover:scale-[1.03] group-active:scale-[0.98]">
            {year}
          </span>

          {/* Golden double-loop flourish swoosh beneath year */}
          <svg
            aria-hidden="true"
            viewBox="0 0 280 58"
            className="mt-1 h-auto w-[clamp(8.5rem,36vw,12.5rem)] overflow-visible"
            fill="none"
          >
            <motion.path
              d="M14 42 C72 8 150 4 184 14 C196 17 182 24 162 27 Q212 16 250 24 C244 33 164 42 104 55"
              stroke="#D6A13C"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0.7 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.25, ease: "easeOut" }}
            />
          </svg>
        </button>

        {/* Warm editorial closing line */}
        <p className="mt-4 font-editorial text-[clamp(1.2rem,3.8vw,1.5rem)] italic text-[#59452B]">
          {cleanHeading}
        </p>

        {/* Torn-Paper CTA Strip: Create your own -> /create */}
        <div className="mt-9 flex items-center justify-center gap-2 sm:mt-11 sm:gap-3">
          <svg
            aria-hidden="true"
            viewBox={`-2 -2 ${TRACED_VECTORS.raysLeft.w + 4} ${TRACED_VECTORS.raysLeft.h + 4}`}
            className="pointer-events-none h-auto w-[clamp(1.05rem,3.4vw,1.45rem)] shrink-0 overflow-visible"
          >
            <path d={TRACED_VECTORS.raysLeft.gold} fill="#D6A13C" fillRule="evenodd" />
          </svg>

          <Link
            href="/create"
            aria-label="Create your own keepsake"
            className="group relative inline-flex w-[clamp(14.5rem,60vw,20.5rem)] cursor-pointer items-center justify-center transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
          >
            <img
              src="/images/theme/cta-ribbon-warm.png"
              alt=""
              aria-hidden="true"
              draggable={false}
              className="h-auto w-full select-none drop-shadow-[0_6px_14px_rgba(76,52,26,0.18)]"
            />

            <span className="pointer-events-none absolute inset-0 flex -rotate-[3deg] flex-col items-center justify-center pb-0.5">
              <span className="inline-flex items-center gap-1.5 font-script text-[clamp(1.5rem,5vw,2rem)] font-medium leading-none tracking-[0.01em] text-[#4C341A]">
                <span>Create your own</span>
                <svg
                  aria-hidden="true"
                  viewBox={`-2 -2 ${TRACED_VECTORS.subtitleHeart.w + 4} ${TRACED_VECTORS.subtitleHeart.h + 4}`}
                  className="h-auto w-[0.82em] translate-y-[0.04em] overflow-visible"
                >
                  <path d={TRACED_VECTORS.subtitleHeart.ink} fill="#4C341A" fillRule="evenodd" />
                </svg>
              </span>
              <svg
                aria-hidden="true"
                viewBox="0 0 210 12"
                className="-mt-0.5 h-auto w-[58%]"
                fill="none"
              >
                <path
                  d="M6 4 Q105 1 204 5 M22 9.5 Q108 6.5 190 9"
                  stroke="#4C341A"
                  strokeOpacity="0.72"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </Link>

          <svg
            aria-hidden="true"
            viewBox={`-2 -2 ${TRACED_VECTORS.raysRight.w + 4} ${TRACED_VECTORS.raysRight.h + 4}`}
            className="pointer-events-none h-auto w-[clamp(1.05rem,3.4vw,1.45rem)] shrink-0 overflow-visible"
          >
            <path d={TRACED_VECTORS.raysRight.gold} fill="#D6A13C" fillRule="evenodd" />
          </svg>
        </div>

        {/* Secondary quiet actions: Save keepsake & Replay */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={handleSaveKeepsake}
            disabled={saving}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D6AF54]/45 bg-[#FFF8DC]/80 px-4 py-2 text-xs font-medium text-[#59452B] shadow-sm backdrop-blur-sm transition hover:bg-[#FFEDAC]/75 disabled:opacity-60"
          >
            <Download className="h-3.5 w-3.5" />
            {saving ? "Saving keepsake..." : "Save keepsake card"}
          </button>

          <button
            type="button"
            onClick={onReplay}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium text-[#7A6345] transition hover:text-[#59452B]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Replay journey
          </button>
        </div>
      </motion.div>

      {/* Off-screen Printable Keepsake Card for html-to-image */}
      <div className="pointer-events-none fixed -left-[9999px] top-0">
        <div
          ref={cardRef}
          className="flex h-[640px] w-[480px] flex-col items-center justify-between bg-[#FFF8DC] p-10 text-center text-[#59452B]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 15%, #FFEDAC 0%, transparent 50%), radial-gradient(circle at 80% 85%, #F2D477 0%, transparent 50%)",
          }}
        >
          <p className="font-editorial text-lg italic text-[#7A6345]">
            ✦ Because of You · 2026
          </p>

          <div className="w-full max-w-[300px] bg-[#FFFDF7] p-3 pb-6 shadow-md">
            <img
              src={heroPhotoSrc}
              alt="Keepsake memory"
              className="aspect-[4/3] w-full object-cover"
            />
            <p className="mt-3 font-hand text-2xl text-[#59452B]">
              For {recipientName} ♡
            </p>
          </div>

          <div className="space-y-2">
            <p className="font-editorial text-2xl leading-snug text-[#59452B]">
              “{highlightLine}”
            </p>
            <p className="font-hand text-2xl text-[#7A6345]">
              — With love, {senderName}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
