"use client";

import { useEffect, useRef } from "react";

interface CelebrationCanvasProps {
  active: boolean;
  burstTrigger: number;
}

interface Rocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  color: string;
  trail: Array<{ x: number; y: number }>;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  color: string;
}

interface ConfettiPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  rot: number;
  vRot: number;
  spinPhase: number;
  spinSpeed: number;
  alpha: number;
  color: string;
}

const PALETTE = [
  "#D6A13C", // warm antique gold
  "#F2C96B", // champagne gold
  "#E88D56", // sunset apricot
  "#C88D2B", // brushed bronze
  "#FFF7D6", // warm parchment cream
  "#B96D3B", // amber terracotta
];

export function CelebrationCanvas({
  active,
  burstTrigger,
}: CelebrationCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rocketsRef = useRef<Rocket[]>([]);
  const sparksRef = useRef<Spark[]>([]);
  const confettiRef = useRef<ConfettiPiece[]>([]);
  const activeRef = useRef(active);
  const lastAutoBurstRef = useRef(0);

  activeRef.current = active;

  const spawnBurst = (w: number, h: number, centerX?: number, centerY?: number) => {
    const cx = centerX ?? w * (0.2 + Math.random() * 0.6);
    const cy = centerY ?? h * (0.16 + Math.random() * 0.28);
    const baseColor = PALETTE[Math.floor(Math.random() * 4)];
    const count = 32 + Math.floor(Math.random() * 14);

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.22;
      const speed = 1.6 + Math.random() * 3.4;
      sparksRef.current.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 1.5 + Math.random() * 2,
        alpha: 1,
        decay: 0.014 + Math.random() * 0.012,
        color: Math.random() < 0.72 ? baseColor : "#FFF7D6",
      });
    }

    // Drop a few warm confetti pieces alongside the burst
    for (let i = 0; i < 12; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1 + Math.random() * 2.4;
      confettiRef.current.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.8,
        w: 5 + Math.random() * 4,
        h: 3 + Math.random() * 2.5,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.14,
        spinPhase: Math.random() * Math.PI * 2,
        spinSpeed: 0.08 + Math.random() * 0.08,
        alpha: 0.9,
        color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
      });
    }
  };

  const launchRocket = (w: number, h: number, side?: "left" | "right") => {
    const startX =
      side === "left"
        ? w * (0.14 + Math.random() * 0.2)
        : side === "right"
          ? w * (0.66 + Math.random() * 0.2)
          : w * (0.18 + Math.random() * 0.64);
    rocketsRef.current.push({
      x: startX,
      y: h * 0.76,
      vx: (Math.random() - 0.5) * 1.1,
      vy: -(7.2 + Math.random() * 2.6),
      targetY: h * (0.15 + Math.random() * 0.24),
      color: PALETTE[Math.floor(Math.random() * 4)],
      trail: [],
    });
  };

  // Manual / entry trigger burst
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || burstTrigger === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    launchRocket(w, h, "left");
    setTimeout(() => {
      if (canvasRef.current && activeRef.current) {
        launchRocket(w, h, "right");
      }
    }, 260);
  }, [burstTrigger]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    // Seed subtle warm floating confetti initially
    const seedConfetti = (count: number) => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      for (let i = 0; i < count; i++) {
        confettiRef.current.push({
          x: Math.random() * w,
          y: Math.random() * h * 0.65,
          vx: (Math.random() - 0.5) * 0.55,
          vy: 0.45 + Math.random() * 0.75,
          w: 5 + Math.random() * 4,
          h: 2.5 + Math.random() * 2.5,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.05,
          spinPhase: Math.random() * Math.PI * 2,
          spinSpeed: 0.05 + Math.random() * 0.06,
          alpha: 0.45 + Math.random() * 0.4,
          color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
        });
      }
    };

    seedConfetti(22);

    if (reducedMotion) {
      // Render one gentle static celebration scatter without animation loop
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      for (const piece of confettiRef.current) {
        ctx.save();
        ctx.globalAlpha = piece.alpha * 0.8;
        ctx.translate(piece.x, piece.y);
        ctx.rotate(piece.rot);
        ctx.fillStyle = piece.color;
        ctx.fillRect(-piece.w / 2, -piece.h / 2, piece.w, piece.h);
        ctx.restore();
      }
      ctx.fillStyle = "#D6A13C";
      for (let i = 0; i < 14; i++) {
        ctx.globalAlpha = 0.5;
        ctx.beginPath();
        ctx.arc(Math.random() * w, Math.random() * h * 0.5, 2, 0, Math.PI * 2);
        ctx.fill();
      }
      return () => window.removeEventListener("resize", resize);
    }

    const tick = (now: number) => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      // Periodic gentle firecrackers + top confetti sprinkle when Screen 07 is visible
      if (activeRef.current) {
        if (now - lastAutoBurstRef.current > 2400) {
          lastAutoBurstRef.current = now;
          launchRocket(w, h);
        }
        if (confettiRef.current.length < 28 && Math.random() < 0.08) {
          confettiRef.current.push({
            x: Math.random() * w,
            y: -12,
            vx: (Math.random() - 0.5) * 0.65,
            vy: 0.55 + Math.random() * 0.8,
            w: 5 + Math.random() * 4,
            h: 2.5 + Math.random() * 2.5,
            rot: Math.random() * Math.PI * 2,
            vRot: (Math.random() - 0.5) * 0.06,
            spinPhase: Math.random() * Math.PI * 2,
            spinSpeed: 0.05 + Math.random() * 0.06,
            alpha: 0.55 + Math.random() * 0.35,
            color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
          });
        }
      }

      // Update & draw rising rockets
      for (let i = rocketsRef.current.length - 1; i >= 0; i--) {
        const r = rocketsRef.current[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 9) r.trail.shift();

        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.14;

        for (let t = 0; t < r.trail.length; t++) {
          const pt = r.trail[t];
          ctx.globalAlpha = ((t + 1) / r.trail.length) * 0.55;
          ctx.fillStyle = r.color;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 1.4, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.globalAlpha = 0.9;
        ctx.fillStyle = "#FFF7D6";
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.2, 0, Math.PI * 2);
        ctx.fill();

        if (r.y <= r.targetY || r.vy >= -0.8) {
          spawnBurst(w, h, r.x, r.y);
          rocketsRef.current.splice(i, 1);
        }
      }

      // Update & draw radial sparks
      for (let i = sparksRef.current.length - 1; i >= 0; i--) {
        const s = sparksRef.current[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.97;
        s.vy = s.vy * 0.97 + 0.045;
        s.alpha -= s.decay;

        if (s.alpha <= 0) {
          sparksRef.current.splice(i, 1);
          continue;
        }

        ctx.globalAlpha = Math.max(0, s.alpha);
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Update & draw fluttering warm confetti
      for (let i = confettiRef.current.length - 1; i >= 0; i--) {
        const c = confettiRef.current[i];
        c.x += c.vx + Math.sin(c.spinPhase * 0.5) * 0.25;
        c.y += c.vy;
        c.vy = Math.min(c.vy + 0.015, 1.5);
        c.vx *= 0.99;
        c.rot += c.vRot;
        c.spinPhase += c.spinSpeed;

        if (c.y > h + 20) {
          confettiRef.current.splice(i, 1);
          continue;
        }

        const scaleY = Math.max(0.25, Math.abs(Math.cos(c.spinPhase)));
        ctx.save();
        ctx.globalAlpha = c.alpha * (1 - Math.max(0, (c.y - h * 0.8) / (h * 0.25)));
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rot);
        ctx.scale(1, scaleY);
        ctx.fillStyle = c.color;
        ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
        ctx.restore();
      }

      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
    />
  );
}
