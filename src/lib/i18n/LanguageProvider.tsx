"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useHydrated } from "@/lib/useHydrated";
import { messages, type Messages } from "./messages";
import { DEFAULT_LOCALE, type Locale } from "./types";

type LanguageContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  t: Messages;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = "one-page-locale";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(DEFAULT_LOCALE);
  const [ready, setReady] = useState(false);

  // Default is EN. Only restore a saved preference after mount, and never
  // write localStorage until that read has finished (avoids clobbering).
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "es") setLocaleState(saved);
      else setLocaleState(DEFAULT_LOCALE);
    } catch {
      setLocaleState(DEFAULT_LOCALE);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    document.documentElement.lang = locale;
    try {
      window.localStorage.setItem(STORAGE_KEY, locale);
    } catch {
      /* ignore */
    }
  }, [locale, ready]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
  }, []);

  const toggleLocale = useCallback(() => {
    setLocaleState((prev) => (prev === "en" ? "es" : "en"));
  }, []);

  const value = useMemo(
    () => ({
      locale,
      setLocale,
      toggleLocale,
      t: messages[locale],
    }),
    [locale, setLocale, toggleLocale]
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  const hydrated = useHydrated();
  if (!ctx) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  // Static HTML is always the default locale. Keep the first client render
  // on that locale too, including sections that hydrate after the saved
  // language has already been restored.
  if (!hydrated) {
    return {
      ...ctx,
      locale: DEFAULT_LOCALE,
      t: messages[DEFAULT_LOCALE],
    };
  }
  return ctx;
}
