"use client";

import type { CSSProperties } from "react";
import { motion, useReducedMotion } from "motion/react";

interface HangingOrnamentProps {
  active: boolean;
  src: string;
  sizeClass: string;
  positionClass: string;
  cordHeightClass: string;
  spinDuration: number;
  spinDirection?: 1 | -1;
  swayDuration: number;
  dropDelay: number;
}

function HangingOrnament({
  active,
  src,
  sizeClass,
  positionClass,
  cordHeightClass,
  spinDuration,
  spinDirection = 1,
  swayDuration,
  dropDelay,
}: HangingOrnamentProps) {
  const reduced = useReducedMotion();
  const spinAnimClass =
    active && !reduced
      ? spinDirection === 1
        ? "animate-ornament-ltr"
        : "animate-ornament-rtl"
      : "";
  const swayAnimClass = active && !reduced ? "animate-ornament-sway" : "";

  return (
    /* Fall-down & catch-on-string spring envelope (runs once cleanly on landing) */
    <motion.div
      aria-hidden="true"
      initial={reduced ? { y: "0%", opacity: 1 } : { y: "-115%", opacity: 0 }}
      animate={
        reduced || active
          ? { y: "0%", opacity: 1 }
          : { y: "-115%", opacity: 0 }
      }
      transition={{
        type: "spring",
        stiffness: 145,
        damping: 13,
        mass: 1.0,
        delay: active ? dropDelay : 0,
      }}
      className={`pointer-events-none absolute top-0 z-[5] select-none ${positionClass}`}
    >
      {/* Symmetric GPU pendulum sway (0% === 100% -> zero loop seam/glitch) */}
      <div
        className={`flex flex-col items-center ${swayAnimClass}`}
        style={
          {
            "--sway-dur": `${swayDuration}s`,
            animationDelay: `${dropDelay + 0.15}s`,
          } as CSSProperties
        }
      >
        {/* Golden hanging thread anchored cleanly to top edge */}
        <div
          className={`w-[1.5px] bg-gradient-to-b from-[#C88D2B]/30 via-[#C88D2B]/80 to-[#B87D1E] ${cordHeightClass}`}
        />

        {/* Stationary metallic ornament hanger ring & cap */}
        <svg
          viewBox="0 0 28 16"
          className="-mb-1 h-auto w-3.5 shrink-0 drop-shadow-[0_1px_1px_rgba(76,52,26,0.2)] sm:w-4"
          fill="none"
        >
          <circle
            cx="14"
            cy="4"
            r="2.6"
            stroke="#B87D1E"
            strokeWidth="1.6"
          />
          <rect
            x="6"
            y="7"
            width="16"
            height="7"
            rx="2"
            fill="url(#ornamentCapGrad)"
            stroke="#9E6A18"
            strokeWidth="0.9"
          />
          <defs>
            <linearGradient id="ornamentCapGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#B87D1E" />
              <stop offset="50%" stopColor="#F4DA8C" />
              <stop offset="100%" stopColor="#B87D1E" />
            </linearGradient>
          </defs>
        </svg>

        {/* Circular Y-axis spinning colorful bauble (seamless 512x256 2:1 tile on GPU) */}
        <div
          className={`relative overflow-hidden rounded-full shadow-[0_8px_18px_rgba(76,52,26,0.22)] ${sizeClass}`}
        >
          <img
            src={src}
            alt=""
            draggable={false}
            style={
              {
                width: "200%",
                height: "100%",
                maxWidth: "none",
                "--spin-dur": `${spinDuration}s`,
              } as CSSProperties
            }
            className={`block ${spinAnimClass}`}
          />
          {/* Stationary 3D spherical lighting & rim shading */}
          <div
            className="pointer-events-none absolute inset-0 rounded-full"
            style={{
              background:
                "radial-gradient(circle at 28% 25%, rgba(255,253,242,0.48) 0%, rgba(255,253,242,0.12) 24%, rgba(255,253,242,0) 52%, rgba(45,28,14,0.24) 88%, rgba(45,28,14,0.38) 100%)",
              boxShadow:
                "inset -3px -4px 8px rgba(45,28,14,0.22), inset 2px 2px 6px rgba(255,252,235,0.45)",
            }}
          />
        </div>
      </div>
    </motion.div>
  );
}

interface TwinklingStarProps {
  active: boolean;
  src: string;
  className: string;
  duration: number;
  delay: number;
  minScale?: number;
  maxScale?: number;
}

function PulsingWatercolorStar({
  active,
  src,
  className,
  duration,
  delay,
  minScale = 0.62,
  maxScale = 1.18,
}: TwinklingStarProps) {
  const reduced = useReducedMotion();

  return (
    <motion.img
      src={src}
      alt=""
      aria-hidden="true"
      draggable={false}
      initial={reduced ? { scale: 1, opacity: 1 } : { scale: 0.62, opacity: 0 }}
      animate={
        reduced
          ? { scale: 1, opacity: 1 }
          : active
            ? {
                scale: [minScale, maxScale, minScale],
                opacity: [0.68, 1, 0.68],
                rotate: [-4, 4, -4],
              }
            : { scale: 0.62, opacity: 0 }
      }
      transition={{
        duration,
        repeat: Infinity,
        ease: "easeInOut",
        delay: active ? delay : 0,
      }}
      className={`pointer-events-none absolute z-[6] h-auto select-none drop-shadow-[0_2px_6px_rgba(140,95,28,0.2)] ${className}`}
    />
  );
}

export function NewYearDecorations({ active }: { active: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* 1. Top-left: Warm Coral Rose + Antique Gold Dotted Bauble */}
      <HangingOrnament
        active={active}
        src="/images/theme/ornament-coral-strip.png"
        positionClass="left-[16%] sm:left-[21%]"
        cordHeightClass="h-[clamp(4.2rem,11dvh,7rem)]"
        sizeClass="h-11 w-11 sm:h-16 sm:w-16"
        spinDuration={8.5}
        spinDirection={1}
        swayDuration={6.4}
        dropDelay={0.08}
      />

      {/* 2. Lower-left: Festive Emerald Teal + Brushed Gold Swirl Bauble */}
      <HangingOrnament
        active={active}
        src="/images/theme/ornament-emerald-strip.png"
        positionClass="left-[2%] sm:left-[5.5%]"
        cordHeightClass="h-[clamp(24rem,62dvh,38rem)]"
        sizeClass="h-12 w-12 sm:h-[4.5rem] sm:w-[4.5rem]"
        spinDuration={10.5}
        spinDirection={-1}
        swayDuration={7.4}
        dropDelay={0.28}
      />

      {/* 3. Top-right: Champagne Amber Gold Swirl Bauble */}
      <HangingOrnament
        active={active}
        src="/images/theme/ornament-amber-strip.png"
        positionClass="right-[10%] sm:right-[15%]"
        cordHeightClass="h-[clamp(4.8rem,12dvh,8rem)]"
        sizeClass="h-14 w-14 sm:h-24 sm:w-24"
        spinDuration={11.5}
        spinDirection={1}
        swayDuration={6.8}
        dropDelay={0.16}
      />

      {/* 4. Mid-right: Dusty Plum Berry + Gold Star Bauble */}
      <HangingOrnament
        active={active}
        src="/images/theme/ornament-plum-strip.png"
        positionClass="right-[2%] sm:right-[5%]"
        cordHeightClass="h-[clamp(11.5rem,27dvh,18.5rem)]"
        sizeClass="h-12 w-12 sm:h-[4.75rem] sm:w-[4.75rem]"
        spinDuration={9.0}
        spinDirection={-1}
        swayDuration={5.8}
        dropDelay={0.38}
      />

      {/* Shrinking & growing watercolor 5-point gold stars (left & right clusters) */}
      <PulsingWatercolorStar
        active={active}
        src="/images/theme/ny-star-3.png"
        className="left-[5.5%] top-[13%] w-7 sm:left-[10%] sm:w-11"
        duration={3.1}
        delay={0.25}
      />
      <PulsingWatercolorStar
        active={active}
        src="/images/theme/ny-star-1.png"
        className="left-[12%] top-[21%] w-4 sm:left-[17%] sm:w-6"
        duration={2.7}
        delay={0.55}
        minScale={0.58}
        maxScale={1.2}
      />
      <PulsingWatercolorStar
        active={active}
        src="/images/theme/ny-star-2.png"
        className="left-[27%] top-[7%] w-4 sm:left-[32%] sm:w-7"
        duration={3.5}
        delay={0.7}
      />

      {/* Bottom-left stars flanking the tall hanging ball */}
      <PulsingWatercolorStar
        active={active}
        src="/images/theme/ny-star-1.png"
        className="bottom-[27%] left-[2%] w-4 sm:left-[4.5%] sm:w-6"
        duration={2.9}
        delay={0.45}
      />
      <PulsingWatercolorStar
        active={active}
        src="/images/theme/ny-star-3.png"
        className="bottom-[16%] left-[12%] w-4 sm:left-[13%] sm:w-6"
        duration={3.4}
        delay={0.85}
        minScale={0.6}
        maxScale={1.22}
      />

      {/* Right cluster stars */}
      <PulsingWatercolorStar
        active={active}
        src="/images/theme/ny-star-1.png"
        className="right-[3%] top-[11%] w-8 sm:right-[5.5%] sm:w-12"
        duration={3.3}
        delay={0.4}
      />
      <PulsingWatercolorStar
        active={active}
        src="/images/theme/ny-star-2.png"
        className="bottom-[21%] right-[3.5%] w-8 sm:right-[6%] sm:w-14"
        duration={3.8}
        delay={0.75}
      />
    </div>
  );
}
