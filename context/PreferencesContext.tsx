"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
} from "react";
import type { Locale, ThemeMode } from "@/lib/i18n";

interface PreferencesContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  theme: ThemeMode;
  setTheme: (next: ThemeMode) => void;
  toggleTheme: () => void;
  hydrated: boolean;
}

const PREF_EVENT = "aim-preferences-change";

const PreferencesContext = createContext<PreferencesContextValue>({
  locale: "en",
  setLocale: () => {},
  theme: "dark",
  setTheme: () => {},
  toggleTheme: () => {},
  hydrated: false,
});

function readStoredLocale(): Locale {
  if (typeof window === "undefined") return "en";
  try {
    const saved =
      window.localStorage.getItem("aim-language") ??
      window.localStorage.getItem("aim-landing-language");
    if (saved === "bn" || saved === "hi" || saved === "en") return saved;
  } catch {
    // Ignore storage read restrictions
  }
  return "en";
}

function subscribePreferences(onStoreChange: () => void) {
  if (typeof window === "undefined") return () => {};
  const onStorage = (e: StorageEvent) => {
    if (
      e.key === null ||
      e.key === "aim-language" ||
      e.key === "aim-landing-language" ||
      e.key === "theme"
    ) {
      onStoreChange();
    }
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(PREF_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(PREF_EVENT, onStoreChange);
  };
}

const subscribeHydrated = () => () => {};

export function PreferencesProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore<Locale>(
    subscribePreferences,
    readStoredLocale,
    () => "en"
  );
  const theme: ThemeMode = "dark";
  const hydrated = useSyncExternalStore(
    subscribeHydrated,
    () => true,
    () => false
  );

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const setLocale = useCallback((next: Locale) => {
    if (typeof window !== "undefined") {
      document.documentElement.lang = next;
      try {
        window.localStorage.setItem("aim-language", next);
        window.localStorage.setItem("aim-landing-language", next);
      } catch {
        // Ignore storage write restrictions
      }
      window.dispatchEvent(new Event(PREF_EVENT));
    }
  }, []);

  const setTheme = useCallback(() => {}, []);
  const toggleTheme = useCallback(() => {}, []);

  return (
    <PreferencesContext.Provider
      value={{ locale, setLocale, theme, setTheme, toggleTheme, hydrated }}
    >
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  return useContext(PreferencesContext);
}
