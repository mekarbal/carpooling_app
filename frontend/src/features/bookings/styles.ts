import { tokens } from "../../shared/styles/tokens";

export const bookPriceSx = {
  fontFamily: tokens.mono,
  fontSize: "1.8rem",
  fontWeight: 700,
  mb: 2,
};

export const bookPriceUnitSx = {
  fontSize: ".78rem",
  color: tokens.textMuted,
  fontWeight: 400,
};

export const stepperSx = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  background: tokens.surface2,
  border: `1px solid ${tokens.border}`,
  borderRadius: "10px",
  px: "14px",
  py: "10px",
  mb: 2,
};

export const stepperButtonSx = {
  width: 30,
  height: 30,
  borderRadius: "7px",
  border: `1px solid ${tokens.border}`,
  background: tokens.surface,
  color: tokens.text,
  fontSize: "1rem",
  cursor: "pointer",
  "&:disabled": { opacity: 0.4, cursor: "default" },
};

export const bookButtonSx = {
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

export const bookLinkSx = {
  display: "block",
  textAlign: "center",
  textDecoration: "none",
  background: tokens.accent,
  color: tokens.onAccent,
  borderRadius: "9px",
  fontFamily: tokens.body,
  fontWeight: 600,
  fontSize: ".95rem",
  py: "13px",
};

export const seatsLeftSx = {
  textAlign: "center",
  fontSize: ".78rem",
  color: tokens.textMuted,
  mt: 1.25,
};

export const passengerRowSx = {
  display: "grid",
  gridTemplateColumns: { xs: "auto 1fr", sm: "auto 1fr auto auto auto" },
  gap: 1.5,
  alignItems: "center",
  py: 1.25,
};

export const passengerBorderSx = {
  borderTop: `1px solid ${tokens.border}`,
  "&:first-of-type": { borderTop: "none" },
};

export const passengerNameSx = { display: "block", fontSize: ".86rem" };

export const passengerRatingSx = { fontSize: ".76rem", color: tokens.gold };

export const passengerSeatsSx = { fontSize: ".74rem", color: tokens.textMuted };
