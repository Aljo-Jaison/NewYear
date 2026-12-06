// Smooth dual-deck crossfading audio player streaming directly from Cloudinary CDN
// Starts synchronously inside a user tap/click gesture for mobile browser compatibility.

export const DEFAULT_MUSIC_URL =
  "https://res.cloudinary.com/dtr7fawdq/video/upload/v1796493888/Harry_Styles_-_Coming_Up_Roses_Lyrics_-_AudioTrimmer.com_mdwa8w.mp3";

const TARGET_VOLUME = 0.65;
const CROSSFADE_SEC = 1.8;

class AmbientPlayer {
  private deckA: HTMLAudioElement | null = null;
  private deckB: HTMLAudioElement | null = null;
  private activeDeck: "A" | "B" = "A";
  private monitorTimer: number | null = null;
  private fadeTimer: number | null = null;
  private srcUrl = DEFAULT_MUSIC_URL;
  private playing = false;
  private muted = false;
  private crossfading = false;

  start(musicUrl?: string) {
    const src = musicUrl || DEFAULT_MUSIC_URL;
    if (this.playing && this.srcUrl === src) return;

    if (this.srcUrl !== src) {
      this.stop();
    }

    this.srcUrl = src;
    this.playing = true;
    this.muted = false;
    this.crossfading = false;
    this.activeDeck = "A";

    try {
      const a = new Audio(src);
      a.preload = "auto";
      a.volume = 0.02;
      this.deckA = a;

      const b = new Audio(src);
      b.preload = "auto";
      b.volume = 0;
      this.deckB = b;

      // Safety fallback if network buffering prevents pre-end crossfade trigger
      const attachEndedFallback = (from: HTMLAudioElement, to: HTMLAudioElement, targetName: "A" | "B") => {
        from.onended = () => {
          if (!this.playing || this.crossfading) return;
          to.currentTime = 0;
          to.volume = TARGET_VOLUME;
          to.muted = this.muted;
          this.activeDeck = targetName;
          void to.play().catch(() => {});
        };
      };
      attachEndedFallback(a, b, "B");
      attachEndedFallback(b, a, "A");

      void a
        .play()
        .then(() => {
          // Gentle initial swell-in over ~800ms
          let vol = 0.02;
          if (this.fadeTimer) clearInterval(this.fadeTimer);
          this.fadeTimer = window.setInterval(() => {
            if (!this.playing || this.muted || this.crossfading) {
              if (this.fadeTimer) clearInterval(this.fadeTimer);
              this.fadeTimer = null;
              return;
            }
            vol = Math.min(TARGET_VOLUME, vol + 0.06);
            if (this.deckA) this.deckA.volume = vol;
            if (vol >= TARGET_VOLUME && this.fadeTimer) {
              clearInterval(this.fadeTimer);
              this.fadeTimer = null;
            }
          }, 70);

          this.startCrossfadeMonitor();
        })
        .catch(() => {
          this.playing = false;
        });
    } catch {
      this.playing = false;
    }
  }

  private startCrossfadeMonitor() {
    if (this.monitorTimer) clearInterval(this.monitorTimer);
    this.monitorTimer = window.setInterval(() => {
      if (!this.playing || this.crossfading) return;
      const current = this.activeDeck === "A" ? this.deckA : this.deckB;
      const next = this.activeDeck === "A" ? this.deckB : this.deckA;
      if (!current || !next || !current.duration || Number.isNaN(current.duration)) {
        return;
      }

      const remaining = current.duration - current.currentTime;
      const fadeWindow = Math.min(CROSSFADE_SEC, current.duration * 0.25);

      if (remaining <= fadeWindow && remaining > 0.05) {
        this.performCrossfade(current, next, fadeWindow);
      }
    }, 100);
  }

  private performCrossfade(
    fromDeck: HTMLAudioElement,
    toDeck: HTMLAudioElement,
    durationSec: number
  ) {
    this.crossfading = true;
    toDeck.currentTime = 0;
    toDeck.volume = 0;
    toDeck.muted = this.muted;
    void toDeck.play().catch(() => {});

    const steps = Math.max(10, Math.round((durationSec * 1000) / 50));
    let step = 0;

    const timer = window.setInterval(() => {
      if (!this.playing) {
        clearInterval(timer);
        return;
      }
      step += 1;
      const progress = Math.min(1, step / steps);
      // Equal-power-like smooth curve
      fromDeck.volume = Math.max(0, TARGET_VOLUME * Math.cos(progress * (Math.PI / 2)));
      toDeck.volume = Math.min(TARGET_VOLUME, TARGET_VOLUME * Math.sin(progress * (Math.PI / 2)));

      if (progress >= 1) {
        clearInterval(timer);
        fromDeck.pause();
        fromDeck.currentTime = 0;
        this.activeDeck = this.activeDeck === "A" ? "B" : "A";
        this.crossfading = false;
      }
    }, 50);
  }

  toggleMute(): boolean {
    this.muted = !this.muted;
    if (this.deckA) this.deckA.muted = this.muted;
    if (this.deckB) this.deckB.muted = this.muted;
    return this.muted;
  }

  stop() {
    this.playing = false;
    this.crossfading = false;
    if (this.monitorTimer) {
      clearInterval(this.monitorTimer);
      this.monitorTimer = null;
    }
    if (this.fadeTimer) {
      clearInterval(this.fadeTimer);
      this.fadeTimer = null;
    }
    for (const deck of [this.deckA, this.deckB]) {
      if (deck) {
        deck.pause();
        deck.currentTime = 0;
      }
    }
    this.deckA = null;
    this.deckB = null;
  }
}

export const ambientPlayer = new AmbientPlayer();
