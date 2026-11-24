import { tokens } from "./tokens";

export const wrapSx = {
  maxWidth: 1180,
  margin: "0 auto",
  paddingInline: "20px",
  width: "100%",
};

export const panelSx = {
  background: tokens.surface,
  border: `1px solid ${tokens.border}`,
  borderRadius: "14px",
  padding: "22px",
  boxShadow: tokens.shadow,
};

export const eyebrowSx = {
  fontFamily: tokens.mono,
  fontSize: ".72rem",
  letterSpacing: ".1em",
  textTransform: "uppercase",
  color: tokens.accent,
  mb: 1,
};

export const pageHeadSx = { pt: "34px" };

export const pageTitleSx = {
  fontFamily: tokens.display,
  fontWeight: 800,
  fontSize: "1.9rem",
};

export const pageSubtitleSx = {
  color: tokens.textMuted,
  mt: 1,
  maxWidth: "56ch",
};

export const pageSx = { pb: "50px" };

export const panelTitleSx = {
  fontFamily: tokens.display,
  fontWeight: 700,
  fontSize: "1.05rem",
};

export const routeTitleSx = {
  display: "flex",
  alignItems: "center",
  gap: 1,
  flexWrap: "wrap",
  fontFamily: tokens.display,
  fontWeight: 700,
  fontSize: "1.02rem",
};

export const arrowSx = { color: tokens.accent };

export const metaRowSx = {
  display: "flex",
  gap: 1.5,
  flexWrap: "wrap",
  alignItems: "center",
  mt: 0.6,
  fontSize: ".82rem",
  color: tokens.textMuted,
};

export const primaryButtonSx = {
  background: tokens.accent,
  color: tokens.onAccent,
  border: "none",
  borderRadius: "9px",
  fontFamily: tokens.body,
  fontWeight: 600,
  fontSize: ".95rem",
  px: "20px",
  py: "13px",
  cursor: "pointer",
  "&:disabled": { opacity: 0.6, cursor: "default" },
};

export const miniButtonSx = {
  border: `1px solid ${tokens.border}`,
  background: tokens.surface2,
  color: tokens.text,
  fontFamily: tokens.body,
  fontSize: ".78rem",
  px: "12px",
  py: "8px",
  borderRadius: "8px",
  cursor: "pointer",
  whiteSpace: "nowrap",
  "&:disabled": { opacity: 0.5, cursor: "default" },
};

export const dangerButtonSx = {
  ...miniButtonSx,
  color: tokens.rose,
  borderColor: tokens.roseSoft,
};

export const confirmButtonSx = {
  ...miniButtonSx,
  background: tokens.teal,
  color: tokens.onTeal,
  borderColor: "transparent",
  fontWeight: 600,
};

export const linkButtonSx = {
  display: "inline-flex",
  alignItems: "center",
  gap: 0.75,
  background: "none",
  border: "none",
  color: tokens.textMuted,
  fontFamily: tokens.body,
  fontSize: ".86rem",
  cursor: "pointer",
  p: 0,
  "&:hover": { color: tokens.accent },
};

export const accentLinkSx = {
  color: tokens.accent,
  textDecoration: "none",
  fontWeight: 600,
};

const baseAlertSx = {
  border: "1px solid",
  borderRadius: "9px",
  px: "13px",
  py: "10px",
  fontSize: ".86rem",
};

export const errorAlertSx = {
  ...baseAlertSx,
  background: tokens.roseSoft,
  color: tokens.rose,
  borderColor: tokens.rose,
};

export const successAlertSx = {
  ...baseAlertSx,
  background: tokens.tealSoft,
  color: tokens.teal,
  borderColor: tokens.teal,
};

export const infoAlertSx = {
  ...baseAlertSx,
  background: tokens.surface2,
  color: tokens.textMuted,
  borderColor: tokens.border,
};

export const textareaSx = {
  display: "block",
  width: "100%",
  border: `1px solid ${tokens.border}`,
  borderRadius: "9px",
  px: "13px",
  py: "10px",
  background: tokens.surface2,
  color: tokens.text,
  fontFamily: tokens.body,
  fontSize: ".9rem",
  resize: "vertical",
  "&:focus": { outline: `2px solid ${tokens.accent}`, outlineOffset: 1 },
  "&::placeholder": { color: tokens.textMuted, opacity: 1 },
};

export const centeredSpinnerSx = {
  display: "flex",
  justifyContent: "center",
  py: 6,
};

export const mutedTextSx = { color: tokens.textMuted };

export const twoColumnGridSx = {
  display: "grid",
  gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
  gap: 2,
};
