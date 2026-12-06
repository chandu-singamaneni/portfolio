"use client";

import React, { createContext, useContext, useEffect, useSyncExternalStore } from "react";

type Theme = "light" | "dark";

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}

const STORAGE_KEY = "color-scheme";
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

function getSystemTheme(): Theme {
  if (typeof window === "undefined") return "dark";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function getStoredOverride(): Theme | null {
  try {
    const val = localStorage.getItem(STORAGE_KEY);
    return val === "light" || val === "dark" ? val : null;
  } catch {
    return null;
  }
}

function syncMetaColorScheme(override: Theme | null) {
  if (typeof document === "undefined") return;
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (meta) {
    meta.content = override ?? "light dark";
  }
}

function subscribe(callback: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (!e.key || e.key === STORAGE_KEY) {
      syncMetaColorScheme(getStoredOverride());
      callback();
    }
  };
  const onLocalChange = () => callback();
  const mql = window.matchMedia("(prefers-color-scheme: dark)");
  // Do NOT delete stored overrides when OS preference changes; only re-render.
  const onMediaChange = () => callback();

  window.addEventListener("storage", onStorage);
  window.addEventListener("color-scheme-change", onLocalChange);
  mql.addEventListener("change", onMediaChange);

  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener("color-scheme-change", onLocalChange);
    mql.removeEventListener("change", onMediaChange);
  };
}

function getSnapshot(): Theme {
  return getStoredOverride() ?? getSystemTheme();
}

function getServerSnapshot(): Theme {
  return "dark";
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    syncMetaColorScheme(getStoredOverride());
  }, [theme]);

  const setTheme = (target: Theme) => {
    const system = getSystemTheme();
    const nextOverride = target === system ? null : target;
    try {
      if (nextOverride) {
        localStorage.setItem(STORAGE_KEY, nextOverride);
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Still apply the theme to the page even if localStorage is blocked.
    }
    syncMetaColorScheme(nextOverride);
    window.dispatchEvent(new Event("color-scheme-change"));
  };

  const toggleTheme = () => {
    const target: Theme = theme === "dark" ? "light" : "dark";
    setTheme(target);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
