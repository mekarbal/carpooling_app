import { tokens } from "../../shared/styles/tokens";

export const filtersFormSx = {
  display: "grid",
  gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", lg: "1fr 1fr 1fr auto" },
  gap: 1.5,
  alignItems: "end",
  background: tokens.surface,
  border: `1px solid ${tokens.border}`,
  borderRadius: "14px",
  boxShadow: tokens.shadow,
  p: "16px",
  mt: 2.5,
};

export const searchSubmitSx = {
  background: tokens.accent,
  color: tokens.onAccent,
  border: "none",
  borderRadius: "9px",
  fontFamily: tokens.body,
  fontWeight: 600,
  fontSize: ".94rem",
  px: "20px",
  py: "12px",
  cursor: "pointer",
  gridColumn: { xs: "1 / -1", lg: "auto" },
};

export const resultsHeadSx = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "baseline",
  flexWrap: "wrap",
  gap: 1,
  mt: 3.25,
};

export const resultsCountSx = { color: tokens.textMuted, fontSize: ".9rem" };

export const sortWrapperSx = {
  display: "flex",
  alignItems: "center",
  gap: 1,
  fontSize: ".84rem",
  color: tokens.textMuted,
};

export const sortSelectSx = {
  border: `1px solid ${tokens.border}`,
  borderRadius: "7px",
  px: 1,
  py: 0.75,
  background: tokens.surface,
  color: tokens.text,
  fontFamily: tokens.body,
  fontSize: ".84rem",
};

export const resultsListSx = {
  display: "flex",
  flexDirection: "column",
  gap: 1.75,
  mt: 2,
};
