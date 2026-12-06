import type { User } from "@supabase/supabase-js";
import type { Recipient } from "@/data/recipients";
import {
  getOrCreateDeviceId,
  getSupabaseBrowserClient,
  getSupabaseServerClient,
  isSupabaseConfigured,
} from "./supabaseClient";

export type LetterStatus = "Published" | "Draft";

export const LETTER_RETENTION_DAYS = 30;

export interface StoredLetter {
  slug: string;
  status: LetterStatus;
  updatedAt: string;
  expiresAt?: string;
  ownerId?: string | null;
  ownerEmail?: string | null;
  recipient: Recipient;
}

interface SupabaseLetterRow {
  slug: string;
  device_id: string;
  owner_id: string | null;
  owner_email: string | null;
  status: LetterStatus;
  recipient_data: Recipient;
  updated_at: string;
  expires_at?: string;
}

const STORAGE_KEY = "because_of_you_letters_v2";
const LEGACY_STORAGE_KEY = "because_of_you_letters_v1";
const OG_STORAGE_KEY = "because_of_you_og_v1";

export function generateRandomSlug(length: number = 6): string {
  const chars = "abcdefghjkmnpqrstuvwxyz23456789";
  let out = "";
  for (let i = 0; i < length; i++) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

export function computeExpiresAt(fromDate = new Date()): string {
  return new Date(
    fromDate.getTime() + LETTER_RETENTION_DAYS * 24 * 60 * 60 * 1000
  ).toISOString();
}

export function getDaysRemaining(letter: Pick<StoredLetter, "updatedAt" | "expiresAt">): number {
  const expMs = letter.expiresAt
    ? new Date(letter.expiresAt).getTime()
    : new Date(letter.updatedAt).getTime() +
      LETTER_RETENTION_DAYS * 24 * 60 * 60 * 1000;
  const diffDays = Math.ceil((expMs - Date.now()) / (24 * 60 * 60 * 1000));
  return Math.max(0, diffDays);
}

function isNotExpired(letter: Pick<StoredLetter, "updatedAt" | "expiresAt">): boolean {
  const expMs = letter.expiresAt
    ? new Date(letter.expiresAt).getTime()
    : new Date(letter.updatedAt).getTime() +
      LETTER_RETENTION_DAYS * 24 * 60 * 60 * 1000;
  return expMs > Date.now();
}

function readLocalLetters(): StoredLetter[] {
  if (typeof window === "undefined") return [];
  try {
    // Only keep custom user-created letters on this device (presets Maya/Rohan stay hidden from public users)
    const raw =
      window.localStorage.getItem(STORAGE_KEY) ??
      window.localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as StoredLetter[];
    return parsed
      .filter((item) => item?.slug && item?.recipient && isNotExpired(item))
      .sort(
        (a, b) =>
          new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
      );
  } catch {
    return [];
  }
}

function writeLocalLetters(letters: StoredLetter[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(letters));
  } catch {
    // Ignore storage quota overflow
  }
}

export function loadStoredLetters(): StoredLetter[] {
  return readLocalLetters();
}

export function loadOgOverride(): Recipient | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(OG_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Recipient) : null;
  } catch {
    return null;
  }
}

export function saveOgOverride(recipient: Recipient): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(OG_STORAGE_KEY, JSON.stringify(recipient));
}

export function getClientLetterBySlug(slug: string): Recipient | null {
  const found = readLocalLetters().find((item) => item.slug === slug);
  return found?.recipient ?? null;
}

export function sanitizeImageUrl(url: string | undefined): string {
  if (!url || typeof url !== "string") return "/images/demo/hero-memory.svg";
  const trimmed = url.trim();
  if (
    trimmed.startsWith("/images/") ||
    trimmed.startsWith("https://") ||
    trimmed.startsWith("http://") ||
    /^data:image\/(jpeg|jpg|png|webp|svg\+xml);/i.test(trimmed)
  ) {
    return trimmed;
  }
  return "/images/demo/hero-memory.svg";
}

function sanitizeRecipientData(r: Recipient): Recipient {
  return {
    ...r,
    chapter3: {
      ...r.chapter3,
      polaroids: (r.chapter3?.polaroids ?? []).map((p) => ({
        ...p,
        src: sanitizeImageUrl(p.src),
      })),
    },
    chapter4: {
      ...r.chapter4,
      filmStrip: (r.chapter4?.filmStrip ?? []).map((src) =>
        sanitizeImageUrl(src)
      ),
    },
    chapter5: {
      ...r.chapter5,
      photoSrc: sanitizeImageUrl(r.chapter5?.photoSrc),
    },
  };
}

function mapRowToStoredLetter(row: SupabaseLetterRow): StoredLetter {
  return {
    slug: row.slug,
    status: row.status,
    updatedAt: row.updated_at,
    expiresAt: row.expires_at,
    ownerId: row.owner_id,
    ownerEmail: row.owner_email,
    recipient: sanitizeRecipientData({
      ...row.recipient_data,
      slug: row.slug,
    }),
  };
}

/** Sync creator's letters from Supabase (by device_id or claimed auth user) and merge with local cache */
export async function fetchCreatorLetters(
  user?: User | null
): Promise<StoredLetter[]> {
  const local = readLocalLetters();
  const client = getSupabaseBrowserClient();
  if (!client || !isSupabaseConfigured) return local;

  const deviceId = getOrCreateDeviceId();
  let query = client
    .from("letters")
    .select("*")
    .order("updated_at", { ascending: false });

  if (user?.id && deviceId) {
    query = query.or(`device_id.eq.${deviceId},owner_id.eq.${user.id}`);
  } else if (deviceId) {
    query = query.eq("device_id", deviceId);
  }

  const { data, error } = await query;
  if (error || !data) return local;

  const bySlug = new Map<string, StoredLetter>();
  for (const item of local) {
    bySlug.set(item.slug, item);
  }
  for (const row of data as SupabaseLetterRow[]) {
    bySlug.set(row.slug, mapRowToStoredLetter(row));
  }

  const merged = Array.from(bySlug.values()).sort(
    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  );
  writeLocalLetters(merged);
  return merged;
}

/** Save or update a letter locally AND persist to Supabase if configured */
export async function saveCreatorLetter(
  letter: StoredLetter,
  user?: User | null
): Promise<{ letters: StoredLetter[]; syncedCloud: boolean; error?: string }> {
  const now = new Date();
  const expiresAt = computeExpiresAt(now);
  const stampedLetter: StoredLetter = {
    ...letter,
    updatedAt: now.toISOString(),
    expiresAt,
  };

  const nextLocal = [
    stampedLetter,
    ...readLocalLetters().filter((item) => item.slug !== stampedLetter.slug),
  ];
  writeLocalLetters(nextLocal);

  const client = getSupabaseBrowserClient();
  if (!client || !isSupabaseConfigured) {
    return { letters: nextLocal, syncedCloud: false };
  }

  const deviceId = getOrCreateDeviceId();
  const payload = {
    slug: stampedLetter.slug,
    device_id: deviceId,
    owner_id: user?.id ?? stampedLetter.ownerId ?? null,
    owner_email: user?.email ?? stampedLetter.ownerEmail ?? null,
    status: stampedLetter.status,
    recipient_data: stampedLetter.recipient,
    updated_at: stampedLetter.updatedAt,
    expires_at: expiresAt,
  };

  const { error } = await client
    .from("letters")
    .upsert(payload, { onConflict: "slug" });

  if (error) {
    return { letters: nextLocal, syncedCloud: false, error: error.message };
  }

  const synced = await fetchCreatorLetters(user);
  return { letters: synced, syncedCloud: true };
}

/** Delete/remove a recipient letter locally AND from Supabase */
export async function deleteCreatorLetter(
  slug: string,
  _user?: User | null
): Promise<StoredLetter[]> {
  void _user;
  const nextLocal = readLocalLetters().filter((item) => item.slug !== slug);
  writeLocalLetters(nextLocal);

  const client = getSupabaseBrowserClient();
  if (client && isSupabaseConfigured) {
    await client.from("letters").delete().eq("slug", slug);
  }

  return nextLocal;
}

/** Claim all anonymous letters created on this device for the signed-in email user */
export async function claimAnonymousDeviceLetters(
  user: User
): Promise<{ claimed: number; letters: StoredLetter[] }> {
  const deviceId = getOrCreateDeviceId();
  const client = getSupabaseBrowserClient();

  // Tag local cached letters immediately with owner details
  const taggedLocal = readLocalLetters().map((item) => ({
    ...item,
    ownerId: item.ownerId ?? user.id,
    ownerEmail: item.ownerEmail ?? user.email ?? null,
  }));
  writeLocalLetters(taggedLocal);

  if (!client || !isSupabaseConfigured || !deviceId) {
    return { claimed: 0, letters: taggedLocal };
  }

  // Ensure any local-only drafts are pushed to cloud first before claiming
  for (const item of taggedLocal) {
    await client.from("letters").upsert(
      {
        slug: item.slug,
        device_id: deviceId,
        owner_id: user.id,
        owner_email: user.email ?? null,
        status: item.status,
        recipient_data: item.recipient,
        updated_at: item.updatedAt,
      },
      { onConflict: "slug" }
    );
  }

  const { data } = await client.rpc("claim_device_letters", {
    p_device_id: deviceId,
  });

  const letters = await fetchCreatorLetters(user);
  return { claimed: typeof data === "number" ? data : 0, letters };
}

/** Send passwordless Magic Link via Supabase Auth to claim & sync letters across devices */
export async function sendEmailClaimMagicLink(
  email: string
): Promise<{ ok: boolean; error?: string }> {
  const client = getSupabaseBrowserClient();
  if (!client || !isSupabaseConfigured) {
    return {
      ok: false,
      error: "Add Supabase keys in .env.local to enable Magic Link email backup.",
    };
  }

  const redirectTo =
    typeof window !== "undefined"
      ? `${window.location.origin}/create`
      : undefined;

  const { error } = await client.auth.signInWithOtp({
    email: email.trim(),
    options: {
      emailRedirectTo: redirectTo,
    },
  });

  if (error) return { ok: false, error: error.message };
  return { ok: true };
}

/** Server-side lookup of a published letter by random slug for cross-device SSR */
export async function fetchPublishedLetterServer(
  slug: string
): Promise<Recipient | null> {
  const client = getSupabaseServerClient();
  if (!client) return null;

  const { data: rpcData, error: rpcError } = await client.rpc(
    "get_published_letter",
    { p_slug: slug }
  );

  if (!rpcError && Array.isArray(rpcData) && rpcData[0]) {
    const row = rpcData[0] as { slug: string; recipient_data: Recipient };
    return sanitizeRecipientData({ ...row.recipient_data, slug: row.slug });
  }

  const { data, error } = await client
    .from("letters")
    .select("slug, recipient_data")
    .eq("slug", slug)
    .eq("status", "Published")
    .maybeSingle();

  if (error || !data) return null;
  const row = data as { slug: string; recipient_data: Recipient };
  return sanitizeRecipientData({ ...row.recipient_data, slug: row.slug });
}

/** Client-side lookup of a published letter by slug (when opening from any browser) */
export async function fetchPublishedLetterClient(
  slug: string
): Promise<Recipient | null> {
  const local = getClientLetterBySlug(slug);
  const client = getSupabaseBrowserClient();
  if (!client || !isSupabaseConfigured) {
    return local ? sanitizeRecipientData(local) : null;
  }

  const { data: rpcData, error: rpcError } = await client.rpc(
    "get_published_letter",
    { p_slug: slug }
  );

  if (!rpcError && Array.isArray(rpcData) && rpcData[0]) {
    const row = rpcData[0] as { slug: string; recipient_data: Recipient };
    return sanitizeRecipientData({ ...row.recipient_data, slug: row.slug });
  }

  const { data, error } = await client
    .from("letters")
    .select("slug, recipient_data")
    .eq("slug", slug)
    .maybeSingle();

  if (error || !data) return local ? sanitizeRecipientData(local) : null;
  const row = data as { slug: string; recipient_data: Recipient };
  return sanitizeRecipientData({ ...row.recipient_data, slug: row.slug });
}

/** Compress photo cleanly in browser and upload to Supabase Storage when configured */
export function compressAndUploadPhoto(
  file: File,
  onDone: (url: string) => void
): void {
  const reader = new FileReader();
  reader.onload = () => {
    const raw = typeof reader.result === "string" ? reader.result : "";
    if (!raw) return;

    const img = new Image();
    img.onload = async () => {
      const maxDim = 1100;
      const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
      const w = Math.max(1, Math.round(img.width * scale));
      const h = Math.max(1, Math.round(img.height * scale));
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        onDone(raw);
        return;
      }

      ctx.drawImage(img, 0, 0, w, h);
      const dataUrl = canvas.toDataURL("image/jpeg", 0.84);
      // Instant local preview first
      onDone(dataUrl);

      const client = getSupabaseBrowserClient();
      if (!client || !isSupabaseConfigured) return;

      canvas.toBlob(
        async (blob) => {
          if (!blob) return;
          const deviceId = getOrCreateDeviceId() || "anon";
          const filePath = `${deviceId}/${Date.now()}-${generateRandomSlug(5)}.jpg`;
          const { error } = await client.storage
            .from("keepsake-photos")
            .upload(filePath, blob, {
              contentType: "image/jpeg",
              upsert: false,
            });
          if (!error) {
            const { data } = client.storage
              .from("keepsake-photos")
              .getPublicUrl(filePath);
            if (data?.publicUrl) {
              onDone(data.publicUrl);
            }
          }
        },
        "image/jpeg",
        0.84
      );
    };
    img.onerror = () => onDone(raw);
    img.src = raw;
  };
  reader.readAsDataURL(file);
}
