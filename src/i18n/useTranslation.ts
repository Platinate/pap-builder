import { useContext } from "react";
import AppContext from "../contexts/AppContext";
import { Locale, TranslationDictionary, translations } from "./translations";

export function useTranslation(): {
  t: TranslationDictionary;
  locale: Locale;
  setLocale: (locale: Locale) => void;
} {
  const { state, setState } = useContext(AppContext);
  const locale: Locale = state?.locale ?? "en";

  const setLocale = (nextLocale: Locale) => {
    setState((prev) => ({
      ...prev,
      locale: nextLocale,
    }));
  };

  return {
    t: translations[locale],
    locale,
    setLocale,
  };
}
