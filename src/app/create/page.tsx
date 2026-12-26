"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { User } from "@supabase/supabase-js";
import {
  ArrowLeft,
  Check,
  Cloud,
  Copy,
  Dices,
  ExternalLink,
  Eye,
  ImagePlus,
  Save,
  Send,
} from "lucide-react";
import {
  DEFAULT_HOME_RECIPIENT,
  type ImageAdjust,
  type NoteIconType,
  type Recipient,
} from "@/data/recipients";
import { CHAPTER2_PRESETS, LETTER_TEMPLATES } from "@/data/templates";
import {
  NOTE_ICON_OPTIONS,
  NOTE_MAX_CHARS,
  NoteIcon,
} from "@/components/ChapterLittleThings";
import {
  LETTER_HEADING_MAX_CHARS,
  LETTER_MAX_WORDS,
  clampLetterTextWords,
  countLetterWords,
} from "@/components/ChapterLetter";
import {
  DashboardShell,
  type DashboardTab,
} from "@/components/dashboard/DashboardShell";
import {
  DashboardHome,
  type RecentLetterSummary,
} from "@/components/dashboard/DashboardHome";
import { LettersManagerView } from "@/components/dashboard/LettersManagerView";
import {
  LiveScreenPreview,
  type PhotoSlotTarget,
  type PreviewScreenId,
} from "@/components/dashboard/LiveScreenPreview";
import {
  claimAnonymousDeviceLetters,
  compressAndUploadPhoto,
  deleteCreatorLetter,
  fetchCreatorLetters,
  generateRandomSlug,
  loadOgOverride,
  loadStoredLetters,
  saveCreatorLetter,
  saveOgOverride,
  type StoredLetter,
} from "@/lib/lettersStore";
import {
  getOrCreateDeviceId,
  getSupabaseBrowserClient,
} from "@/lib/supabaseClient";
import { EmailClaimModal } from "@/components/dashboard/EmailClaimModal";
import { KeepsakeExperience } from "@/components/KeepsakeExperience";

export default function CreatePage() {
  const [previewMode, setPreviewMode] = useState(false);
  const [activeTab, setActiveTab] = useState<DashboardTab>("create");
  const [isEditingLetter, setIsEditingLetter] = useState(false);
  const [previewScreen, setPreviewScreen] = useState<PreviewScreenId>(1);
  const [selectedSlot, setSelectedSlot] = useState<PhotoSlotTarget>({
    kind: "polaroid",
    index: 0,
  });

  const [letters, setLetters] = useState<StoredLetter[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [claimModalOpen, setClaimModalOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [editingSlug, setEditingSlug] = useState<string>(() =>
    generateRandomSlug()
  );
  const [editingStatus, setEditingStatus] = useState<
    "Draft" | "Published" | null
  >(null);
  const [isEditingOg, setIsEditingOg] = useState(false);
  const [publishedUrl, setPublishedUrl] = useState<string | null>(null);
  const [copiedMagic, setCopiedMagic] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState<string | null>(null);
  const saveSuccessTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearSaveSuccess = () => {
    if (saveSuccessTimerRef.current) {
      clearTimeout(saveSuccessTimerRef.current);
      saveSuccessTimerRef.current = null;
    }
    setSaveSuccess(null);
  };

  const showSaveSuccess = (message: string) => {
    if (saveSuccessTimerRef.current) {
      clearTimeout(saveSuccessTimerRef.current);
    }
    setSaveSuccess(message);
    saveSuccessTimerRef.current = setTimeout(() => {
      setSaveSuccess(null);
      saveSuccessTimerRef.current = null;
    }, 4500);
  };

  useEffect(() => {
    return () => {
      if (saveSuccessTimerRef.current) {
        clearTimeout(saveSuccessTimerRef.current);
      }
    };
  }, []);

  // Single keepsake form state
  const [recipientName, setRecipientName] = useState("Maya");
  const [senderName, setSenderName] = useState("Aljo");
  const [ch2PresetId, setCh2PresetId] = useState<string>("classic");
  const [ch2Sentence, setCh2Sentence] = useState(
    "This year was special because you were part of it."
  );
  const [ch2HighlightIndex, setCh2HighlightIndex] = useState<number>(4);
  const [letterHeading, setLetterHeading] = useState(
    LETTER_TEMPLATES[0].heading
  );
  const [letterText, setLetterText] = useState(
    clampLetterTextWords(LETTER_TEMPLATES[0].paragraphs.join("\n\n"))
  );
  const [polaroids, setPolaroids] = useState(
    DEFAULT_HOME_RECIPIENT.chapter3.polaroids.map((p) => ({ ...p }))
  );
  const [filmStrip, setFilmStrip] = useState<string[]>([
    ...DEFAULT_HOME_RECIPIENT.chapter4.filmStrip,
  ]);
  const [filmStripAdjust, setFilmStripAdjust] = useState<ImageAdjust[]>([
    { x: 50, y: 50, zoom: 1 },
    { x: 50, y: 50, zoom: 1 },
    { x: 50, y: 50, zoom: 1 },
  ]);
  const [notes, setNotes] = useState(
    DEFAULT_HOME_RECIPIENT.chapter4.notes.map((n) => ({ ...n }))
  );
  const [heroPhoto, setHeroPhoto] = useState(
    DEFAULT_HOME_RECIPIENT.chapter5.photoSrc
  );
  const [heroAdjust, setHeroAdjust] = useState<ImageAdjust>({
    x: 50,
    y: 50,
    zoom: 1,
  });
  const [heroTitle, setHeroTitle] = useState(
    DEFAULT_HOME_RECIPIENT.chapter5.title ?? "Thank you for being you."
  );
  const [heroCaption, setHeroCaption] = useState(
    DEFAULT_HOME_RECIPIENT.chapter5.photoCaption
  );
  const [heroMessage, setHeroMessage] = useState(
    DEFAULT_HOME_RECIPIENT.chapter5.message
  );

  useEffect(() => {
    getOrCreateDeviceId();
    setLetters(loadStoredLetters());

    const client = getSupabaseBrowserClient();
    if (!client) return;

    let mounted = true;
    client.auth.getUser().then(async ({ data }) => {
      const authUser = data.user ?? null;
      if (!mounted) return;
      setUser(authUser);
      if (authUser) {
        const res = await claimAnonymousDeviceLetters(authUser);
        if (mounted) setLetters(res.letters);
      } else {
        const fetched = await fetchCreatorLetters(null);
        if (mounted) setLetters(fetched);
      }
    });

    const { data: sub } = client.auth.onAuthStateChange(
      async (_event, session) => {
        const authUser = session?.user ?? null;
        if (!mounted) return;
        setUser(authUser);
        if (authUser) {
          const res = await claimAnonymousDeviceLetters(authUser);
          if (mounted) setLetters(res.letters);
        } else {
          const fetched = await fetchCreatorLetters(null);
          if (mounted) setLetters(fetched);
        }
      }
    );

    return () => {
      mounted = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  const handlePhotoUpload = (
    file: File | undefined,
    screenToShow: PreviewScreenId,
    onUrl: (url: string) => void
  ) => {
    if (!file) return;
    setPreviewScreen(screenToShow);
    compressAndUploadPhoto(file, onUrl);
  };

  const applyCh2Preset = (id: string) => {
    setCh2PresetId(id);
    setPreviewScreen(2);
    const preset = CHAPTER2_PRESETS.find((p) => p.id === id);
    if (!preset) return;
    const full = [preset.lineBefore, preset.highlightWord, preset.lineAfter]
      .filter(Boolean)
      .join(" ");
    setCh2Sentence(full);
    const words = full.trim().split(/\s+/);
    const beforeCount = preset.lineBefore
      ? preset.lineBefore.trim().split(/\s+/).length
      : 0;
    setCh2HighlightIndex(Math.min(beforeCount, Math.max(0, words.length - 1)));
  };

  const ch2Words = ch2Sentence.trim().split(/\s+/).filter(Boolean);
  const safeHighlightIdx = Math.min(
    ch2HighlightIndex,
    Math.max(0, ch2Words.length - 1)
  );
  const activePreset = CHAPTER2_PRESETS.find((p) => p.id === ch2PresetId);

  const ch2Data =
    ch2PresetId !== "custom" && activePreset
      ? {
          lineBefore: activePreset.lineBefore,
          highlightWord: activePreset.highlightWord,
          lineAfter: activePreset.lineAfter,
        }
      : {
          lineBefore: ch2Words.slice(0, safeHighlightIdx).join(" "),
          highlightWord: ch2Words[safeHighlightIdx] ?? "you",
          lineAfter: ch2Words.slice(safeHighlightIdx + 1).join(" "),
        };

  const cleanName = recipientName.trim() || "you";
  const cleanSender = senderName.trim() || "Me";

  const customRecipient: Recipient = {
    ...DEFAULT_HOME_RECIPIENT,
    slug: editingSlug,
    name: cleanName,
    relationship: "friend",
    senderName: cleanSender,
    whatsappPrefill: `Hey ${cleanSender}! I just opened the Because of You letter — thank you so much ♡`,
    chapter1: {
      greeting: `Hey, ${cleanName}.`,
      subtitle: "I made a little something for you.",
      buttonText: "Tap to open ♡",
    },
    chapter2: ch2Data,
    chapter3: {
      ...DEFAULT_HOME_RECIPIENT.chapter3,
      polaroids,
    },
    chapter4: {
      ...DEFAULT_HOME_RECIPIENT.chapter4,
      filmStrip,
      filmStripAdjust,
      notes,
    },
    chapter5: {
      ...DEFAULT_HOME_RECIPIENT.chapter5,
      title: heroTitle,
      photoSrc: heroPhoto,
      photoAdjust: heroAdjust,
      photoCaption: heroCaption,
      message: heroMessage,
    },
    chapter6: {
      heading: letterHeading,
      paragraphs: clampLetterTextWords(letterText)
        .split(/\n{2,}/)
        .map((p) => p.trim())
        .filter(Boolean),
      signature: `With love, ${cleanSender} ♡`,
    },
  };

  const resetForNewLetter = () => {
    clearSaveSuccess();
    setIsEditingOg(false);
    setEditingStatus(null);
    setEditingSlug(generateRandomSlug());
    setPublishedUrl(null);
    setRecipientName("");
    setSenderName("Aljo");
    applyCh2Preset("classic");
    setLetterHeading(LETTER_TEMPLATES[0].heading);
    setLetterText(
      clampLetterTextWords(LETTER_TEMPLATES[0].paragraphs.join("\n\n"))
    );
    setPolaroids(
      DEFAULT_HOME_RECIPIENT.chapter3.polaroids.map((p) => ({ ...p }))
    );
    setFilmStrip([...DEFAULT_HOME_RECIPIENT.chapter4.filmStrip]);
    setFilmStripAdjust([
      { x: 50, y: 50, zoom: 1 },
      { x: 50, y: 50, zoom: 1 },
      { x: 50, y: 50, zoom: 1 },
    ]);
    setNotes(DEFAULT_HOME_RECIPIENT.chapter4.notes.map((n) => ({ ...n })));
    setHeroPhoto(DEFAULT_HOME_RECIPIENT.chapter5.photoSrc);
    setHeroAdjust({ x: 50, y: 50, zoom: 1 });
    setHeroTitle(
      DEFAULT_HOME_RECIPIENT.chapter5.title ?? "Thank you for being you."
    );
    setHeroCaption(DEFAULT_HOME_RECIPIENT.chapter5.photoCaption);
    setHeroMessage(DEFAULT_HOME_RECIPIENT.chapter5.message);
    setPreviewScreen(1);
    setActiveTab("create");
    setIsEditingLetter(true);
  };

  const populateFormFromRecipient = (r: Recipient) => {
    setRecipientName(r.name);
    setSenderName(r.senderName);
    setCh2PresetId("custom");
    const fullCh2 = [
      r.chapter2.lineBefore,
      r.chapter2.highlightWord,
      r.chapter2.lineAfter,
    ]
      .filter(Boolean)
      .join(" ");
    setCh2Sentence(fullCh2);
    setCh2HighlightIndex(
      r.chapter2.lineBefore ? r.chapter2.lineBefore.trim().split(/\s+/).length : 0
    );
    setLetterHeading(r.chapter6.heading);
    setLetterText(clampLetterTextWords(r.chapter6.paragraphs.join("\n\n")));
    setPolaroids(r.chapter3.polaroids.map((p) => ({ ...p })));
    setFilmStrip([...r.chapter4.filmStrip]);
    setFilmStripAdjust(
      r.chapter4.filmStripAdjust?.map((a) => ({ ...a })) ?? [
        { x: 50, y: 50, zoom: 1 },
        { x: 50, y: 50, zoom: 1 },
        { x: 50, y: 50, zoom: 1 },
      ]
    );
    setNotes(r.chapter4.notes.map((n) => ({ ...n })));
    setHeroPhoto(r.chapter5.photoSrc);
    setHeroAdjust(r.chapter5.photoAdjust ?? { x: 50, y: 50, zoom: 1 });
    setHeroTitle(r.chapter5.title ?? "Thank you for being you.");
    setHeroCaption(r.chapter5.photoCaption);
    setHeroMessage(r.chapter5.message);
    setPreviewScreen(1);
    setActiveTab("create");
    setIsEditingLetter(true);
  };

  const loadIntoEditor = (letter: StoredLetter, asDuplicate = false) => {
    clearSaveSuccess();
    setIsEditingOg(false);
    setEditingStatus(asDuplicate ? null : letter.status);
    setEditingSlug(asDuplicate ? generateRandomSlug() : letter.slug);
    setPublishedUrl(asDuplicate ? null : `/to/${letter.slug}`);
    populateFormFromRecipient(
      asDuplicate
        ? { ...letter.recipient, name: `${letter.recipient.name} Copy` }
        : letter.recipient
    );
  };

  const handleEditById = (id: string) => {
    if (id === "og-you") {
      clearSaveSuccess();
      setIsEditingOg(true);
      setEditingStatus("Published");
      setEditingSlug("you");
      setPublishedUrl("/");
      const currentOg = loadOgOverride() ?? DEFAULT_HOME_RECIPIENT;
      populateFormFromRecipient(currentOg);
      return;
    }
    const found = letters.find((l) => l.slug === id);
    if (found) loadIntoEditor(found, false);
  };

  const handleSaveLetter = async (status: "Published" | "Draft") => {
    if (isSaving) return;
    if (isEditingOg) {
      saveOgOverride({ ...customRecipient, slug: "you" });
      setEditingStatus("Published");
      setPublishedUrl("/");
      showSaveSuccess("Saved & updated! Your OG keepsake (/) is live.");
      return;
    }
    const wasPublished = editingStatus === "Published";
    setIsSaving(true);
    try {
      const res = await saveCreatorLetter(
        {
          slug: editingSlug,
          status,
          updatedAt: new Date().toISOString(),
          ownerId: user?.id ?? null,
          ownerEmail: user?.email ?? null,
          recipient: customRecipient,
        },
        user
      );
      setLetters(res.letters);
      setEditingStatus(status);
      setPublishedUrl(`/to/${editingSlug}`);
      if (status === "Draft") {
        showSaveSuccess(
          wasPublished ? "Moved to draft and saved." : "Draft saved!"
        );
      } else {
        showSaveSuccess(
          wasPublished
            ? "Saved & updated! Your live keepsake has been updated."
            : "Published! Your magic link is ready."
        );
      }
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteLetter = async (slug: string) => {
    const next = await deleteCreatorLetter(slug, user);
    setLetters(next);
  };

  const handleSignOut = async () => {
    const client = getSupabaseBrowserClient();
    if (client) {
      await client.auth.signOut();
    }
    setUser(null);
    setClaimModalOpen(false);
    const remaining = await fetchCreatorLetters(null);
    setLetters(remaining);
  };

  const handleCopyPublishedUrl = async () => {
    if (!publishedUrl) return;
    try {
      await navigator.clipboard.writeText(
        `${window.location.origin}${publishedUrl}`
      );
      setCopiedMagic(true);
      setTimeout(() => setCopiedMagic(false), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  const recentLetters: RecentLetterSummary[] = letters.slice(0, 4).map((item) => ({
    id: item.slug,
    title: `For ${item.recipient.name} ♡`,
    subtitle: `/to/${item.slug} · ${item.recipient.chapter6.heading}`,
    href: `/to/${item.slug}`,
    status: item.status,
    thumbSrc:
      item.recipient.chapter5.photoSrc || "/images/demo/hero-memory.svg",
    deletable: true,
  }));

  if (previewMode) {
    return (
      <div className="relative">
        <button
          type="button"
          onClick={() => setPreviewMode(false)}
          className="fixed bottom-5 left-5 z-50 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D6A13C]/50 bg-[#FFF8E6]/90 px-4 py-2 text-xs font-medium text-[#4C341A] shadow-md backdrop-blur-sm transition hover:bg-[#FFF8E6]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to editor
        </button>
        <KeepsakeExperience recipient={customRecipient} />
      </div>
    );
  }

  const headerMeta: Record<DashboardTab, { title: string; subtitle: string }> =
    {
      create: isEditingLetter
        ? {
            title: "Create Your Letter",
            subtitle:
              "Every edit & photo slot updates your live preview automatically.",
          }
        : {
            title: "Create Your Letter",
            subtitle: "Turn your thoughts into a personalised experience.",
          },
      letters: {
        title: "My Letters",
        subtitle: "Manage, edit, and share all your created keepsake links.",
      },
      recipients: {
        title: "Recipients",
        subtitle: "View or remove recipients and access their magic links.",
      },
    };

  return (
    <DashboardShell
      activeTab={activeTab}
      onSelectTab={(tab) => {
        setActiveTab(tab);
        if (tab !== "create") {
          setIsEditingLetter(false);
        }
      }}
      title={headerMeta[activeTab].title}
      subtitle={headerMeta[activeTab].subtitle}
      headerRightExtra={
        <div className="flex flex-wrap items-center gap-2">
          {activeTab === "create" && isEditingLetter && (
            <button
              type="button"
              onClick={() => setIsEditingLetter(false)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D6A13C]/40 bg-[#FFF8E6]/85 px-3 py-1.5 text-xs font-medium text-[#4C341A] transition hover:bg-[#FFEDAC]/70"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Dashboard
            </button>
          )}
          <button
            type="button"
            onClick={() => setClaimModalOpen(true)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#CE9A35]/45 bg-[#FFFDF7] px-3.5 py-1.5 text-xs font-medium text-[#4C341A] shadow-xs transition hover:bg-[#FFEDAC]/70"
          >
            <Cloud className="h-3.5 w-3.5 text-[#9B6D21]" />
            <span>{user?.email ? user.email : "Save Across Devices"}</span>
          </button>
        </div>
      }
    >
      {activeTab === "create" && !isEditingLetter && (
        <DashboardHome
          recentLetters={recentLetters}
          onCreateNew={resetForNewLetter}
          onEditLetter={handleEditById}
          onViewAllLetters={() => setActiveTab("letters")}
          onDeleteLetter={handleDeleteLetter}
        />
      )}

      {(activeTab === "letters" || activeTab === "recipients") && (
        <LettersManagerView
          mode={activeTab}
          letters={letters}
          onCreateNew={resetForNewLetter}
          onEditLetter={(letter) => loadIntoEditor(letter, false)}
          onDuplicateLetter={(letter) => loadIntoEditor(letter, true)}
          onDeleteLetter={handleDeleteLetter}
        />
      )}

      {activeTab === "create" && isEditingLetter && (
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Left Builder Controls */}
          <div className="space-y-6 lg:col-span-7">
            {/* 1. Recipient & Sender (Screen 01) */}
            <section className="rounded-2xl border border-[#E5C989]/75 bg-[#FFF9E8]/95 p-5 shadow-[0_6px_18px_rgba(76,52,26,0.05)] sm:p-6">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-editorial text-xl font-semibold text-[#4C341A]">
                  1. Recipient &amp; Opening
                </h2>
                <span className="rounded-full bg-[#FBE6B4] px-2.5 py-0.5 text-[11px] font-medium text-[#4C341A]">
                  Screen 01
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-xs font-medium uppercase tracking-wider text-[#7A6345]">
                    Recipient&apos;s Name
                  </span>
                  <input
                    type="text"
                    value={recipientName}
                    onFocus={() => setPreviewScreen(1)}
                    onChange={(e) => {
                      setPreviewScreen(1);
                      setRecipientName(e.target.value);
                    }}
                    placeholder="e.g. Maya"
                    className="mt-1.5 w-full rounded-xl border border-[#D6A13C]/40 bg-[#FFFDF7] px-3.5 py-2.5 text-sm text-[#4C341A] focus:border-[#CE9A35] focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="text-xs font-medium uppercase tracking-wider text-[#7A6345]">
                    Your Name (Signature)
                  </span>
                  <input
                    type="text"
                    value={senderName}
                    onFocus={() => setPreviewScreen(1)}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="e.g. Aljo"
                    className="mt-1.5 w-full rounded-xl border border-[#D6A13C]/40 bg-[#FFFDF7] px-3.5 py-2.5 text-sm text-[#4C341A] focus:border-[#CE9A35] focus:outline-none"
                  />
                </label>
              </div>
            </section>

            {/* 2. Opening Statement (Screen 02) */}
            <section className="rounded-2xl border border-[#E5C989]/75 bg-[#FFF9E8]/95 p-5 shadow-[0_6px_18px_rgba(76,52,26,0.05)] sm:p-6">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="font-editorial text-xl font-semibold text-[#4C341A]">
                  2. Opening Statement
                </h2>
                <span className="rounded-full bg-[#FBE6B4] px-2.5 py-0.5 text-[11px] font-medium text-[#4C341A]">
                  Screen 02
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {CHAPTER2_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => applyCh2Preset(preset.id)}
                    className={`cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition ${
                      ch2PresetId === preset.id
                        ? "bg-[#4C341A] text-[#FFF8E6]"
                        : "border border-[#D6A13C]/40 bg-[#FFFDF7] text-[#4C341A] hover:bg-[#FFEDAC]/60"
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              <input
                type="text"
                value={ch2Sentence}
                onFocus={() => setPreviewScreen(2)}
                onChange={(e) => {
                  setPreviewScreen(2);
                  setCh2PresetId("custom");
                  setCh2Sentence(e.target.value);
                }}
                placeholder="Write your opening sentence..."
                className="mt-3 w-full rounded-xl border border-[#D6A13C]/40 bg-[#FFFDF7] px-3.5 py-2.5 text-sm text-[#4C341A] focus:border-[#CE9A35] focus:outline-none"
              />

              {ch2Words.length > 0 && (
                <div className="mt-2.5">
                  <span className="text-[11px] text-[#7A6345]">
                    Tap a word to encircle it in gold:
                  </span>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {ch2Words.map((word, idx) => {
                      const isSelected =
                        ch2PresetId === "custom"
                          ? idx === safeHighlightIdx
                          : word.toLowerCase() ===
                              ch2Data.highlightWord.split(" ")[0].toLowerCase() &&
                            idx >=
                              (ch2Data.lineBefore
                                ? ch2Data.lineBefore.split(" ").length
                                : 0);
                      return (
                        <button
                          key={`${word}-${idx}`}
                          type="button"
                          onClick={() => {
                            setPreviewScreen(2);
                            setCh2PresetId("custom");
                            setCh2HighlightIndex(idx);
                          }}
                          className={`cursor-pointer rounded-full px-3 py-1 text-xs transition ${
                            isSelected
                              ? "border-2 border-[#CE9A35] bg-[#FFEDAC] font-semibold text-[#4C341A]"
                              : "border border-[#D6A13C]/30 bg-white/75 text-[#6A4C2A] hover:bg-[#FFF8E6]"
                          }`}
                        >
                          {word}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </section>

            {/* 3. Scrapbook Polaroids (Screen 03) */}
            <section className="rounded-2xl border border-[#E5C989]/75 bg-[#FFF9E8]/95 p-5 shadow-[0_6px_18px_rgba(76,52,26,0.05)] sm:p-6">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="font-editorial text-xl font-semibold text-[#4C341A]">
                  3. Scrapbook Polaroids (4 Slots)
                </h2>
                <span className="rounded-full bg-[#FBE6B4] px-2.5 py-0.5 text-[11px] font-medium text-[#4C341A]">
                  Screen 03
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {polaroids.slice(0, 4).map((item, idx) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-3 rounded-xl border border-[#D6A13C]/35 bg-[#FFFDF7] p-2.5"
                  >
                    <label className="relative h-14 w-14 shrink-0 cursor-pointer overflow-hidden rounded-lg bg-[#F5E0B5]">
                      <img
                        src={item.src}
                        alt={item.caption || `Polaroid ${idx + 1}`}
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute inset-0 flex items-center justify-center bg-[#4C341A]/35 opacity-0 transition hover:opacity-100">
                        <ImagePlus className="h-4 w-4 text-white" />
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          handlePhotoUpload(e.target.files?.[0], 3, (url) => {
                            setSelectedSlot({ kind: "polaroid", index: idx });
                            setPolaroids((prev) =>
                              prev.map((p, i) =>
                                i === idx
                                  ? {
                                      ...p,
                                      src: url,
                                      adjust: { x: 50, y: 50, zoom: 1 },
                                    }
                                  : p
                              )
                            );
                          })
                        }
                      />
                    </label>
                    <div className="flex-1">
                      <p className="mb-1 text-[10px] font-medium uppercase tracking-wider text-[#8A683B]">
                        Slot {idx + 1}
                      </p>
                      <input
                        type="text"
                        value={item.caption ?? ""}
                        onFocus={() => setPreviewScreen(3)}
                        placeholder="Optional tag..."
                        onChange={(e) => {
                          setPreviewScreen(3);
                          setPolaroids((prev) =>
                            prev.map((p, i) =>
                              i === idx ? { ...p, caption: e.target.value } : p
                            )
                          );
                        }}
                        className="w-full rounded-lg border border-[#D6A13C]/30 bg-[#FFF9E8]/70 px-2.5 py-1.5 text-xs text-[#4C341A] focus:border-[#CE9A35] focus:outline-none"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 4. Film Strip & Little Things Notes (Screen 04) */}
            <section className="rounded-2xl border border-[#E5C989]/75 bg-[#FFF9E8]/95 p-5 shadow-[0_6px_18px_rgba(76,52,26,0.05)] sm:p-6">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="font-editorial text-xl font-semibold text-[#4C341A]">
                  4. Film Strip &amp; Little Things
                </h2>
                <span className="rounded-full bg-[#FBE6B4] px-2.5 py-0.5 text-[11px] font-medium text-[#4C341A]">
                  Screen 04
                </span>
              </div>

              <div>
                <span className="block text-xs font-medium uppercase tracking-wider text-[#7A6345]">
                  Film Strip Frames (3 Photos)
                </span>
                <div className="mt-2 grid grid-cols-3 gap-2.5">
                  {filmStrip.map((src, idx) => (
                    <label
                      key={idx}
                      className="relative h-20 cursor-pointer overflow-hidden rounded-lg border border-[#4C341A]/35 bg-[#463423]"
                    >
                      <img
                        src={src}
                        alt={`Film frame ${idx + 1}`}
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute inset-0 flex items-center justify-center bg-[#4C341A]/40 opacity-0 transition hover:opacity-100">
                        <ImagePlus className="h-4 w-4 text-white" />
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          handlePhotoUpload(e.target.files?.[0], 4, (url) => {
                            setSelectedSlot({ kind: "film", index: idx });
                            setFilmStrip((prev) =>
                              prev.map((f, i) => (i === idx ? url : f))
                            );
                            setFilmStripAdjust((prev) =>
                              prev.map((a, i) =>
                                i === idx ? { x: 50, y: 50, zoom: 1 } : a
                              )
                            );
                          })
                        }
                      />
                    </label>
                  ))}
                </div>
              </div>

              <div className="mt-4">
                <span className="block text-xs font-medium uppercase tracking-wider text-[#7A6345]">
                  Little Things Notes &amp; Icons
                </span>
                <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {notes.slice(0, 4).map((note, idx) => (
                    <div
                      key={note.id}
                      className="flex items-center gap-2.5 rounded-xl border border-[#D6A13C]/35 bg-[#FFFDF7] p-2.5"
                    >
                      <div className="flex shrink-0 flex-col items-center gap-1">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#FDEAB8]/70 p-1.5">
                          <NoteIcon icon={note.icon} className="h-6 w-6" />
                        </div>
                        <select
                          aria-label={`Illustration for note ${idx + 1}`}
                          value={note.icon}
                          onFocus={() => setPreviewScreen(4)}
                          onChange={(e) => {
                            setPreviewScreen(4);
                            const icon = e.target.value as NoteIconType;
                            setNotes((prev) =>
                              prev.map((n, i) =>
                                i === idx ? { ...n, icon } : n
                              )
                            );
                          }}
                          className="max-w-[74px] cursor-pointer rounded border border-[#D6A13C]/30 bg-white px-1 py-0.5 text-[10px] text-[#4C341A] focus:outline-none"
                        >
                          {NOTE_ICON_OPTIONS.map((opt) => (
                            <option key={opt.id} value={opt.id}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="flex flex-1 flex-col gap-1">
                        <input
                          type="text"
                          maxLength={NOTE_MAX_CHARS}
                          value={note.text}
                          onFocus={() => setPreviewScreen(4)}
                          onChange={(e) => {
                            setPreviewScreen(4);
                            setNotes((prev) =>
                              prev.map((n, i) =>
                                i === idx
                                  ? {
                                      ...n,
                                      text: e.target.value.slice(
                                        0,
                                        NOTE_MAX_CHARS
                                      ),
                                    }
                                  : n
                              )
                            );
                          }}
                          placeholder={`Note ${idx + 1}...`}
                          className="w-full rounded-lg border border-[#D6A13C]/30 bg-[#FFF9E8]/70 px-2.5 py-2 text-xs text-[#4C341A] focus:border-[#CE9A35] focus:outline-none"
                        />
                        <span className="self-end text-[10px] text-[#8A6D43]">
                          {note.text.length}/{NOTE_MAX_CHARS}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 5. Favourite Memory Highlight (Screen 05) */}
            <section className="rounded-2xl border border-[#E5C989]/75 bg-[#FFF9E8]/95 p-5 shadow-[0_6px_18px_rgba(76,52,26,0.05)] sm:p-6">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="font-editorial text-xl font-semibold text-[#4C341A]">
                  5. Favourite Memory
                </h2>
                <span className="rounded-full bg-[#FBE6B4] px-2.5 py-0.5 text-[11px] font-medium text-[#4C341A]">
                  Screen 05
                </span>
              </div>

              <div className="flex items-start gap-3.5">
                <label className="relative h-24 w-24 shrink-0 cursor-pointer overflow-hidden rounded-xl border border-[#D6A13C]/40 bg-[#F5E0B5]">
                  <img
                    src={heroPhoto}
                    alt="Hero memory"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-[#4C341A]/35 opacity-0 transition hover:opacity-100">
                    <ImagePlus className="h-5 w-5 text-white" />
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      handlePhotoUpload(e.target.files?.[0], 5, (url) => {
                        setSelectedSlot({ kind: "hero" });
                        setHeroPhoto(url);
                        setHeroAdjust({ x: 50, y: 50, zoom: 1 });
                      })
                    }
                  />
                </label>

                <div className="flex flex-1 flex-col gap-2">
                  <input
                    type="text"
                    value={heroTitle}
                    onFocus={() => setPreviewScreen(5)}
                    onChange={(e) => {
                      setPreviewScreen(5);
                      setHeroTitle(e.target.value);
                    }}
                    placeholder="Title (e.g. Thank you for being you.)"
                    className="w-full rounded-lg border border-[#D6A13C]/35 bg-[#FFFDF7] px-3 py-2 text-xs text-[#4C341A] focus:border-[#CE9A35] focus:outline-none"
                  />
                  <input
                    type="text"
                    value={heroCaption}
                    onFocus={() => setPreviewScreen(5)}
                    onChange={(e) => {
                      setPreviewScreen(5);
                      setHeroCaption(e.target.value);
                    }}
                    placeholder="Photo tag (e.g. A moment worth keeping ♡)"
                    className="w-full rounded-lg border border-[#D6A13C]/35 bg-[#FFFDF7] px-3 py-2 text-xs text-[#4C341A] focus:border-[#CE9A35] focus:outline-none"
                  />
                  <input
                    type="text"
                    value={heroMessage}
                    onFocus={() => setPreviewScreen(5)}
                    onChange={(e) => {
                      setPreviewScreen(5);
                      setHeroMessage(e.target.value);
                    }}
                    placeholder="Sub-caption (e.g. More than you'll ever know.)"
                    className="w-full rounded-lg border border-[#D6A13C]/35 bg-[#FFFDF7] px-3 py-2 text-xs text-[#4C341A] focus:border-[#CE9A35] focus:outline-none"
                  />
                </div>
              </div>
            </section>

            {/* 6. Write Your Letter (Screen 06) */}
            <section className="rounded-2xl border border-[#E5C989]/75 bg-[#FFF9E8]/95 p-5 shadow-[0_6px_18px_rgba(76,52,26,0.05)] sm:p-6">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="font-editorial text-xl font-semibold text-[#4C341A]">
                  6. Letter Content
                </h2>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-medium text-[#7A6345]">
                    {countLetterWords(letterText)} / {LETTER_MAX_WORDS} words
                  </span>
                  <span className="rounded-full bg-[#FBE6B4] px-2.5 py-0.5 text-[11px] font-medium text-[#4C341A]">
                    Screen 06
                  </span>
                </div>
              </div>

              <label className="block">
                <div className="mb-1 flex items-center justify-between text-[11px] text-[#7A6345]">
                  <span>Heading</span>
                  <span>
                    {letterHeading.length}/{LETTER_HEADING_MAX_CHARS}
                  </span>
                </div>
                <input
                  type="text"
                  maxLength={LETTER_HEADING_MAX_CHARS}
                  value={letterHeading}
                  onFocus={() => setPreviewScreen(6)}
                  onChange={(e) => {
                    setPreviewScreen(6);
                    setLetterHeading(
                      e.target.value.slice(0, LETTER_HEADING_MAX_CHARS)
                    );
                  }}
                  placeholder="Before this year ends..."
                  className="w-full rounded-xl border border-[#D6A13C]/40 bg-[#FFFDF7] px-3.5 py-2.5 text-sm text-[#4C341A] focus:border-[#CE9A35] focus:outline-none"
                />
              </label>

              <textarea
                rows={6}
                value={letterText}
                onFocus={() => setPreviewScreen(6)}
                onChange={(e) => {
                  setPreviewScreen(6);
                  setLetterText(clampLetterTextWords(e.target.value));
                }}
                placeholder="Write your personal letter here (max 95 words, separate paragraphs with a blank line)..."
                className="mt-3 w-full rounded-xl border border-[#D6A13C]/40 bg-[#FFFDF7] p-3.5 text-sm leading-relaxed text-[#4C341A] focus:border-[#CE9A35] focus:outline-none"
              />
            </section>

            {/* 7. Random Magic Link & Publish / Update Published */}
            <section className="rounded-2xl border border-[#CE9A35]/60 bg-gradient-to-br from-[#FFF9E8] to-[#FCEBC0] p-5 shadow-[0_8px_24px_rgba(76,52,26,0.08)] sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-editorial text-xl font-semibold text-[#4C341A]">
                  {isEditingOg
                    ? "7. Update OG Keepsake (/)"
                    : editingStatus === "Published"
                      ? "7. Update Published Magic Link"
                      : "7. Magic Link & Publish"}
                </h2>
                {editingStatus === "Published" && (
                  <span className="rounded-full bg-[#DFECCE] px-2.5 py-0.5 text-[11px] font-medium text-[#35592B]">
                    Live
                  </span>
                )}
              </div>
              <p className="mt-1 text-xs text-[#6A4C2A]">
                {isEditingOg
                  ? "Edits saved here update your main OG letter directly."
                  : editingStatus === "Published"
                    ? "Your edits update the live keepsake URL directly and refresh its 30-day window."
                    : "Generate a random link for this keepsake website—no signup required. Letters auto-delete after 30 days."}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2 rounded-xl border border-[#D6A13C]/40 bg-[#FFFDF7] px-3.5 py-2.5">
                <span className="text-xs font-medium text-[#7A6345]">
                  {isEditingOg ? "/" : `/to/${editingSlug}`}
                </span>
                {!isEditingOg && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingSlug(generateRandomSlug());
                      setEditingStatus(null);
                      setPublishedUrl(null);
                    }}
                    className="ml-auto inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#D6A13C]/40 bg-[#FFF9E8] px-2.5 py-1 text-[11px] font-medium text-[#4C341A] transition hover:bg-[#FFEDAC]"
                  >
                    <Dices className="h-3 w-3" />
                    New Random Code
                  </button>
                )}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                {!isEditingOg && (
                  <button
                    type="button"
                    disabled={isSaving}
                    onClick={() => handleSaveLetter("Draft")}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#CE9A35]/50 bg-[#FFFDF7] px-4 py-2 text-xs font-medium text-[#4C341A] transition hover:bg-[#FFEDAC]/65 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Save className="h-3.5 w-3.5" />
                    {editingStatus === "Published" ? "Move to Draft" : "Save Draft"}
                  </button>
                )}

                <button
                  type="button"
                  disabled={isSaving}
                  onClick={() => handleSaveLetter("Published")}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#4C341A] px-5 py-2 text-xs font-medium text-[#FFF8E6] shadow-sm transition hover:bg-[#3A2712] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send className="h-3.5 w-3.5" />
                  {isSaving
                    ? "Saving..."
                    : isEditingOg
                      ? "Save OG Letter"
                      : editingStatus === "Published"
                        ? "Save & Update Published"
                        : "Publish Magic Link"}
                </button>

                <button
                  type="button"
                  onClick={() => setPreviewMode(true)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D6A13C]/40 bg-[#FFF8E6] px-4 py-2 text-xs font-medium text-[#4C341A] transition hover:bg-[#FFEDAC]"
                >
                  <Eye className="h-3.5 w-3.5" />
                  Full Experience
                </button>
              </div>

              {saveSuccess && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-3 flex items-center gap-2 rounded-xl border border-[#6F9E55]/60 bg-[#E6F4DC] px-3.5 py-2.5 text-xs font-medium text-[#24471A] shadow-xs"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#35592B] text-white">
                    <Check className="h-3 w-3" />
                  </span>
                  <span>{saveSuccess}</span>
                </div>
              )}

              {publishedUrl && (
                <div className="mt-4 space-y-2 rounded-xl border border-[#8CB374]/50 bg-[#EFF7E7] px-4 py-3 text-xs text-[#2E4F24]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="flex items-center gap-1.5 font-medium">
                      <Check className="h-4 w-4" />
                      Saved! Magic link ready:{" "}
                      <span className="font-mono underline">{publishedUrl}</span>
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleCopyPublishedUrl}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-white px-3 py-1 text-[11px] font-medium text-[#2E4F24] shadow-xs"
                      >
                        <Copy className="h-3 w-3" />
                        {copiedMagic ? "Copied!" : "Copy"}
                      </button>
                      <Link
                        href={publishedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full bg-[#35592B] px-3 py-1 text-[11px] font-medium text-white"
                      >
                        Open
                        <ExternalLink className="h-3 w-3" />
                      </Link>
                    </div>
                  </div>
                  {!user && (
                    <p className="text-[11px] text-[#35592B]/90">
                      Remembered on this device.{" "}
                      <button
                        type="button"
                        onClick={() => setClaimModalOpen(true)}
                        className="cursor-pointer font-semibold underline hover:text-[#233E1C]"
                      >
                        Claim with your email
                      </button>{" "}
                      to edit or recover from any phone or computer.
                    </p>
                  )}
                </div>
              )}
            </section>
          </div>

          {/* Right Column: Live Sticky Interactive Screen Preview */}
          <div className="lg:sticky lg:top-6 lg:col-span-5">
            <LiveScreenPreview
              recipient={customRecipient}
              activeScreen={previewScreen}
              onSelectScreen={(num) => {
                setPreviewScreen(num);
                if (num === 3) setSelectedSlot({ kind: "polaroid", index: 0 });
                if (num === 4) setSelectedSlot({ kind: "film", index: 0 });
                if (num === 5) setSelectedSlot({ kind: "hero" });
              }}
              onOpenFullPreview={() => setPreviewMode(true)}
              selectedSlot={selectedSlot}
              onSelectSlot={setSelectedSlot}
              onAdjustPolaroid={(idx, nextAdjust) => {
                setPolaroids((prev) =>
                  prev.map((p, i) =>
                    i === idx ? { ...p, adjust: nextAdjust } : p
                  )
                );
              }}
              onAdjustFilm={(idx, nextAdjust) => {
                setFilmStripAdjust((prev) =>
                  prev.map((a, i) => (i === idx ? nextAdjust : a))
                );
              }}
              onAdjustHero={setHeroAdjust}
            />
          </div>
        </div>
      )}
      <EmailClaimModal
        open={claimModalOpen}
        onClose={() => setClaimModalOpen(false)}
        user={user}
        letterCount={letters.length}
        onSignOut={handleSignOut}
      />
    </DashboardShell>
  );
}
