import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const DEVICE_ID_KEY = "because_of_you_device_id_v1";
const DEVICE_COOKIE_NAME = "boy_device_id";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

export const isSupabaseConfigured = Boolean(
  SUPABASE_URL &&
    SUPABASE_ANON_KEY &&
    !SUPABASE_URL.includes("YOUR_PROJECT_ID")
);

function generateUuidV4(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

/** Persistent per-device creator ID saved in both localStorage and first-party cookie */
export function getOrCreateDeviceId(): string {
  if (typeof window === "undefined") return "";

  let existing = "";
  try {
    existing = window.localStorage.getItem(DEVICE_ID_KEY) ?? "";
  } catch {
    existing = "";
  }

  if (!existing && typeof document !== "undefined") {
    const match = document.cookie.match(
      new RegExp(`(?:^|; )${DEVICE_COOKIE_NAME}=([^;]*)`)
    );
    if (match?.[1]) existing = decodeURIComponent(match[1]);
  }

  const deviceId = existing || generateUuidV4();

  try {
    window.localStorage.setItem(DEVICE_ID_KEY, deviceId);
  } catch {
    // Ignore storage quota errors
  }

  if (typeof document !== "undefined") {
    const maxAge = 60 * 60 * 24 * 365 * 2; // 2 years
    document.cookie = `${DEVICE_COOKIE_NAME}=${encodeURIComponent(
      deviceId
    )}; path=/; max-age=${maxAge}; SameSite=Lax`;
  }

  return deviceId;
}

let browserClient: SupabaseClient | null = null;
let browserClientDeviceId = "";

/** Browser Supabase client tagged with persistent x-device-id header for RLS */
export function getSupabaseBrowserClient(): SupabaseClient | null {
  if (!isSupabaseConfigured || typeof window === "undefined") return null;

  const deviceId = getOrCreateDeviceId();
  if (!browserClient || browserClientDeviceId !== deviceId) {
    browserClientDeviceId = deviceId;
    browserClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      global: {
        headers: deviceId ? { "x-device-id": deviceId } : {},
      },
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    });
  }

  return browserClient;
}

/** Stateless server Supabase client for public published-letter SSR lookups */
export function getSupabaseServerClient(): SupabaseClient | null {
  if (!isSupabaseConfigured) return null;
  return createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}
