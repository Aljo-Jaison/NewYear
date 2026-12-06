"use client";

import { useState, useEffect } from "react";
import type { Recipient } from "@/data/recipients";
import { ambientPlayer } from "@/lib/ambientAudio";
import { CornerWatercolorClouds, DreamyHeader } from "./DreamyBackdrop";
import { EnvelopeOpener } from "./EnvelopeOpener";
import { ChapterMainMessage } from "./ChapterMainMessage";
import { ChapterScrapbook } from "./ChapterScrapbook";
import { ChapterLittleThings } from "./ChapterLittleThings";
import { ChapterHeroMemory } from "./ChapterHeroMemory";
import { ChapterLetter } from "./ChapterLetter";
import { ChapterClosing } from "./ChapterClosing";

interface KeepsakeExperienceProps {
  recipient: Recipient;
}

export function KeepsakeExperience({ recipient }: KeepsakeExperienceProps) {
  const [isOpened, setIsOpened] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    return () => {
      ambientPlayer.stop();
    };
  }, []);

  const handleStartTransition = () => {
    // Triggered synchronously inside tap/click gesture so mobile browsers allow audio playback
    ambientPlayer.start(recipient.musicUrl);
  };

  const handleOpen = () => {
    ambientPlayer.start(recipient.musicUrl);
    setIsOpened(true);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const handleToggleMute = () => {
    const muted = ambientPlayer.toggleMute();
    setIsMuted(muted);
  };

  const handleReplay = () => {
    ambientPlayer.stop();
    setIsMuted(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(() => {
      setIsOpened(false);
    }, 450);
  };

  return (
    <main className="watercolor-sky relative min-h-dvh w-full overflow-x-hidden">
      <div className="paper-grain pointer-events-none fixed left-0 top-0 z-0 h-[100lvh] w-full [transform:translate3d(0,0,0)]" />
      <CornerWatercolorClouds />

      <DreamyHeader
        isOpened={isOpened}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
      />

      {!isOpened ? (
        <EnvelopeOpener
          recipientName={recipient.name}
          greeting={recipient.chapter1.greeting}
          subtitle={recipient.chapter1.subtitle}
          buttonText={recipient.chapter1.buttonText}
          onStartTransition={handleStartTransition}
          onOpen={handleOpen}
        />
      ) : (
        <div className="relative z-10">
          <ChapterMainMessage
            lineBefore={recipient.chapter2.lineBefore}
            highlightWord={recipient.chapter2.highlightWord}
            lineAfter={recipient.chapter2.lineAfter}
          />

          <ChapterScrapbook
            heading={recipient.chapter3.heading}
            subheading={recipient.chapter3.subheading}
            polaroids={recipient.chapter3.polaroids}
          />

          <ChapterLittleThings
            heading={recipient.chapter4.heading}
            filmStrip={recipient.chapter4.filmStrip}
            filmStripAdjust={recipient.chapter4.filmStripAdjust}
            notes={recipient.chapter4.notes}
          />

          <ChapterHeroMemory
            heading={recipient.chapter5.heading}
            title={recipient.chapter5.title}
            photoSrc={recipient.chapter5.photoSrc}
            photoAdjust={recipient.chapter5.photoAdjust}
            photoCaption={recipient.chapter5.photoCaption}
            message={recipient.chapter5.message}
          />

          <ChapterLetter
            heading={recipient.chapter6.heading}
            paragraphs={recipient.chapter6.paragraphs}
            signature={recipient.chapter6.signature}
          />

          <ChapterClosing
            recipientName={recipient.name}
            senderName={recipient.senderName}
            heading={recipient.chapter7.heading}
            year={recipient.chapter7.year}
            subtext={recipient.chapter7.subtext}
            replyButtonText={recipient.chapter7.replyButtonText}
            whatsappNumber={recipient.whatsappNumber}
            whatsappPrefill={recipient.whatsappPrefill}
            highlightLine={`${recipient.chapter2.lineBefore} ${recipient.chapter2.highlightWord} ${recipient.chapter2.lineAfter}`}
            heroPhotoSrc={recipient.chapter5.photoSrc}
            onReplay={handleReplay}
          />
        </div>
      )}
    </main>
  );
}
