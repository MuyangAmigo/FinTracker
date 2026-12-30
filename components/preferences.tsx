"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  copy,
  LOCALE_STORAGE_KEY,
  parseLocale,
  parseThemePreference,
  THEME_STORAGE_KEY,
  type Copy,
  type Locale,
  type ResolvedTheme,
  type ThemePreference,
} from "../lib/i18n";

interface PreferencesContextValue {
  locale: Locale;
  t: Copy;
  theme: ThemePreference;
  resolvedTheme: ResolvedTheme;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  setTheme: (theme: ThemePreference) => void;
  toggleTheme: () => void;
}

const defaultPreferences: PreferencesContextValue = {
  locale: "zh-CN",
  t: copy["zh-CN"],
  theme: "system",
  resolvedTheme: "light",
  setLocale: () => {},
  toggleLocale: () => {},
  setTheme: () => {},
  toggleTheme: () => {},
};

const PreferencesContext = createContext<PreferencesContextValue>(defaultPreferences);

const listeners = new Set<() => void>();
const memoryStorage = new Map<string, string | null>();

function notifyListeners() {
  for (const listener of listeners) listener();
}

function readStorage(key: string): string | null {
  if (memoryStorage.has(key)) return memoryStorage.get(key) ?? null;
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key: string, value: string | null) {
  try {
    if (value === null) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, value);
    memoryStorage.delete(key);
  } catch {
    memoryStorage.set(key, value);
  }
}

function getLocaleSnapshot(): Locale {
  return parseLocale(readStorage(LOCALE_STORAGE_KEY));
}

function getThemeSnapshot(): ThemePreference {
  return parseThemePreference(readStorage(THEME_STORAGE_KEY));
}

function getSystemThemeSnapshot(): ResolvedTheme {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return "light";
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function subscribeStorage(callback: () => void) {
  listeners.add(callback);
  const onStorage = (event: StorageEvent) => {
    if (
      event.key === null ||
      event.key === LOCALE_STORAGE_KEY ||
      event.key === THEME_STORAGE_KEY
    ) {
      callback();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

function subscribeSystemTheme(callback: () => void) {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return () => {};
  }
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function applyLocaleToDocument(locale: Locale) {
  if (typeof document === "undefined") return;
  document.documentElement.lang = locale;
  document.title = copy[locale].documentTitle;
}

function applyThemeToDocument(theme: ThemePreference) {
  if (typeof document === "undefined") return;
  if (theme === "light" || theme === "dark") {
    document.documentElement.dataset.theme = theme;
  } else {
    delete document.documentElement.dataset.theme;
  }
}

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore<Locale>(
    subscribeStorage,
    getLocaleSnapshot,
    () => "zh-CN",
  );
  const theme = useSyncExternalStore<ThemePreference>(
    subscribeStorage,
    getThemeSnapshot,
    () => "system",
  );
  const systemTheme = useSyncExternalStore<ResolvedTheme>(
    subscribeSystemTheme,
    getSystemThemeSnapshot,
    () => "light",
  );

  useEffect(() => {
    applyLocaleToDocument(locale);
  }, [locale]);

  useEffect(() => {
    applyThemeToDocument(theme);
  }, [theme]);

  const resolvedTheme: ResolvedTheme = theme === "system" ? systemTheme : theme;

  const setLocale = useCallback((next: Locale) => {
    writeStorage(LOCALE_STORAGE_KEY, next);
    applyLocaleToDocument(next);
    notifyListeners();
  }, []);

  const toggleLocale = useCallback(() => {
    const next: Locale = getLocaleSnapshot() === "zh-CN" ? "en" : "zh-CN";
    writeStorage(LOCALE_STORAGE_KEY, next);
    applyLocaleToDocument(next);
    notifyListeners();
  }, []);

  const setTheme = useCallback((next: ThemePreference) => {
    writeStorage(THEME_STORAGE_KEY, next === "system" ? null : next);
    applyThemeToDocument(next);
    notifyListeners();
  }, []);

  const toggleTheme = useCallback(() => {
    const current = getThemeSnapshot();
    const effective: ResolvedTheme =
      current === "system" ? getSystemThemeSnapshot() : current;
    const next: ResolvedTheme = effective === "dark" ? "light" : "dark";
    writeStorage(THEME_STORAGE_KEY, next);
    applyThemeToDocument(next);
    notifyListeners();
  }, []);

  return (
    <PreferencesContext.Provider
      value={{
        locale,
        t: copy[locale],
        theme,
        resolvedTheme,
        setLocale,
        toggleLocale,
        setTheme,
        toggleTheme,
      }}
    >
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  return useContext(PreferencesContext);
}

export function DisplayControls({ variant }: { variant: "landing" | "header" }) {
  const { locale, t, resolvedTheme, toggleLocale, toggleTheme } = usePreferences();
  const isDark = resolvedTheme === "dark";
  const targetLocale: Locale = locale === "zh-CN" ? "en" : "zh-CN";
  const langAria =
    locale === "zh-CN" ? t.controls.switchToEnglish : t.controls.switchToChinese;
  const themeAria = isDark ? t.controls.switchToLight : t.controls.switchToDark;

  return (
    <div
      className={`display-controls ${variant === "header" ? "header-controls" : "landing-controls"}`}
      role="group"
      aria-label={t.controls.groupLabel}
    >
      <div className="control-capsule control-capsule-expandable">
        <div className="control-capsule-tray">
          <div className="control-capsule-tray-inner">
            <button
              type="button"
              className="control-capsule-button lang-toggle"
              aria-label={langAria}
              title={langAria}
              onClick={toggleLocale}
            >
              {targetLocale === "en" ? (
                <svg
                  className="lang-toggle-icon"
                  data-lang-icon="en"
                  width={20}
                  height={20}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="4.5" />
                  <path d="M10.4 8.5H6.8v7h3.6M6.8 12h3M12.9 15.5v-7l4.3 7v-7" />
                </svg>
              ) : (
                <svg
                  className="lang-toggle-icon"
                  data-lang-icon="zh"
                  width={20}
                  height={20}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="4.5" />
                  <rect x="6.8" y="9" width="10.4" height="5.4" rx="0.8" />
                  <path d="M12 6.5v11" />
                </svg>
              )}
            </button>
          </div>
        </div>
        <button
          type="button"
          className="control-capsule-button theme-toggle"
          data-theme-resolved={resolvedTheme}
          aria-label={themeAria}
          title={themeAria}
          onClick={toggleTheme}
        >
          <svg
            className="theme-icon theme-icon-sun"
            width={20}
            height={20}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41" />
          </svg>
          <svg
            className="theme-icon theme-icon-moon"
            width={20}
            height={20}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20.3 15.1A8.5 8.5 0 0 1 8.9 3.7a8.5 8.5 0 1 0 11.4 11.4Z" />
          </svg>
        </button>
      </div>
    </div>
  );
}
