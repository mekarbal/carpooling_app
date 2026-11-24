import type { CSSObject } from "@mui/material/styles";
import { tokens } from "../shared/styles/tokens";

export const navSx = { background: tokens.navy, color: tokens.textOnNavy };

export const navInnerSx = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 2,
  py: "14px",
};

export const brandSx = {
  display: "flex",
  alignItems: "center",
  gap: 1.25,
  textDecoration: "none",
  color: "#fff",
};

export const brandMarkSx = {
  width: 30,
  height: 30,
  borderRadius: "9px",
  background: tokens.accent,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: 16,
  flexShrink: 0,
};

export const brandTextSx = {
  fontFamily: tokens.display,
  fontWeight: 700,
  fontSize: "1.18rem",
  letterSpacing: "-.01em",
};

export const navLinksSx = { display: { xs: "none", md: "flex" }, gap: 2.75 };

export const navRightSx = {
  display: { xs: "none", md: "flex" },
  alignItems: "center",
  gap: 1.5,
};

export const navMobileSx = {
  display: { xs: "flex", md: "none" },
  alignItems: "center",
  gap: 0.5,
};

export const burgerSx = {
  width: 40,
  height: 40,
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "9px",
  border: "1px solid rgba(255,255,255,.22)",
  background: "rgba(255,255,255,.06)",
  color: tokens.textOnNavy,
  cursor: "pointer",
  "&:hover": { background: "rgba(255,255,255,.14)" },
};

export const drawerPaperSx = {
  width: 282,
  background: tokens.navyDeep,
  color: tokens.textOnNavy,
  borderLeft: `1px solid ${tokens.border}`,
  backgroundImage: "none",
};

export const drawerHeaderSx = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  px: "18px",
  py: "14px",
  borderBottom: `1px solid ${tokens.border}`,
};

export const drawerBodySx = {
  display: "flex",
  flexDirection: "column",
  px: "18px",
  py: "16px",
  gap: 0.5,
};

export const drawerLinkSx: CSSObject = {
  color: tokens.textOnNavyMuted,
  textDecoration: "none",
  fontFamily: tokens.body,
  fontSize: ".96rem",
  py: "11px",
  px: "12px",
  borderRadius: "9px",
  textAlign: "left",
  background: "none",
  border: "none",
  cursor: "pointer",
  width: "100%",
  "&:hover": { background: "rgba(255,255,255,.07)", color: "#fff" },
  "&.active": {
    color: "#fff",
    fontWeight: 600,
    background: "rgba(255,255,255,.07)",
  },
};

export const drawerSectionLabelSx = {
  fontFamily: tokens.mono,
  fontSize: ".66rem",
  letterSpacing: ".1em",
  textTransform: "uppercase",
  color: tokens.textMuted,
  px: "12px",
  mt: 1.5,
  mb: 0.5,
};

export const drawerDividerSx = {
  height: "1px",
  background: tokens.border,
  my: 1.25,
};

export const drawerCtaSx = {
  display: "block",
  textAlign: "center",
  background: tokens.accent,
  color: tokens.onAccent,
  fontWeight: 600,
  fontSize: ".92rem",
  py: "12px",
  borderRadius: "9px",
  textDecoration: "none",
  mt: 0.5,
};

export const drawerFooterSx = {
  display: "flex",
  justifyContent: "center",
  px: "18px",
  pb: "20px",
  mt: "auto",
};

export const navLinkStyle: CSSObject = {
  color: tokens.textOnNavyMuted,
  textDecoration: "none",
  whiteSpace: "nowrap",
  fontSize: ".92rem",
  "&:hover": { color: "#fff" },
  "&.active": { color: "#fff", fontWeight: 600 },
};

export const navGhostStyle: CSSObject = {
  background: "none",
  border: "none",
  color: tokens.textOnNavyMuted,
  fontSize: ".92rem",
  fontFamily: tokens.body,
  cursor: "pointer",
  padding: 4,
  whiteSpace: "nowrap",
  "&:hover": { color: "#fff" },
};

export const navCtaSx = {
  background: tokens.accent,
  color: tokens.onAccent,
  fontWeight: 600,
  fontSize: ".88rem",
  px: "16px",
  py: "9px",
  borderRadius: "8px",
  textDecoration: "none",
  whiteSpace: "nowrap",
};

export const languageSwitcherSx = {
  "& .MuiToggleButton-root": {
    color: tokens.textOnNavyMuted,
    borderColor: "rgba(255,255,255,.22)",
    fontFamily: tokens.mono,
    fontSize: ".7rem",
    px: 1.1,
    py: 0.3,
    "&.Mui-selected": {
      color: tokens.onAccent,
      background: tokens.accent,
      "&:hover": { background: tokens.accent },
    },
  },
};

export const footerSx = {
  borderTop: `1px solid ${tokens.border}`,
  mt: "auto",
  color: tokens.textMuted,
  fontSize: ".8rem",
};

export const footerInnerSx = {
  display: "flex",
  justifyContent: "space-between",
  flexWrap: "wrap",
  gap: 1.25,
  pt: "22px",
  pb: "40px",
};

export const appShellSx = {
  minHeight: "100vh",
  display: "flex",
  flexDirection: "column",
};

export const appMainSx = { flex: 1 };
