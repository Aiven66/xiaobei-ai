"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { Lang, LText } from "@/lib/types";
import { dict, type DictKey } from "@/lib/i18n";
import { defaultConfig, type SiteConfig } from "@/data/site";

type Theme = "light" | "dark";

export interface AppUser {
  id: string;
  email: string;
  displayName: string | null;
}

interface AppContextValue {
  lang: Lang;
  theme: Theme;
  site: SiteConfig;
  user: AppUser | null;
  userLoading: boolean;
  setLang: (l: Lang) => void;
  toggleLang: () => void;
  setTheme: (t: Theme) => void;
  toggleTheme: () => void;
  t: (key: DictKey) => string;
  pick: (text: LText) => string;
  refreshUser: () => Promise<void>;
  setUser: (u: AppUser | null) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function Providers({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("zh");
  const [theme, setThemeState] = useState<Theme>("dark");
  const [ready, setReady] = useState(false);
  const [site, setSite] = useState<SiteConfig>(defaultConfig);
  const [user, setUser] = useState<AppUser | null>(null);
  const [userLoading, setUserLoading] = useState(true);

  useEffect(() => {
    try {
      const savedLang = localStorage.getItem("xb-lang");
      const savedTheme = localStorage.getItem("xb-theme");
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      if (savedLang === "zh" || savedLang === "en") setLangState(savedLang);
      setThemeState(savedTheme === "light" || savedTheme === "dark" ? savedTheme : prefersDark ? "dark" : "light");
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.lang = lang;
    if (ready) {
      try {
        localStorage.setItem("xb-lang", lang);
      } catch {
        /* ignore */
      }
    }
  }, [lang, ready]);

  useEffect(() => {
    if (!ready) return;
    const isDark = theme === "dark";
    document.documentElement.classList.toggle("dark", isDark);
    document.documentElement.style.colorScheme = isDark ? "dark" : "light";
    try {
      localStorage.setItem("xb-theme", theme);
    } catch {
      /* ignore */
    }
  }, [theme, ready]);

  useEffect(() => {
    let alive = true;
    fetch("/api/config")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (alive && data?.config) setSite(data.config as SiteConfig);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  const refreshUser = useCallback(async () => {
    try {
      const r = await fetch("/api/auth/me", { cache: "no-store" });
      if (!r.ok) {
        setUser(null);
        return;
      }
      const data = await r.json();
      setUser(data.user ?? null);
    } catch {
      setUser(null);
    } finally {
      setUserLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshUser();
  }, [refreshUser]);

  const value = useMemo<AppContextValue>(
    () => ({
      lang,
      theme,
      site,
      user,
      userLoading,
      setLang: (l) => setLangState(l),
      toggleLang: () => setLangState((v) => (v === "zh" ? "en" : "zh")),
      setTheme: (t) => setThemeState(t),
      toggleTheme: () => setThemeState((v) => (v === "dark" ? "light" : "dark")),
      t: (key) => dict[key][lang],
      pick: (text) => text[lang],
      refreshUser,
      setUser,
    }),
    [lang, theme, site, user, userLoading, refreshUser],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside Providers");
  return ctx;
}

export function useT() {
  return useApp().t;
}
