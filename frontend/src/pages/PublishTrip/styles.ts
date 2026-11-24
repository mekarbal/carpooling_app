import { tokens } from "../../shared/styles/tokens";

export const publishLayoutSx = {
  display: "grid",
  gridTemplateColumns: { xs: "1fr", md: "1.3fr 1fr" },
  gap: 2.75,
  alignItems: "start",
  mt: 2.75,
};

export const previewLabelSx = {
  fontFamily: tokens.mono,
  fontSize: ".68rem",
  letterSpacing: ".04em",
  textTransform: "uppercase",
  color: tokens.textMuted,
  mb: 1.75,
};

export const previewCardSx = {
  border: `1px solid ${tokens.border}`,
  borderRadius: "12px",
  background: tokens.surface2,
  p: "16px",
};

export const previewRouteSx = {
  display: "flex",
  alignItems: "center",
  gap: 1,
  flexWrap: "wrap",
  fontFamily: tokens.display,
  fontWeight: 700,
  fontSize: "1.1rem",
};

export const previewMetaSx = {
  display: "flex",
  gap: 1.5,
  flexWrap: "wrap",
  mt: 1,
  fontSize: ".82rem",
  color: tokens.textMuted,
};

export const previewPriceSx = {
  fontFamily: tokens.mono,
  fontSize: "1.3rem",
  fontWeight: 700,
  mt: 1.5,
};

export const previewPriceUnitSx = {
  fontSize: ".72rem",
  color: tokens.textMuted,
  fontWeight: 400,
};

export const previewDescSx = {
  fontSize: ".84rem",
  color: tokens.textMuted,
  mt: 1.25,
};

export const formSubmitSx = {
  width: "100%",
  mt: 2.5,
  background: tokens.accent,
  color: tokens.onAccent,
  border: "none",
  borderRadius: "9px",
  fontFamily: tokens.body,
  fontWeight: 600,
  fontSize: ".95rem",
  py: "13px",
  cursor: "pointer",
  "&:disabled": { opacity: 0.6, cursor: "default" },
};
