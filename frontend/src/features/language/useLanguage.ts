import { useDispatch, useSelector } from "react-redux";
import { setLanguage, selectLanguage } from "./languageSlice";
import { SUPPORTED_LANGS } from "../../i18n/language";

export function useLanguage() {
  const dispatch = useDispatch();

  const current = useSelector(selectLanguage);

  return {
    current,
    supportedLangs: SUPPORTED_LANGS,
    changeLanguage: (lang: string) => dispatch(setLanguage(lang)),
  };
}
