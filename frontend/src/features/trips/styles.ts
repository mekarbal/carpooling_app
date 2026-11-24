import { tokens } from "../../shared/styles/tokens";

export const tripCardSx = {
  display: "grid",
  gridTemplateColumns: { xs: "1fr", md: "auto 1fr auto" },
  gap: 2.5,
  alignItems: "center",
  background: tokens.surface,
  border: `1px solid ${tokens.border}`,
  borderRadius: "14px",
  boxShadow: tokens.shadow,
  p: "18px",
  textDecoration: "none",
  color: "inherit",
  transition: "transform .15s ease",
  "&:hover": { transform: "translateY(-2px)" },
};

export const driverCellSx = {
  display: "flex",
  alignItems: "center",
  gap: 1.5,
  minWidth: 170,
};

export const driverNameSx = { fontSize: ".92rem", fontWeight: 600 };

export const citiesSx = {
  display: "flex",
  alignItems: "center",
  gap: 1.25,
  flexWrap: "wrap",
  fontFamily: tokens.display,
  fontWeight: 600,
  fontSize: "1.02rem",
};

export const tripMetaSx = {
  display: "flex",
  gap: 1.75,
  alignItems: "center",
  flexWrap: "wrap",
  mt: 0.75,
  fontSize: ".8rem",
  color: tokens.textMuted,
};

export const priceColSx = {
  display: "flex",
  flexDirection: { xs: "row", md: "column" },
  alignItems: { xs: "center", md: "flex-end" },
  justifyContent: "space-between",
  gap: 1,
};

export const priceSx = {
  fontFamily: tokens.mono,
  fontSize: "1.3rem",
  fontWeight: 600,
};

export const priceUnitSx = {
  fontSize: ".72rem",
  color: tokens.textMuted,
  fontWeight: 400,
};

export const seeTripSx = {
  background: tokens.surface2,
  border: `1px solid ${tokens.border}`,
  borderRadius: "9px",
  px: "14px",
  py: "7px",
  fontSize: ".82rem",
  fontWeight: 600,
};

export const routeHeroSx = {
  background: tokens.heroGradient,
  color: tokens.textOnNavy,
  borderRadius: "16px",
  p: "28px",
  mt: 1.75,
  mb: 3,
};

export const routeStatusSx = {
  fontFamily: tokens.mono,
  fontSize: ".72rem",
  letterSpacing: ".08em",
  textTransform: "uppercase",
  color: tokens.accent,
  mb: 1.25,
};

export const routeLineSx = {
  display: "flex",
  alignItems: "center",
  gap: 1.75,
  flexWrap: "wrap",
  fontFamily: tokens.display,
  fontWeight: 700,
  fontSize: { xs: "1.3rem", md: "1.6rem" },
};

export const routeConnectorSx = {
  flex: 1,
  minWidth: 100,
  maxWidth: 260,
  height: 14,
};

export const routeSubSx = {
  display: "flex",
  gap: 3,
  mt: 1.75,
  flexWrap: "wrap",
  fontSize: ".9rem",
  color: tokens.textOnNavyMuted,
};

export const driverRowSx = { display: "flex", alignItems: "center", gap: 1.75 };

export const driverTitleSx = { fontSize: "1.02rem", fontWeight: 600 };

export const driverStarsSx = { color: tokens.gold, fontSize: ".85rem" };

export const vehicleChipSx = {
  mt: 1.5,
  display: "inline-flex",
  alignItems: "center",
  gap: 1,
  background: tokens.surface2,
  border: `1px solid ${tokens.border}`,
  borderRadius: "999px",
  px: "12px",
  py: "6px",
  fontSize: ".82rem",
  color: tokens.textMuted,
};

export const tripBlockSx = {
  background: tokens.surface,
  border: `1px solid ${tokens.border}`,
  borderRadius: "14px",
  boxShadow: tokens.shadow,
  overflow: "hidden",
};

export const tripHeaderSx = {
  display: "grid",
  gridTemplateColumns: { xs: "1fr", md: "auto 1fr auto auto" },
  gap: 2,
  alignItems: "center",
  width: "100%",
  textAlign: "left",
  background: "none",
  border: "none",
  color: "inherit",
  fontFamily: tokens.body,
  p: "18px",
  cursor: "pointer",
};

export const tripDateSx = {
  fontSize: ".82rem",
  color: tokens.textMuted,
  mt: 0.6,
};

export const tripSeatsSx = { fontSize: ".82rem", color: tokens.textMuted };

export function chevronSx(open: boolean) {
  return {
    color: tokens.textMuted,
    transition: "transform .15s ease",
    transform: open ? "rotate(180deg)" : "none",
    display: "inline-flex",
  };
}

export const tripActionsSx = {
  display: "flex",
  gap: 1,
  flexWrap: "wrap",
  px: "18px",
  pb: "16px",
};

export const passengersPanelSx = {
  borderTop: `1px solid ${tokens.border}`,
  background: tokens.surface2,
  px: "18px",
  py: "16px",
};

export const passengersTitleSx = {
  fontSize: ".78rem",
  color: tokens.textMuted,
  textTransform: "uppercase",
  letterSpacing: ".05em",
  fontWeight: 600,
  mb: 1.25,
};

export const tripListSx = {
  display: "flex",
  flexDirection: "column",
  gap: 1.75,
  mt: 2.75,
};
