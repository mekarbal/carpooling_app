import { tokens } from "../../shared/styles/tokens";
import type { SlideTint } from "./constants";

const TINTS: Record<SlideTint, string> = {
  accent: tokens.accent,
  teal: tokens.teal,
  gold: tokens.gold,
};

export const tintColor = (tint: SlideTint) => TINTS[tint];

export const carouselSectionSx = {
  position: "relative",
  overflow: "hidden",
  background: tokens.heroGradient,
  color: tokens.textOnNavy,
  py: { xs: "40px", md: "58px" },
};

export function carouselGlowSx(tint: SlideTint) {
  return {
    position: "absolute",
    top: "-30%",
    right: { xs: "-40%", md: "-10%" },
    width: { xs: "520px", md: "620px" },
    height: { xs: "520px", md: "620px" },
    borderRadius: "50%",
    pointerEvents: "none",
    background: `radial-gradient(circle, ${tintColor(tint)}2E 0%, transparent 65%)`,
    transition: "background .6s ease",
  };
}

export const carouselViewportSx = {
  position: "relative",
  overflow: "hidden",
  touchAction: "pan-y",
};

export function carouselTrackSx(index: number, animated: boolean) {
  return {
    display: "flex",
    transform: `translateX(-${index * 100}%)`,
    transition: animated ? "transform .55s cubic-bezier(.4,0,.2,1)" : "none",
  };
}

export const slideSx = {
  flex: "0 0 100%",
  minWidth: 0,
  px: { xs: 0, md: "4px" },
};

export function slideEyebrowSx(tint: SlideTint) {
  return {
    fontFamily: tokens.mono,
    fontSize: ".74rem",
    letterSpacing: ".1em",
    textTransform: "uppercase",
    color: tintColor(tint),
    mb: 1.75,
  };
}

export const slideTitleSx = {
  fontFamily: tokens.display,
  fontWeight: 800,
  fontSize: { xs: "1.85rem", sm: "2.2rem", md: "2.6rem" },
  lineHeight: 1.12,
  letterSpacing: "-.015em",
  maxWidth: "18ch",
};

export const slideSubtitleSx = {
  color: tokens.textOnNavyMuted,
  maxWidth: "46ch",
  mt: 2,
  fontSize: { xs: ".98rem", md: "1.04rem" },
};

export const slideChipsSx = {
  display: "flex",
  gap: 1,
  flexWrap: "wrap",
  mt: 2.5,
};

export function slideChipSx(tint: SlideTint) {
  return {
    fontFamily: tokens.mono,
    fontSize: ".72rem",
    px: "11px",
    py: "5px",
    borderRadius: "999px",
    color: tintColor(tint),
    background: `${tintColor(tint)}1A`,
    border: `1px solid ${tintColor(tint)}40`,
    whiteSpace: "nowrap",
  };
}

export const slideCtasSx = {
  display: "flex",
  gap: 1.5,
  mt: 3.25,
  flexWrap: "wrap",
};

export function slidePrimaryCtaSx(tint: SlideTint) {
  return {
    background: tintColor(tint),
    color: tokens.onAccent,
    fontWeight: 600,
    fontSize: ".94rem",
    px: "20px",
    py: "12px",
    borderRadius: "9px",
    textDecoration: "none",
    display: "inline-flex",
    alignItems: "center",
    gap: 1,
    transition: "transform .15s ease, background .4s ease",
    "&:hover": { transform: "translateY(-1px)" },
  };
}

export const slideGhostCtaSx = {
  background: "rgba(255,255,255,.08)",
  border: "1px solid rgba(255,255,255,.22)",
  color: tokens.textOnNavy,
  fontWeight: 600,
  fontSize: ".94rem",
  px: "20px",
  py: "12px",
  borderRadius: "9px",
  textDecoration: "none",
  transition: "transform .15s ease, background .2s ease",
  "&:hover": {
    transform: "translateY(-1px)",
    background: "rgba(255,255,255,.14)",
  },
};

export const carouselControlsSx = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 2,
  mt: { xs: 3, md: 4 },
};

export const carouselDotsSx = { display: "flex", alignItems: "center", gap: 1 };

export function carouselDotSx(active: boolean, tint: SlideTint) {
  return {
    width: active ? 30 : 9,
    height: 9,
    p: 0,
    borderRadius: "999px",
    border: "none",
    cursor: "pointer",
    background: active ? tintColor(tint) : "rgba(255,255,255,.25)",
    transition: "width .35s ease, background .35s ease",
    "&:hover": {
      background: active ? tintColor(tint) : "rgba(255,255,255,.45)",
    },
  };
}

export const carouselArrowsSx = { display: "flex", gap: 1 };

export const carouselArrowSx = {
  width: 38,
  height: 38,
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "50%",
  border: "1px solid rgba(255,255,255,.22)",
  background: "rgba(255,255,255,.06)",
  color: tokens.textOnNavy,
  cursor: "pointer",
  fontSize: "1rem",
  lineHeight: 1,
  transition: "background .2s ease, border-color .2s ease",
  "&:hover": {
    background: "rgba(255,255,255,.14)",
    borderColor: "rgba(255,255,255,.4)",
  },
};

export const slideCounterSx = {
  fontFamily: tokens.mono,
  fontSize: ".74rem",
  color: tokens.textOnNavyMuted,
};

export const featuresSectionSx = { py: { xs: "36px", md: "48px" } };

export const featuresGridSx = {
  display: "grid",
  gridTemplateColumns: {
    xs: "1fr",
    sm: "repeat(2, 1fr)",
    md: "repeat(4, 1fr)",
  },
  gap: 2,
};

export const featureCardSx = {
  background: tokens.surface,
  border: `1px solid ${tokens.border}`,
  borderRadius: "14px",
  boxShadow: tokens.shadow,
  p: "20px",
};

export const featureIconSx = {
  width: 38,
  height: 38,
  borderRadius: "10px",
  background: tokens.accentSoft,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: 18,
  mb: 1.5,
};

export const featureTitleSx = {
  fontFamily: tokens.display,
  fontWeight: 700,
  fontSize: "1rem",
};

export const featureDescSx = {
  color: tokens.textMuted,
  fontSize: ".86rem",
  mt: 0.75,
};
