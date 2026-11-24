import { createTheme } from "@mui/material/styles";
import { tokens } from "../shared/styles/tokens";

export const theme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: tokens.navy },
    secondary: { main: tokens.accent, contrastText: tokens.onAccent },
    success: { main: tokens.teal },
    warning: { main: tokens.gold },
    error: { main: tokens.rose },
    background: { default: tokens.bg, paper: tokens.surface },
    text: { primary: tokens.text, secondary: tokens.textMuted },
    divider: tokens.border,
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: tokens.body,
    h1: { fontFamily: tokens.display, fontWeight: 800 },
    h2: { fontFamily: tokens.display, fontWeight: 800 },
    h3: { fontFamily: tokens.display, fontWeight: 800 },
    h4: { fontFamily: tokens.display, fontWeight: 700 },
    h5: { fontFamily: tokens.display, fontWeight: 700 },
    h6: { fontFamily: tokens.display, fontWeight: 700 },
    button: { fontFamily: tokens.body, fontWeight: 600, textTransform: "none" },
  },
  components: {
    MuiPaper: { styleOverrides: { root: { backgroundImage: "none" } } },
    MuiButton: {
      styleOverrides: { root: { borderRadius: 9, paddingInline: 20 } },
    },
  },
});
