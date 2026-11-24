import { tokens } from "../../shared/styles/tokens";

export const identityRowSx = { display: "flex", alignItems: "center", gap: 2 };

export const identityNameSx = { fontWeight: 600 };

export const identityEmailSx = {
  color: tokens.textMuted,
  fontSize: ".86rem",
};

export const identityRatingRowSx = {
  display: "flex",
  alignItems: "center",
  gap: 1,
  mt: 0.5,
};

export const identityReviewCountSx = {
  color: tokens.textMuted,
  fontSize: ".8rem",
};

export const tabsSpacingSx = { mt: 2.75, mb: 2.25 };

export const vehicleSectionSx = {
  borderTop: `1px solid ${tokens.border}`,
  mt: 2.5,
  pt: 1.5,
};
