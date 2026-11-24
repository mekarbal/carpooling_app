export const SUPPORTED_LANGS = ["fr", "en"];
export const DEFAULT_LANG = "fr";

const STORAGE_KEY = "lang";

export function resolveInitialLanguage(): string {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored && SUPPORTED_LANGS.includes(stored)) return stored;

  const browserLang = navigator.language?.slice(0, 2).toLowerCase();
  if (browserLang && SUPPORTED_LANGS.includes(browserLang)) return browserLang;

  return DEFAULT_LANG;
}

export function getCurrentLanguage(): string {
  const stored = localStorage.getItem(STORAGE_KEY);

  return stored && SUPPORTED_LANGS.includes(stored)
    ? stored
    : resolveInitialLanguage();
}

export function persistLanguage(lang: string): void {
  localStorage.setItem(STORAGE_KEY, lang);
}
