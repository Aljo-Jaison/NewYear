"use client";

import { useRef, useState } from "react";
import { Move } from "lucide-react";
import type { ImageAdjust } from "@/data/recipients";

interface AdjustableImageProps {
  src: string;
  alt: string;
  adjust?: ImageAdjust;
  className?: string;
  editable?: boolean;
  isSelected?: boolean;
  onSelect?: () => void;
  onChangeAdjust?: (next: ImageAdjust) => void;
}

export function AdjustableImage({
  src,
  alt,
  adjust,
  className = "h-full w-full object-cover",
  editable = false,
  isSelected = false,
  onSelect,
  onChangeAdjust,
}: AdjustableImageProps) {
  const dragRef = useRef<{
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);
  const [dragging, setDragging] = useState(false);

  const x = adjust?.x ?? 50;
  const y = adjust?.y ?? 50;
  const zoom = adjust?.zoom ?? 1;

  const imgStyle: React.CSSProperties = {
    objectPosition: `${x}% ${y}%`,
    transform: zoom !== 1 ? `scale(${zoom})` : undefined,
    transformOrigin: `${x}% ${y}%`,
  };

  if (!editable) {
    return (
      <img
        src={src}
        alt={alt}
        style={imgStyle}
        className={className}
        draggable={false}
      />
    );
  }

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`Drag to adjust ${alt}`}
      onPointerDown={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onSelect?.();
        (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
        dragRef.current = {
          startX: e.clientX,
          startY: e.clientY,
          origX: x,
          origY: y,
        };
        setDragging(true);
      }}
      onPointerMove={(e) => {
        if (!dragRef.current || !onChangeAdjust) return;
        e.preventDefault();
        e.stopPropagation();
        const dx = e.clientX - dragRef.current.startX;
        const dy = e.clientY - dragRef.current.startY;
        const sensitivity = 0.55;
        const nextX = Math.max(
          0,
          Math.min(100, Math.round(dragRef.current.origX - dx * sensitivity))
        );
        const nextY = Math.max(
          0,
          Math.min(100, Math.round(dragRef.current.origY - dy * sensitivity))
        );
        onChangeAdjust({
          x: nextX,
          y: nextY,
          zoom,
        });
      }}
      onPointerUp={(e) => {
        if (!dragRef.current) return;
        e.stopPropagation();
        dragRef.current = null;
        setDragging(false);
      }}
      onPointerCancel={() => {
        dragRef.current = null;
        setDragging(false);
      }}
      onClick={(e) => {
        e.stopPropagation();
        onSelect?.();
      }}
      className={`group/adj relative h-full w-full touch-none select-none overflow-hidden ${
        dragging ? "cursor-grabbing" : "cursor-grab"
      }`}
    >
      <img
        src={src}
        alt={alt}
        style={imgStyle}
        className={`${className} pointer-events-none transition-none`}
        draggable={false}
      />

      {/* Selection & hover guide ring inside live editor preview */}
      <div
        className={`pointer-events-none absolute inset-0 transition ${
          isSelected
            ? "ring-2 ring-inset ring-[#CE9A35] bg-[#CE9A35]/5"
            : "opacity-0 ring-2 ring-inset ring-[#FFF8E6]/85 group-hover/adj:opacity-100"
        }`}
      />
      <span
        className={`pointer-events-none absolute bottom-1.5 right-1.5 inline-flex items-center gap-1 rounded-full bg-[#4C341A]/80 px-2 py-0.5 text-[10px] font-medium text-[#FFF8E6] shadow-xs transition ${
          isSelected ? "opacity-100" : "opacity-0 group-hover/adj:opacity-100"
        }`}
      >
        <Move className="h-2.5 w-2.5" />
        Drag
      </span>
    </div>
  );
}
