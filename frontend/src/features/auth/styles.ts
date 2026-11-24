import { tokens } from "../../shared/styles/tokens";

export const authPageSx = {
  display: "flex",
  justifyContent: "center",
  px: 2.5,
  py: "50px",
};

export const authCardSx = {
  width: "100%",
  maxWidth: 440,
  background: tokens.surface,
  border: `1px solid ${tokens.border}`,
  borderRadius: "16px",
  boxShadow: tokens.shadow,
  px: "30px",
  py: "34px",
};

export const authBrandRowSx = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 1.25,
  mb: 2.5,
};

export const authBrandMarkSx = {
  width: 30,
  height: 30,
  borderRadius: "9px",
  background: tokens.accent,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: 16,
};

export const authBrandTextSx = {
  fontFamily: tokens.display,
  fontWeight: 700,
  fontSize: "1.15rem",
};

export const authTitleSx = {
  fontFamily: tokens.display,
  fontWeight: 800,
  fontSize: "1.5rem",
  textAlign: "center",
};

export const authSubtitleSx = {
  textAlign: "center",
  color: tokens.textMuted,
  fontSize: ".9rem",
  mt: 1,
  mb: 3,
};

export const authFormSx = { display: "flex", flexDirection: "column", gap: 2 };

export const authSubmitSx = {
  width: "100%",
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

export const authSwitchSx = {
  textAlign: "center",
  fontSize: ".88rem",
  color: tokens.textMuted,
  mt: 2.5,
};
