import { tokens } from "../../shared/styles/tokens";

export const tabsSpacingSx = { mt: 2.5, mb: 2.25 };

export const bookingListSx = {
  display: "flex",
  flexDirection: "column",
  gap: 1.75,
};

export const bookingRowSx = {
  display: "grid",
  gridTemplateColumns: { xs: "1fr", md: "auto 1fr auto auto" },
  gap: 2.25,
  alignItems: "center",
  background: tokens.surface,
  border: `1px solid ${tokens.border}`,
  borderRadius: "14px",
  boxShadow: tokens.shadow,
  p: "18px",
};

export const bookingPersonSx = {
  fontSize: ".84rem",
  color: tokens.textMuted,
  textAlign: { md: "right" },
};

export const bookingPersonNameSx = {
  color: tokens.text,
  display: "block",
  fontSize: ".88rem",
};

export const rowActionsSx = { display: "flex", gap: 1, flexWrap: "wrap" };
