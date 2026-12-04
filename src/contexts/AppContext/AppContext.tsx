import { useState, useEffect, ReactNode } from "react";
import AppContext, { AppContextType, AppType } from ".";
import { BUDGETS } from "../../constants";
import { Locale } from "../../i18n/translations";
import { DEFAULT_HERO } from "../../models/hero";

type Props = { children: ReactNode };

const LOCALE_STORAGE_KEY = "pap-builder-locale";

function getInitialLocale(): Locale {
  try {
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (saved === "en" || saved === "fr") {
      return saved;
    }
    if (typeof navigator !== "undefined" && navigator.language?.toLowerCase().startsWith("fr")) {
      return "fr";
    }
  } catch {
    // Ignore storage access errors in restricted environments
  }
  return "en";
}

export default function AppContextProvider({ children }: Props) {
  const [state, setState] = useState<AppType>(() => ({
    budget: BUDGETS[0],
    hero: DEFAULT_HERO,
    locale: getInitialLocale(),
  }));

  useEffect(() => {
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, state.locale);
    } catch {
      // Ignore storage access errors
    }
  }, [state.locale]);

  const context: AppContextType = { setState, state };

  return <AppContext.Provider value={context}>{children}</AppContext.Provider>;
}
