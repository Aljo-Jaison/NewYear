"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { Recipient } from "@/data/recipients";
import {
  fetchPublishedLetterClient,
  loadOgOverride,
} from "@/lib/lettersStore";
import { KeepsakeExperience } from "./KeepsakeExperience";

interface RecipientResolverProps {
  slug?: string;
  isOg?: boolean;
  fallbackRecipient?: Recipient | null;
}

export function RecipientResolver({
  slug,
  isOg = false,
  fallbackRecipient = null,
}: RecipientResolverProps) {
  const [resolved, setResolved] = useState<Recipient | null | undefined>(
    fallbackRecipient ?? undefined
  );

  useEffect(() => {
    let active = true;

    const load = async () => {
      if (isOg) {
        const override = loadOgOverride();
        if (active) setResolved(override ?? fallbackRecipient ?? null);
        return;
      }

      if (!slug) {
        if (active) setResolved(fallbackRecipient ?? null);
        return;
      }

      const found = await fetchPublishedLetterClient(slug);
      if (active) setResolved(found ?? fallbackRecipient ?? null);
    };

    load();
    return () => {
      active = false;
    };
  }, [slug, isOg, fallbackRecipient]);

  if (resolved === undefined) {
    return (
      <main className="watercolor-sky flex min-h-dvh items-center justify-center p-6 text-center text-[#4C341A]">
        <p className="font-editorial text-2xl italic">Opening your letter...</p>
      </main>
    );
  }

  if (!resolved) {
    return (
      <main className="watercolor-sky flex min-h-dvh flex-col items-center justify-center p-6 text-center text-[#4C341A]">
        <h1 className="font-script text-4xl">Letter not found</h1>
        <p className="mt-2 max-w-md text-sm text-[#6A4C2A]">
          This magic link isn&apos;t published yet or was removed by its creator.
        </p>
        <div className="mt-6 flex gap-3">
          <Link
            href="/create"
            className="rounded-full bg-[#4C341A] px-5 py-2 text-xs font-medium text-[#FFF8E6]"
          >
            Create your own ♡
          </Link>
        </div>
      </main>
    );
  }

  return <KeepsakeExperience recipient={resolved} />;
}
