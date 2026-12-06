"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Copy,
  CopyPlus,
  ExternalLink,
  FileEdit,
  FolderHeart,
  Pencil,
  Plus,
  Search,
  Send,
  Trash2,
  UserX,
} from "lucide-react";
import { getDaysRemaining, type StoredLetter } from "@/lib/lettersStore";

interface LettersManagerViewProps {
  mode: "letters" | "recipients";
  letters: StoredLetter[];
  onCreateNew: () => void;
  onEditLetter: (letter: StoredLetter) => void;
  onDuplicateLetter: (letter: StoredLetter) => void;
  onDeleteLetter: (slug: string) => void;
}

export function LettersManagerView({
  mode,
  letters,
  onCreateNew,
  onEditLetter,
  onDuplicateLetter,
  onDeleteLetter,
}: LettersManagerViewProps) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "Published" | "Draft">(
    "all"
  );
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  const filtered = letters.filter((item) => {
    const matchesStatus =
      statusFilter === "all" || item.status === statusFilter;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.recipient.name.toLowerCase().includes(q) ||
      item.recipient.chapter6.heading.toLowerCase().includes(q) ||
      item.slug.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  const publishedCount = letters.filter((l) => l.status === "Published").length;
  const draftCount = letters.filter((l) => l.status === "Draft").length;

  const handleCopyLink = async (slug: string, href: string) => {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}${href}`);
      setCopiedSlug(slug);
      setTimeout(() => setCopiedSlug(null), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  if (mode === "recipients") {
    return (
      <div className="space-y-6">
        {/* Clean Rounded Search & Add Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E5C989]/75 bg-[#FFF9E8]/95 px-5 py-4 shadow-[0_6px_18px_rgba(76,52,26,0.05)]">
          <div className="relative min-w-[220px] flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A683B]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search recipients or link slugs..."
              className="w-full rounded-xl border border-[#D6A13C]/35 bg-[#FFFDF7] py-2 pl-9 pr-3 text-sm text-[#4C341A] focus:border-[#CE9A35] focus:outline-none"
            />
          </div>

          <button
            type="button"
            onClick={onCreateNew}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#4C341A] px-5 py-2.5 text-xs font-medium text-[#FFF8E6] shadow-xs transition hover:bg-[#3A2712]"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add New Recipient</span>
          </button>
        </div>

        {/* Recipients Grid with Remove/Delete */}
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-[#E5C989]/75 bg-[#FFF9E8]/90 px-6 py-12 text-center">
            <p className="font-editorial text-xl text-[#4C341A]">
              No recipients found
            </p>
            <p className="mt-1 text-xs text-[#7A6345]">
              Create a new personalised keepsake letter to generate a custom link.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => {
              const href = `/to/${item.slug}`;
              return (
                <div
                  key={item.slug}
                  className="flex flex-col justify-between rounded-2xl border border-[#E5C989]/75 bg-[#FFF9E8]/95 p-4 shadow-[0_6px_18px_rgba(76,52,26,0.05)]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <img
                        src={
                          item.recipient.chapter5.photoSrc ||
                          "/images/demo/hero-memory.svg"
                        }
                        alt={item.recipient.name}
                        className="h-12 w-12 shrink-0 rounded-xl border border-[#E5C989]/70 object-cover"
                      />
                      <div className="min-w-0">
                        <p className="truncate font-editorial text-lg font-semibold text-[#4C341A]">
                          {item.recipient.name}
                        </p>
                        <p className="truncate text-xs text-[#7A6345]">
                          /to/{item.slug}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onDeleteLetter(item.slug)}
                      title={`Remove ${item.recipient.name}`}
                      aria-label={`Remove ${item.recipient.name}`}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#D9826C]/40 bg-[#FFFDF7] px-2.5 py-1 text-[11px] font-medium text-[#9A4230] transition hover:bg-[#FCE8E3]"
                    >
                      <UserX className="h-3.5 w-3.5" />
                      <span>Remove</span>
                    </button>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#E5C989]/45 pt-3">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                        item.status === "Published"
                          ? "bg-[#DFECCE] text-[#35592B]"
                          : "bg-[#FAE3B4] text-[#7D5218]"
                      }`}
                    >
                      {item.status}
                    </span>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onEditLetter(item)}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#D6A13C]/35 bg-[#FFFDF7] px-2.5 py-1 text-[11px] font-medium text-[#4C341A] transition hover:bg-[#FFEDAC]/60"
                      >
                        <Pencil className="h-3 w-3" />
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCopyLink(item.slug, href)}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#D6A13C]/35 bg-[#FFFDF7] px-2.5 py-1 text-[11px] font-medium text-[#4C341A] transition hover:bg-[#FFEDAC]/60"
                      >
                        <Copy className="h-3 w-3" />
                        {copiedSlug === item.slug ? "Copied" : "Link"}
                      </button>
                      <Link
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full bg-[#4C341A] px-2.5 py-1 text-[11px] font-medium text-[#FFF8E6] transition hover:bg-[#3A2712]"
                      >
                        Open
                        <ExternalLink className="h-3 w-3" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Clean Rounded Stats Summary Banner */}
      <section className="rounded-2xl border border-[#E5C989]/75 bg-gradient-to-r from-[#FFF9E8] via-[#FDF2D4] to-[#FCEBC0] px-6 py-5 shadow-[0_10px_26px_rgba(76,52,26,0.07)] sm:px-8">
        <div className="flex flex-col items-center justify-between gap-5 lg:flex-row">
          <div>
            <h2 className="font-editorial text-2xl font-semibold text-[#4C341A]">
              Manage Letters
            </h2>
            <p className="mt-1 max-w-md text-xs text-[#6A4C2A] sm:text-sm">
              Every personalised letter in one place. Edit, copy its random
              magic link, or remove recipients cleanly. Created letters
              auto-expire after 30 days.
            </p>
          </div>

          <div className="grid w-full grid-cols-3 gap-3 lg:w-auto">
            <div className="flex items-center gap-3 rounded-xl border border-[#E5C989]/75 bg-[#FFFDF7]/90 px-4 py-3">
              <FolderHeart className="h-5 w-5 shrink-0 text-[#CE9A35]" />
              <div>
                <p className="font-editorial text-xl font-semibold leading-none text-[#4C341A]">
                  {letters.length}
                </p>
                <p className="mt-1 text-[11px] text-[#7A6345]">Total</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-[#E5C989]/75 bg-[#FFFDF7]/90 px-4 py-3">
              <Send className="h-5 w-5 shrink-0 text-[#497B3A]" />
              <div>
                <p className="font-editorial text-xl font-semibold leading-none text-[#4C341A]">
                  {publishedCount}
                </p>
                <p className="mt-1 text-[11px] text-[#7A6345]">Published</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-[#E5C989]/75 bg-[#FFFDF7]/90 px-4 py-3">
              <FileEdit className="h-5 w-5 shrink-0 text-[#B47D27]" />
              <div>
                <p className="font-editorial text-xl font-semibold leading-none text-[#4C341A]">
                  {draftCount}
                </p>
                <p className="mt-1 text-[11px] text-[#7A6345]">Drafts</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative min-w-[230px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A683B]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search letters by recipient or title..."
              className="w-full rounded-xl border border-[#D6A13C]/35 bg-[#FFFDF7] py-2 pl-9 pr-3 text-xs text-[#4C341A] focus:border-[#CE9A35] focus:outline-none sm:text-sm"
            />
          </div>

          <div className="flex items-center gap-1.5 rounded-xl border border-[#D6A13C]/35 bg-[#FFFDF7] p-1">
            {(["all", "Published", "Draft"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setStatusFilter(tab)}
                className={`cursor-pointer rounded-lg px-3 py-1 text-xs font-medium transition ${
                  statusFilter === tab
                    ? "bg-[#FBE6B4] text-[#4C341A]"
                    : "text-[#7A6345] hover:text-[#4C341A]"
                }`}
              >
                {tab === "all" ? "All" : tab}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={onCreateNew}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#4C341A] px-5 py-2.5 text-xs font-medium text-[#FFF8E6] shadow-xs transition hover:bg-[#3A2712]"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Create New Letter</span>
        </button>
      </div>

      {/* Clean Rounded Letters Table */}
      <div className="overflow-hidden rounded-2xl border border-[#E5C989]/75 bg-[#FFF9E8]/95 shadow-[0_8px_22px_rgba(76,52,26,0.06)]">
        {filtered.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <p className="font-editorial text-xl text-[#4C341A]">
              No matching letters yet
            </p>
            <p className="mt-1 text-xs text-[#7A6345]">
              Hit &ldquo;Create New Letter&rdquo; to design one with a custom
              magic link.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[#E5C989]/50">
            {filtered.map((item) => {
              const href = `/to/${item.slug}`;
              return (
                <div
                  key={item.slug}
                  className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 transition hover:bg-[#FFFDF5]/70"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <img
                      src={
                        item.recipient.chapter5.photoSrc ||
                        "/images/demo/hero-memory.svg"
                      }
                      alt={item.recipient.name}
                      className="h-12 w-14 shrink-0 rounded-lg border border-[#E5C989]/70 object-cover"
                    />
                    <div className="min-w-0">
                      <Link
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-editorial text-base font-semibold text-[#4C341A] hover:underline"
                      >
                        <span className="truncate">
                          For {item.recipient.name} ♡
                        </span>
                        <ExternalLink className="h-3 w-3 shrink-0 text-[#9B6D21]" />
                      </Link>
                      <p className="truncate text-xs text-[#7A6345]">
                        {item.recipient.chapter6.heading} ·{" "}
                        <span className="font-mono text-[11px]">{href}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#FBEFC9] px-2.5 py-0.5 text-[10px] font-medium text-[#7A6345]">
                      {getDaysRemaining(item)}d left
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                        item.status === "Published"
                          ? "bg-[#DFECCE] text-[#35592B]"
                          : "bg-[#FAE3B4] text-[#7D5218]"
                      }`}
                    >
                      {item.status}
                    </span>

                    <button
                      type="button"
                      onClick={() => onEditLetter(item)}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#D6A13C]/35 bg-[#FFFDF7] px-2.5 py-1.5 text-xs font-medium text-[#4C341A] transition hover:bg-[#FFEDAC]/60"
                    >
                      <Pencil className="h-3 w-3" />
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => onDuplicateLetter(item)}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#D6A13C]/35 bg-[#FFFDF7] px-2.5 py-1.5 text-xs font-medium text-[#4C341A] transition hover:bg-[#FFEDAC]/60"
                    >
                      <CopyPlus className="h-3 w-3" />
                      Duplicate
                    </button>

                    <button
                      type="button"
                      onClick={() => handleCopyLink(item.slug, href)}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#D6A13C]/35 bg-[#FFFDF7] px-2.5 py-1.5 text-xs font-medium text-[#4C341A] transition hover:bg-[#FFEDAC]/60"
                    >
                      <Copy className="h-3 w-3" />
                      {copiedSlug === item.slug ? "Copied" : "Share"}
                    </button>

                    <button
                      type="button"
                      onClick={() => onDeleteLetter(item.slug)}
                      title={`Delete ${item.recipient.name}`}
                      aria-label={`Delete ${item.recipient.name}`}
                      className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-[#D9826C]/40 bg-[#FFFDF7] p-1.5 text-[#9A4230] transition hover:bg-[#FCE8E3]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
