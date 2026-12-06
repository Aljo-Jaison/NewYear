export interface Chapter2Preset {
  id: string;
  label: string;
  lineBefore: string;
  highlightWord: string;
  lineAfter: string;
}

export const CHAPTER2_PRESETS: Chapter2Preset[] = [
  {
    id: "classic",
    label: "Classic",
    lineBefore: "This year was special because",
    highlightWord: "you",
    lineAfter: "were part of it.",
  },
  {
    id: "poetic",
    label: "Warm & Poetic",
    lineBefore: "Even the ordinary days felt brighter because",
    highlightWord: "you",
    lineAfter: "were in them.",
  },
  {
    id: "gratitude",
    label: "Gratitude",
    lineBefore: "Looking back at 2026, my favourite part was",
    highlightWord: "having you",
    lineAfter: "in my corner.",
  },
  {
    id: "short",
    label: "Short & Emotional",
    lineBefore: "Every good memory this year somehow leads back to",
    highlightWord: "you",
    lineAfter: "",
  },
  {
    id: "family",
    label: "For Family",
    lineBefore: "Everything this year felt steadier because",
    highlightWord: "you",
    lineAfter: "always showed up.",
  },
];

export interface LetterTemplate {
  id: string;
  label: string;
  relationship: "friend" | "family" | "special";
  heading: string;
  paragraphs: string[];
  signaturePrefix: string;
}

export const LETTER_TEMPLATES: LetterTemplate[] = [
  {
    id: "friend",
    label: "Close Friend",
    relationship: "friend",
    heading: "Before this year ends...",
    paragraphs: [
      "I just want to say thank you — for your constant presence, your kindness, your honesty, and for always making life feel a little lighter.",
      "Through all the highs, the low moments, and everything in between, I'm really glad I got to go through this year with you.",
      "You make the ordinary days more fun, the stressful days less heavy, and the good days so much brighter.",
      "In short, thank you for being you.",
    ],
    signaturePrefix: "With love,",
  },
  {
    id: "family",
    label: "Family / Sibling",
    relationship: "family",
    heading: "Before this year ends...",
    paragraphs: [
      "We don't always say this out loud, so I wanted to put it somewhere you could open whenever you want.",
      "Thank you for always having my back, for every quiet encouragement, and for making home feel like the safest place to return to.",
      "No matter how busy life gets, knowing you're in my corner makes everything steadier.",
    ],
    signaturePrefix: "Always,",
  },
  {
    id: "special",
    label: "Someone Special",
    relationship: "special",
    heading: "Before this year ends...",
    paragraphs: [
      "If I had to pick one thing I'm most grateful for this year, it's all the quiet little moments we shared when nobody else was watching.",
      "Thank you for the late-night talks, the unhurried walks, and the way you make even the smallest days feel worth remembering.",
      "I'm really glad our paths crossed — here's to many more chapters together.",
    ],
    signaturePrefix: "Yours,",
  },
];
