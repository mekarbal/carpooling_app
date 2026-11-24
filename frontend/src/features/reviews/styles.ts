import { tokens } from "../../shared/styles/tokens";

export const reviewRowSx = { py: 1.75 };

export const reviewHeadSx = {
  display: "flex",
  justifyContent: "space-between",
  gap: 1.25,
  fontSize: ".86rem",
  mb: 0.5,
};

export const reviewStarsSx = { color: tokens.gold, whiteSpace: "nowrap" };

export const reviewCommentSx = { fontSize: ".88rem", color: tokens.textMuted };

export const reviewDividerColor = tokens.border;

export const tableScrollSx = { overflowX: "auto" };

export const tableSx = {
  width: "100%",
  minWidth: 620,
  borderCollapse: "separate",
  borderSpacing: 0,
};

export const tableHeadCellSx = {
  textAlign: "left",
  fontFamily: tokens.mono,
  fontSize: ".68rem",
  letterSpacing: ".08em",
  textTransform: "uppercase",
  color: tokens.textMuted,
  fontWeight: 600,
  py: "10px",
  px: "12px",
  borderBottom: `1px solid ${tokens.border}`,
  whiteSpace: "nowrap",
};

export const tableCellSx = {
  py: "12px",
  px: "12px",
  fontSize: ".86rem",
  borderBottom: `1px solid ${tokens.border}`,
  verticalAlign: "top",
};

export const tableRowSx = {
  "&:hover td": { background: tokens.surface2 },
  "&:last-of-type td": { borderBottom: "none" },
};

export const authorCellSx = {
  display: "flex",
  alignItems: "center",
  gap: 1.25,
  fontWeight: 600,
  whiteSpace: "nowrap",
};

export const tripCellSx = {
  display: "flex",
  alignItems: "center",
  gap: 0.75,
  flexWrap: "wrap",
  fontSize: ".84rem",
};

export const dateCellSx = {
  fontFamily: tokens.mono,
  fontSize: ".78rem",
  color: tokens.textMuted,
  whiteSpace: "nowrap",
};

export const commentCellSx = {
  color: tokens.textMuted,
  fontSize: ".85rem",
  minWidth: 180,
};
