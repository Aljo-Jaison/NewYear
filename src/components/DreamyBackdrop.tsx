"use client";

import { Volume2, VolumeX } from "lucide-react";
import { TRACED_VECTORS } from "./tracedVectors";

interface DreamyHeaderProps {
  isOpened: boolean;
  isMuted: boolean;
  onToggleMute: () => void;
}

export function DreamyHeader({
  isOpened,
  isMuted,
  onToggleMute,
}: DreamyHeaderProps) {
  const { w, h, ink, gold } = TRACED_VECTORS.becauseOfYou;

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex items-center justify-between px-5 pt-[clamp(0.75rem,3dvh,1.75rem)] pb-2">
      <div className="w-8" />
      <svg
        aria-label="Because of You"
        viewBox={`-6 -6 ${w + 12} ${h + 12}`}
        className="h-auto w-[clamp(12rem,46vw,17.5rem)] overflow-visible"
      >
        <path d={gold} fill="#D6A13C" fillRule="evenodd" />
        <path d={ink} fill="#4C341A" fillRule="evenodd" />
      </svg>
      <div className="pointer-events-auto flex w-8 justify-end">
        {isOpened && (
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={isMuted ? "Unmute music" : "Mute music"}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D6AF54]/35 bg-[#FDEBCC]/85 text-[#4C341A] shadow-sm backdrop-blur-sm transition hover:scale-105 active:scale-95"
          >
            {isMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
          </button>
        )}
      </div>
    </header>
  );
}

export function CornerWatercolorClouds() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-0 h-[100lvh] w-full overflow-hidden [transform:translate3d(0,0,0)]"
    >
      {/* Desktop / Widescreen background loaded directly from Cloudinary */}
      <img
        src="https://res.cloudinary.com/dtr7fawdq/image/upload/v1796487881/Golden_Mist_Watercolor_Parchment_1_rdfsuc.jpg"
        alt=""
        className="hidden h-full w-full object-cover md:block"
      />

      {/* Mobile Portrait background loaded directly from Cloudinary */}
      <img
        src="https://res.cloudinary.com/dtr7fawdq/image/upload/v1796488402/Golden_Watercolor_Cloud_Frame_1_dcnyv6.jpg"
        alt=""
        className="h-full w-full object-cover md:hidden"
      />
    </div>
  );
}

export function FloatingStars({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* Top-left sparkle */}
      <svg
        className="animate-twinkle absolute left-[10%] top-[14%] h-4 w-4 text-[#D6AF54]"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
      </svg>

      {/* Top-right delicate star */}
      <svg
        className="animate-float-slow absolute right-[12%] top-[20%] h-5 w-5 text-[#D6AF54]/80"
        style={{ animationDelay: "1.2s" }}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M12 3V21M3 12H21M6 6L18 18M18 6L6 18" strokeLinecap="round" />
      </svg>

      {/* Mid-left tiny dot */}
      <div
        className="animate-twinkle absolute left-[18%] top-[48%] h-1.5 w-1.5 rounded-full bg-[#D6AF54]"
        style={{ animationDelay: "0.7s" }}
      />

      {/* Mid-right sparkle */}
      <svg
        className="animate-twinkle absolute right-[15%] top-[62%] h-3.5 w-3.5 text-[#D6AF54]"
        style={{ animationDelay: "1.9s" }}
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 2L14 10L22 12L14 14L12 22L10 14L2 12L10 10L12 2Z" />
      </svg>

      {/* Subtle hand-drawn flourish */}
      <svg
        className="absolute right-[8%] top-[10%] h-20 w-24 text-[#D6AF54]/45"
        viewBox="0 0 120 90"
        fill="none"
      >
        <path
          d="M10 65 C40 60, 55 20, 85 28 C105 33, 102 58, 84 55 C70 53, 74 35, 92 36 C104 37, 110 25, 114 14"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export function BabysBreath({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
      viewBox="0 0 100 120"
      fill="none"
    >
      <path
        d="M50 115 C50 85, 48 65, 38 40 M50 85 C58 65, 68 50, 74 32 M48 70 C36 56, 28 48, 22 36"
        stroke="#8F734B"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {[
        [38, 38],
        [32, 26],
        [45, 24],
        [74, 30],
        [82, 42],
        [66, 20],
        [22, 34],
        [16, 46],
        [28, 22],
      ].map(([cx, cy], idx) => (
        <g key={idx}>
          <circle cx={cx} cy={cy} r="4.8" fill="#FFFDF5" stroke="#D6AF54" strokeWidth="0.9" />
          <circle cx={cx} cy={cy} r="1.6" fill="#E4BE62" />
        </g>
      ))}
    </svg>
  );
}
