"use client";

import { useState } from "react";
import type { User } from "@supabase/supabase-js";
import { CheckCircle2, Cloud, LogOut, Mail, ShieldCheck, X } from "lucide-react";
import { isSupabaseConfigured } from "@/lib/supabaseClient";
import { sendEmailClaimMagicLink } from "@/lib/lettersStore";

interface EmailClaimModalProps {
  open: boolean;
  onClose: () => void;
  user: User | null;
  letterCount: number;
  onSignOut: () => Promise<void>;
}

export function EmailClaimModal({
  open,
  onClose,
  user,
  letterCount,
  onSignOut,
}: EmailClaimModalProps) {
  const [email, setEmail] = useState("");
  const [sending, setSending] = useState(false);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || sending) return;
    setSending(true);
    setErrorMsg(null);
    const res = await sendEmailClaimMagicLink(email);
    setSending(false);
    if (!res.ok) {
      setErrorMsg(res.error ?? "Could not send magic link.");
      return;
    }
    setSentTo(email.trim());
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Backup and claim letters via email"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#3A2712]/40 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-2xl border border-[#CE9A35]/55 bg-gradient-to-b from-[#FFFDF7] to-[#FDF2D4] p-6 text-[#4C341A] shadow-[0_24px_50px_rgba(76,52,26,0.28)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 cursor-pointer rounded-full p-1 text-[#7A6345] transition hover:bg-[#FFEDAC]/70"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FBE6B4] text-[#8B5A1E]">
            <Cloud className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-editorial text-xl font-semibold">
              Keep Your Letters Safe
            </h2>
            <p className="text-xs text-[#7A6345]">
              Passwordless Magic Link backup across devices
            </p>
          </div>
        </div>

        <div className="mt-4 rounded-xl border border-[#E5C989]/75 bg-[#FFF9E8] px-3.5 py-2.5 text-xs text-[#59452B]">
          <div className="flex items-center gap-2 font-medium text-[#4C341A]">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#497B3A]" />
            <span>
              This browser automatically remembers {letterCount}{" "}
              {letterCount === 1 ? "letter" : "letters"}.
            </span>
          </div>
        </div>

        {user ? (
          <div className="mt-4 space-y-4">
            <div className="rounded-xl border border-[#8CB374]/50 bg-[#EFF7E7] p-3.5 text-xs text-[#2E4F24]">
              <p className="flex items-center gap-1.5 font-semibold">
                <CheckCircle2 className="h-4 w-4" />
                Claimed &amp; synced as {user.email}
              </p>
              <p className="mt-1 opacity-85">
                Sign in with this email on any phone or laptop to access and
                edit your letters.
              </p>
            </div>

            <button
              type="button"
              onClick={onSignOut}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#D6A13C]/45 bg-[#FFFDF7] px-4 py-2 text-xs font-medium text-[#59452B] transition hover:bg-[#FFEDAC]/65"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign out of this device
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 space-y-3">
            <p className="text-xs leading-relaxed text-[#6A4C2A]">
              Enter your email to link this device&apos;s letters to your email
              with a one-tap Magic Link (no password needed).
            </p>

            {!isSupabaseConfigured && (
              <div className="rounded-xl border border-[#E5C989] bg-[#FFF8DF] px-3 py-2 text-[11px] text-[#7D5218]">
                Note: Add <code>NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
                <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> in{" "}
                <code>.env.local</code> after running{" "}
                <code>supabase/schema.sql</code> to enable live email backup.
              </div>
            )}

            <label className="block">
              <span className="text-[11px] font-medium uppercase tracking-wider text-[#7A6345]">
                Your Email Address
              </span>
              <div className="relative mt-1">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A683B]" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-[#D6A13C]/45 bg-[#FFFDF7] py-2.5 pl-9 pr-3 text-sm text-[#4C341A] focus:border-[#CE9A35] focus:outline-none"
                />
              </div>
            </label>

            {errorMsg && (
              <p className="text-xs font-medium text-[#9A4230]">{errorMsg}</p>
            )}

            {sentTo ? (
              <div className="rounded-xl border border-[#8CB374]/50 bg-[#EFF7E7] p-3 text-xs text-[#2E4F24]">
                <p className="font-semibold">Magic Link sent to {sentTo} ♡</p>
                <p className="mt-0.5 opacity-85">
                  Tap the link in your inbox—your letters from this device will
                  be claimed automatically.
                </p>
              </div>
            ) : (
              <button
                type="submit"
                disabled={sending}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#4C341A] px-5 py-2.5 text-xs font-medium text-[#FFF8E6] shadow-sm transition hover:bg-[#3A2712] disabled:opacity-60"
              >
                <Mail className="h-3.5 w-3.5" />
                {sending ? "Sending Magic Link..." : "Send Claim Magic Link ♡"}
              </button>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
