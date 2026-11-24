import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import i18n from "../../i18n";
import { getCurrentLanguage, persistLanguage } from "../../i18n/language";

interface LanguageState {
  current: string;
}

const languageSlice = createSlice({
  name: "language",
  initialState: { current: getCurrentLanguage() } as LanguageState,
  reducers: {
    setLanguage: (state, action: PayloadAction<string>) => {
      state.current = action.payload;
      persistLanguage(action.payload);
      i18n.changeLanguage(action.payload);
    },
  },
});

export const { setLanguage } = languageSlice.actions;

export const selectLanguage = (state: { language: LanguageState }) =>
  state.language.current;

export default languageSlice.reducer;
