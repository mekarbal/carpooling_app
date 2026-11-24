import { tokens } from "../../shared/styles/tokens";

export const threadSx = {
  display: "flex",
  flexDirection: "column",
  gap: 1.25,
  maxHeight: 280,
  overflowY: "auto",
  mb: 1.75,
};

export function bubbleSx(mine: boolean) {
  return {
    maxWidth: "76%",
    px: "13px",
    py: "9px",
    borderRadius: "14px",
    fontSize: ".88rem",
    alignSelf: mine ? "flex-end" : "flex-start",
    background: mine ? tokens.accent : tokens.surface2,
    color: mine ? tokens.onAccent : tokens.text,
    borderBottomRightRadius: mine ? 4 : 14,
    borderBottomLeftRadius: mine ? 14 : 4,
  };
}

export const bubbleTimeSx = {
  display: "block",
  fontFamily: tokens.mono,
  fontSize: ".64rem",
  opacity: 0.65,
  mt: 0.5,
  textAlign: "right",
};

export const composerSx = { display: "flex", gap: 1.25 };

export const composerInputSx = {
  flex: 1,
  border: `1px solid ${tokens.border}`,
  borderRadius: "10px",
  px: "14px",
  py: "11px",
  fontFamily: tokens.body,
  fontSize: ".9rem",
  background: tokens.surface2,
  color: tokens.text,
  "&:focus": { outline: `2px solid ${tokens.accent}`, outlineOffset: 1 },
  "&::placeholder": { color: tokens.textMuted, opacity: 1 },
};

export const composerButtonSx = {
  border: "none",
  background: tokens.accent,
  color: tokens.onAccent,
  borderRadius: "10px",
  px: "18px",
  fontWeight: 600,
  fontFamily: tokens.body,
  fontSize: ".88rem",
  cursor: "pointer",
};

export const emptyThreadSx = { color: tokens.textMuted, fontSize: ".86rem" };
