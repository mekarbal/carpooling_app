import { tokens } from "../styles/tokens";

export const monoSx = {
  fontFamily: tokens.mono,
  fontVariantNumeric: "tabular-nums",
};

export const starsSx = { color: tokens.gold, fontSize: ".78rem" };

export function avatarSx(size: number) {
  return {
    width: size,
    height: size,
    borderRadius: "50%",
    background: tokens.navy,
    border: `1px solid ${tokens.border}`,
    color: tokens.textOnNavy,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: tokens.display,
    fontWeight: 700,
    fontSize: size > 40 ? ".95rem" : ".76rem",
    flexShrink: 0,
  };
}

const PILL_COLORS: Record<string, { bg: string; fg: string; border?: string }> =
  {
    active: { bg: tokens.accentSoft, fg: tokens.accent },
    pending: { bg: tokens.accentSoft, fg: tokens.accent },
    full: { bg: tokens.surface2, fg: tokens.textMuted, border: tokens.border },
    completed: { bg: tokens.tealSoft, fg: tokens.teal },
    confirmed: { bg: tokens.tealSoft, fg: tokens.teal },
    cancelled: { bg: tokens.roseSoft, fg: tokens.rose },
    rejected: { bg: tokens.roseSoft, fg: tokens.rose },
  };

export function statusPillSx(status: string) {
  const colors = PILL_COLORS[status] ?? PILL_COLORS.full;
  return {
    fontFamily: tokens.mono,
    fontSize: ".72rem",
    px: "11px",
    py: "4px",
    borderRadius: "999px",
    whiteSpace: "nowrap",
    background: colors.bg,
    color: colors.fg,
    border: colors.border ? `1px solid ${colors.border}` : "none",
  };
}

export function seatsBadgeSx(low: boolean) {
  return {
    fontFamily: tokens.mono,
    fontSize: ".72rem",
    px: "9px",
    py: "3px",
    borderRadius: "999px",
    background: low ? tokens.goldSoft : tokens.tealSoft,
    color: low ? tokens.gold : tokens.teal,
  };
}

export const fieldWrapperSx = {
  display: "flex",
  flexDirection: "column",
  gap: 0.75,
  width: "100%",
};

export const fieldLabelSx = {
  fontSize: ".74rem",
  color: tokens.textMuted,
  textTransform: "uppercase",
  letterSpacing: ".05em",
};

export function fieldInputSx(hasError: boolean) {
  return {
    border: `1px solid ${hasError ? tokens.rose : tokens.border}`,
    borderRadius: "9px",
    px: "13px",
    py: "10px",
    background: tokens.surface2,
    color: tokens.text,
    fontSize: ".94rem",
    colorScheme: "dark",
    "&.Mui-focused": {
      borderColor: tokens.accent,
      boxShadow: `0 0 0 1px ${tokens.accent}`,
    },
    "& input::placeholder, & textarea::placeholder": {
      color: tokens.textMuted,
      opacity: 1,
    },
  };
}

export const fieldErrorSx = { fontSize: ".76rem", color: tokens.rose };

export const tabsRowSx = {
  display: "flex",
  gap: 2.25,
  borderBottom: `1px solid ${tokens.border}`,
  overflowX: "auto",
};

export function tabSx(active: boolean) {
  return {
    background: "none",
    border: "none",
    borderBottom: "2px solid",
    borderBottomColor: active ? tokens.accent : "transparent",
    color: active ? tokens.text : tokens.textMuted,
    fontWeight: active ? 600 : 400,
    fontFamily: tokens.body,
    fontSize: ".88rem",
    py: 1.25,
    px: 0.5,
    cursor: "pointer",
    whiteSpace: "nowrap",
    "&:hover": { color: tokens.text },
  };
}

export const tabCountSx = { fontSize: ".78rem", color: tokens.textMuted };

export const paginationBarSx = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  flexWrap: "wrap",
  gap: 1.5,
  mt: 2.5,
};

export const paginationRangeSx = {
  fontFamily: tokens.mono,
  fontSize: ".74rem",
  color: tokens.textMuted,
};

export const paginationSx = {
  "& .MuiPaginationItem-root": {
    fontFamily: tokens.mono,
    fontSize: ".78rem",
    color: tokens.textMuted,
    borderColor: tokens.border,
    "&:hover": { background: tokens.surface2 },
    "&.Mui-selected": {
      background: tokens.accent,
      color: tokens.onAccent,
      fontWeight: 600,
      "&:hover": { background: tokens.accent },
    },
  },
};
