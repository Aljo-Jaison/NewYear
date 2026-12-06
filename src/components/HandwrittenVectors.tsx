"use client";

import { motion } from "motion/react";

/**
 * Vectorized "2027" calligraphy matching Screen 07
 */
export function Vector2027({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-label="2027"
      viewBox="0 0 280 115"
      fill="none"
      className={className}
    >
      <defs>
        <linearGradient id="gold2027" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8C5E1A" />
          <stop offset="50%" stopColor="#C89332" />
          <stop offset="100%" stopColor="#7A4E12" />
        </linearGradient>
      </defs>
      {/* 2 */}
      <motion.path
        d="M28 42 C32 22, 62 18, 66 36 C70 54, 34 74, 20 88 L72 82"
        stroke="url(#gold2027)"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: "easeInOut" }}
      />
      {/* 0 */}
      <motion.path
        d="M116 32 C98 34, 88 56, 94 74 C100 90, 122 86, 130 66 C138 46, 128 30, 114 32"
        stroke="url(#gold2027)"
        strokeWidth="4.2"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.65, delay: 0.15, ease: "easeInOut" }}
      />
      {/* 2 */}
      <motion.path
        d="M154 38 C160 18, 190 16, 192 36 C194 56, 160 72, 148 86 L198 80"
        stroke="url(#gold2027)"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.3, ease: "easeInOut" }}
      />
      {/* 7 */}
      <motion.path
        d="M214 26 L262 18 C246 42, 232 64, 224 88"
        stroke="url(#gold2027)"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.45, ease: "easeInOut" }}
      />
      {/* Golden flourish swoosh underneath */}
      <motion.path
        d="M58 104 Q130 84 195 94 Q228 99 185 110"
        stroke="#D6AF54"
        strokeWidth="2.4"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
      />
    </svg>
  );
}

/**
 * Vectorized hand-drawn heart doodle
 */
export function VectorHeart({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 30"
      fill="none"
      className={className}
    >
      <path
        d="M16 26 C11 21, 4 16, 4 9.5 C4 5.5, 7.5 3, 11.2 3.5 C13.8 3.8, 15.2 5.6, 16 7.4 C16.8 5.6, 18.2 3.8, 20.8 3.5 C24.5 3, 28 5.5, 28 9.5 C28 16, 21 21, 16 26 Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Watercolor golden cloud corners matching all 7 screens
 */
export function WatercolorClouds() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Top-left warm cloud */}
      <div
        className="absolute -left-24 -top-20 h-72 w-80 rounded-full opacity-55 blur-2xl"
        style={{
          background:
            "radial-gradient(circle, rgba(242,196,88,0.65) 0%, rgba(255,237,172,0.35) 55%, transparent 75%)",
        }}
      />
      {/* Top-right warm cloud */}
      <div
        className="absolute -right-20 -top-12 h-64 w-72 rounded-full opacity-50 blur-2xl"
        style={{
          background:
            "radial-gradient(circle, rgba(242,196,88,0.6) 0%, rgba(255,237,172,0.3) 55%, transparent 75%)",
        }}
      />
      {/* Mid-right soft puff */}
      <div
        className="absolute -right-24 top-[42%] h-64 w-64 rounded-full opacity-40 blur-2xl"
        style={{
          background:
            "radial-gradient(circle, rgba(245,209,115,0.55) 0%, transparent 72%)",
        }}
      />
      {/* Bottom-left soft puff */}
      <div
        className="absolute -bottom-20 -left-16 h-72 w-80 rounded-full opacity-50 blur-2xl"
        style={{
          background:
            "radial-gradient(circle, rgba(242,196,88,0.6) 0%, rgba(255,237,172,0.3) 55%, transparent 75%)",
        }}
      />
    </div>
  );
}
