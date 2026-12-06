"use client";

import type { ReactNode } from "react";
import {
  FolderHeart,
  PlusSquare,
  Users,
} from "lucide-react";
import { TRACED_VECTORS } from "../tracedVectors";

export type DashboardTab = "create" | "letters" | "recipients";

interface DashboardShellProps {
  activeTab: DashboardTab;
  onSelectTab: (tab: DashboardTab) => void;
  title: string;
  subtitle: string;
  headerRightExtra?: ReactNode;
  children: ReactNode;
}

const NAV_ITEMS: Array<{
  id: DashboardTab;
  label: string;
  icon: typeof PlusSquare;
}> = [
  { id: "create", label: "Create", icon: PlusSquare },
  { id: "letters", label: "My Letters", icon: FolderHeart },
  { id: "recipients", label: "Recipients", icon: Users },
];

export function DashboardShell({
  activeTab,
  onSelectTab,
  title,
  subtitle,
  headerRightExtra,
  children,
}: DashboardShellProps) {
  return (
    <div
      className="relative flex min-h-dvh w-full overflow-x-hidden text-[#4C341A]"
      style={{
        background:
          "linear-gradient(155deg, #FDF6E4 0%, #FBEFC9 52%, #FCEBBF 100%)",
      }}
    >
      {/* Subtle paper grain texture */}
      <div className="paper-grain pointer-events-none fixed inset-0 z-0 opacity-75" />

      {/* Top-right soft warm watercolor wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -right-16 -top-16 z-0 h-72 w-96 rounded-full opacity-45 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(242,196,88,0.65) 0%, rgba(253,234,184,0.2) 60%, transparent 78%)",
        }}
      />

      {/* Consistent Desktop Left Sidebar */}
      <aside className="relative z-20 hidden w-56 shrink-0 flex-col justify-between border-r border-[#D6A13C]/22 bg-[#FDF5E2]/80 px-4 py-6 backdrop-blur-sm md:flex lg:w-60">
        <div>
          {/* Brand Envelope Emblem */}
          <button
            type="button"
            onClick={() => onSelectTab("create")}
            className="group mb-7 flex w-full cursor-pointer flex-col items-center gap-1 rounded-2xl px-3 py-2 transition hover:bg-[#FFEDAC]/35"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 64 46"
              className="h-auto w-12 text-[#C8922E] transition-transform duration-200 group-hover:scale-105"
              fill="none"
            >
              <rect
                x="4"
                y="6"
                width="56"
                height="34"
                rx="4"
                fill="#FFF8E6"
                fillOpacity="0.65"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="M5 8 L32 25 L59 8 M5 38 L24 21 M59 38 L40 21"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M32 27.5 C29.5 25.2 26.5 23 26.5 20 C26.5 18.2 28 17 29.8 17.3 C30.9 17.5 31.6 18.4 32 19.3 C32.4 18.4 33.1 17.5 34.2 17.3 C36 17 37.5 18.2 37.5 20 C37.5 23 34.5 25.2 32 27.5 Z"
                fill="#E8B954"
                stroke="currentColor"
                strokeWidth="1.3"
              />
            </svg>
            <span className="font-script text-lg leading-none text-[#6A4C2A]">
              Because of You
            </span>
          </button>

          {/* 3 Focused Navigation Tabs */}
          <nav aria-label="Dashboard navigation" className="space-y-1.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  className={`flex w-full cursor-pointer items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm transition ${
                    isActive
                      ? "bg-[#FBE6B4]/90 font-semibold text-[#4C341A] shadow-[inset_0_0_0_1px_rgba(206,154,53,0.3)]"
                      : "font-medium text-[#6A4C2A] hover:bg-[#FFEDAC]/45 hover:text-[#4C341A]"
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      isActive ? "text-[#4C341A]" : "text-[#8A683B]"
                    }`}
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom-left subtle cloud & golden loop flourish */}
        <div className="pointer-events-none relative mt-8 pt-6 select-none">
          <div
            className="absolute -bottom-8 -left-8 h-32 w-40 rounded-full opacity-55 blur-2xl"
            style={{
              background:
                "radial-gradient(circle, rgba(242,196,88,0.65) 0%, transparent 72%)",
            }}
          />
          <svg
            aria-hidden="true"
            viewBox="0 0 180 62"
            className="relative h-auto w-full opacity-80"
            fill="none"
          >
            <path
              d="M6 52 C42 54 68 38 66 26 C64 16 52 18 52 27 C52 38 78 36 106 16 C126 3 152 4 174 14"
              stroke="#D6A13C"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </aside>

      {/* Main Content Shell */}
      <div className="relative z-10 flex min-w-0 flex-1 flex-col">
        {/* Mobile Top Nav Bar (clean 2-row stack so tabs never clip on 360px screens) */}
        <div className="flex flex-col gap-2.5 border-b border-[#D6A13C]/20 bg-[#FDF5E2]/90 px-4 py-3 backdrop-blur-sm md:hidden">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => onSelectTab("create")}
              className="cursor-pointer font-script text-xl text-[#4C341A]"
            >
              Because of You ♡
            </button>
            <span className="text-[11px] font-medium text-[#7A6345]">
              Creator Studio
            </span>
          </div>
          <div className="grid grid-cols-3 gap-1.5 rounded-xl border border-[#E5C989]/70 bg-[#FFF9E8] p-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-xs transition ${
                    isActive
                      ? "bg-[#FBE6B4] font-semibold text-[#4C341A] shadow-xs"
                      : "text-[#6A4C2A]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Consistent Studio Page Header */}
        <header className="flex flex-wrap items-center justify-between gap-4 px-5 pt-6 pb-4 sm:px-8 lg:px-10">
          <div>
            <div className="inline-flex items-center gap-2">
              <svg
                aria-hidden="true"
                viewBox={`-2 -2 ${TRACED_VECTORS.raysLeft.w + 4} ${TRACED_VECTORS.raysLeft.h + 4}`}
                className="h-auto w-4 shrink-0 overflow-visible sm:w-5"
              >
                <path
                  d={TRACED_VECTORS.raysLeft.gold}
                  fill="#D6A13C"
                  fillRule="evenodd"
                />
              </svg>
              <h1 className="font-script text-3xl leading-none tracking-tight text-[#4C341A] sm:text-4xl">
                {title}
              </h1>
              <svg
                aria-hidden="true"
                viewBox={`-2 -2 ${TRACED_VECTORS.raysRight.w + 4} ${TRACED_VECTORS.raysRight.h + 4}`}
                className="h-auto w-4 shrink-0 overflow-visible sm:w-5"
              >
                <path
                  d={TRACED_VECTORS.raysRight.gold}
                  fill="#D6A13C"
                  fillRule="evenodd"
                />
              </svg>
            </div>
            <p className="mt-1 text-xs text-[#7A6345] sm:text-sm">{subtitle}</p>
          </div>

          {headerRightExtra && (
            <div className="flex items-center gap-3">{headerRightExtra}</div>
          )}
        </header>

        {/* Main Workspace Body */}
        <main className="mx-auto w-full max-w-[1260px] flex-1 px-5 pb-12 sm:px-8 lg:px-10">
          {children}
        </main>
      </div>
    </div>
  );
}
