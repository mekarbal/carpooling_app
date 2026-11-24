export const HOME_FEATURES = [
  { icon: "🧭", titleKey: "home.feature1Title", descKey: "home.feature1Desc" },
  { icon: "📣", titleKey: "home.feature2Title", descKey: "home.feature2Desc" },
  { icon: "💬", titleKey: "home.feature3Title", descKey: "home.feature3Desc" },
  { icon: "⭐", titleKey: "home.feature4Title", descKey: "home.feature4Desc" },
] as const;

export type SlideTint = "accent" | "teal" | "gold";

export interface HomeSlide {
  id: string;
  tint: SlideTint;
  eyebrowKey: string;
  titleKey: string;
  subtitleKey: string;
  chipKeys: readonly string[];
  primaryCta: { labelKey: string; to: string };
  secondaryCta: { labelKey: string; to: string };
}

export const HOME_SLIDES: readonly HomeSlide[] = [
  {
    id: "share",
    tint: "accent",
    eyebrowKey: "home.slides.share.eyebrow",
    titleKey: "home.slides.share.title",
    subtitleKey: "home.slides.share.subtitle",
    chipKeys: [
      "home.slides.share.chip1",
      "home.slides.share.chip2",
      "home.slides.share.chip3",
    ],
    primaryCta: { labelKey: "home.searchCta", to: "/recherche" },
    secondaryCta: { labelKey: "home.publishCta", to: "/publier" },
  },
  {
    id: "publish",
    tint: "teal",
    eyebrowKey: "home.slides.publish.eyebrow",
    titleKey: "home.slides.publish.title",
    subtitleKey: "home.slides.publish.subtitle",
    chipKeys: [
      "home.slides.publish.chip1",
      "home.slides.publish.chip2",
      "home.slides.publish.chip3",
    ],
    primaryCta: { labelKey: "home.publishCta", to: "/publier" },
    secondaryCta: {
      labelKey: "home.slides.publish.secondaryCta",
      to: "/mes-trajets",
    },
  },
  {
    id: "trust",
    tint: "gold",
    eyebrowKey: "home.slides.trust.eyebrow",
    titleKey: "home.slides.trust.title",
    subtitleKey: "home.slides.trust.subtitle",
    chipKeys: [
      "home.slides.trust.chip1",
      "home.slides.trust.chip2",
      "home.slides.trust.chip3",
    ],
    primaryCta: { labelKey: "home.searchCta", to: "/recherche" },
    secondaryCta: {
      labelKey: "home.slides.trust.secondaryCta",
      to: "/inscription",
    },
  },
] as const;

export const SLIDE_INTERVAL_MS = 6500;
