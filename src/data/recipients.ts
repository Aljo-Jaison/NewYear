export interface ImageAdjust {
  x: number;
  y: number;
  zoom?: number;
}

export interface PolaroidMemory {
  id: string;
  src: string;
  caption?: string;
  rotation?: number;
  adjust?: ImageAdjust;
}

export type NoteIconType =
  | "coffee"
  | "film"
  | "heart"
  | "moon"
  | "music"
  | "camera"
  | "food"
  | "car"
  | "sparkles"
  | "sun"
  | "book"
  | "phone"
  | "plane"
  | "gift";

export interface StickyNote {
  id: string;
  icon: NoteIconType;
  text: string;
  hiddenMessage?: string;
}

export interface Recipient {
  slug: string;
  name: string;
  relationship: "friend" | "family" | "special";
  senderName: string;
  whatsappNumber?: string;
  whatsappPrefill: string;
  musicUrl?: string;
  chapter1: {
    greeting: string;
    subtitle: string;
    buttonText: string;
  };
  chapter2: {
    lineBefore: string;
    highlightWord: string;
    lineAfter: string;
  };
  chapter3: {
    heading: string;
    subheading: string;
    polaroids: PolaroidMemory[];
  };
  chapter4: {
    heading: string;
    filmStrip: string[];
    filmStripAdjust?: ImageAdjust[];
    notes: StickyNote[];
  };
  chapter5: {
    heading: string;
    title?: string;
    photoSrc: string;
    photoAdjust?: ImageAdjust;
    photoCaption: string;
    message: string;
  };
  chapter6: {
    heading: string;
    paragraphs: string[];
    signature: string;
  };
  chapter7: {
    heading: string;
    year: string;
    subtext: string;
    replyButtonText: string;
  };
}

export const RECIPIENTS: Record<string, Recipient> = {
  k8m2x: {
    slug: "k8m2x",
    name: "Maya",
    relationship: "friend",
    senderName: "Aljo",
    whatsappNumber: "",
    whatsappPrefill: "Hey Aljo! I just opened the Because of You letter — thank you so much ♡",
    chapter1: {
      greeting: "Hey, Maya.",
      subtitle: "I made a little something for you.",
      buttonText: "Tap to open ♡",
    },
    chapter2: {
      lineBefore: "This year was special because",
      highlightWord: "you",
      lineAfter: "were part of it.",
    },
    chapter3: {
      heading: "Little moments, big memories. ♡",
      subheading: "Some moments I wish I could live twice.",
      polaroids: [
        {
          id: "p1",
          src: "/images/demo/late-night.svg",
          caption: "late-night talks ♡",
          rotation: -5,
        },
        {
          id: "p2",
          src: "/images/demo/sunset.svg",
          caption: "sunset adventures ♡",
          rotation: 5,
        },
        {
          id: "p3",
          src: "/images/demo/food.svg",
          caption: "random café hops ♡",
          rotation: -4,
        },
        {
          id: "p4",
          src: "/images/demo/silly.svg",
          caption: "silly moments ♡",
          rotation: 4,
        },
      ],
    },
    chapter4: {
      heading: "It's the little things. ♡",
      filmStrip: [
        "/images/demo/film-1.svg",
        "/images/demo/film-2.svg",
        "/images/demo/film-3.svg",
      ],
      notes: [
        {
          id: "n1",
          icon: "coffee",
          text: "our random café hops",
          hiddenMessage: "Especially the rainy afternoon when we tried that tiny corner bakery.",
        },
        {
          id: "n2",
          icon: "film",
          text: "movie marathons",
          hiddenMessage: "Half-watching, half-talking through every single plot twist.",
        },
        {
          id: "n3",
          icon: "heart",
          text: 'the "just because" check-ins ♡',
          hiddenMessage: "You always seemed to text right on the days I needed it most.",
        },
        {
          id: "n4",
          icon: "moon",
          text: "and all the little in-betweens that made this year ours. ♡",
          hiddenMessage: "Thank you for making ordinary Tuesdays feel memorable.",
        },
      ],
    },
    chapter5: {
      heading: "A moment worth keeping ♡",
      title: "Thank you for being you.",
      photoSrc: "/images/demo/hero-memory.svg",
      photoCaption: "A moment worth keeping ♡",
      message: "More than you'll ever know.",
    },
    chapter6: {
      heading: "Before this year ends...",
      paragraphs: [
        "I just want to say thank you — for your constant presence, your kindness, your honesty, and for always making life feel a little lighter.",
        "Through all the highs, the low moments, and everything in between, I'm really glad I got to go through this year with you.",
        "You make the ordinary days more fun, the stressful days less heavy, and the good days so much brighter.",
        "In short, thank you for being you.",
      ],
      signature: "With love, Aljo ♡",
    },
    chapter7: {
      heading: "Here's to more memories. ♡",
      year: "2027",
      subtext: "I'm glad our stories crossed.",
      replyButtonText: "Send a little reply ♡",
    },
  },

  p4n7s: {
    slug: "p4n7s",
    name: "Rohan",
    relationship: "family",
    senderName: "Aljo",
    whatsappNumber: "",
    whatsappPrefill: "Just saw the 2026 keepsake you made — love you! ♡",
    chapter1: {
      greeting: "Hey, Rohan.",
      subtitle: "I put together a few favourite memories for you.",
      buttonText: "Tap to open ♡",
    },
    chapter2: {
      lineBefore: "This year was special because",
      highlightWord: "you",
      lineAfter: "had my back through it all.",
    },
    chapter3: {
      heading: "Little moments, big memories. ♡",
      subheading: "Snapshots I'm keeping close.",
      polaroids: [
        {
          id: "f1",
          src: "/images/demo/sunset.svg",
          caption: "evening walks ♡",
          rotation: -5,
        },
        {
          id: "f2",
          src: "/images/demo/food.svg",
          caption: "Sunday dinners ♡",
          rotation: 5,
        },
        {
          id: "f3",
          src: "/images/demo/silly.svg",
          caption: "no-filter laughs ♡",
          rotation: -4,
        },
        {
          id: "f4",
          src: "/images/demo/late-night.svg",
          caption: "late-night chai ♡",
          rotation: 4,
        },
      ],
    },
    chapter4: {
      heading: "It's the little things. ♡",
      filmStrip: [
        "/images/demo/film-1.svg",
        "/images/demo/film-2.svg",
        "/images/demo/film-3.svg",
      ],
      notes: [
        {
          id: "rn1",
          icon: "coffee",
          text: "morning tea & catch-ups",
          hiddenMessage: "Best way to start any weekend.",
        },
        {
          id: "rn2",
          icon: "sparkles",
          text: "always showing up",
          hiddenMessage: "Even when things got busy, you made time.",
        },
        {
          id: "rn3",
          icon: "heart",
          text: "quiet encouragement ♡",
          hiddenMessage: "You never make a big deal out of helping, and that means everything.",
        },
      ],
    },
    chapter5: {
      heading: "A moment I'm grateful for",
      title: "Thank you for being you.",
      photoSrc: "/images/demo/hero-memory.svg",
      photoCaption: "Same sky, good company.",
      message:
        "No matter how busy the year got, knowing you were in my corner made everything steadier.",
    },
    chapter6: {
      heading: "Before this year ends...",
      paragraphs: [
        "We don't always say this out loud, so I wanted to put it somewhere you could revisit whenever you want.",
        "Thank you for being steady, kind, and always ready with a laugh when things get hectic.",
        "I'm really grateful to share another year of memories with you.",
      ],
      signature: "Always, Aljo ♡",
    },
    chapter7: {
      heading: "Here's to more memories. ♡",
      year: "2027",
      subtext: "Wishing us an even brighter year ahead.",
      replyButtonText: "Send a little reply ♡",
    },
  },
};

export function getRecipientBySlug(slug: string): Recipient | null {
  return RECIPIENTS[slug] ?? null;
}

export function getAllRecipients(): Recipient[] {
  return Object.values(RECIPIENTS);
}

export const DEFAULT_HOME_RECIPIENT: Recipient = {
  ...RECIPIENTS.k8m2x,
  slug: "you",
  name: "you",
  chapter1: {
    greeting: "Hey, you.",
    subtitle: "I made a little something for you.",
    buttonText: "Tap to open ♡",
  },
};
