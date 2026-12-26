"use client";

import NextLink from "next/link";
import {
  createContext,
  use,
  useCallback,
  useLayoutEffect,
  useState,
  type ReactNode,
} from "react";
import { InternationalizationProvider } from "@astryxdesign/core/i18n";
import zhCN from "@astryxdesign/core/locales/zh-CN.generated.js";
import { LinkProvider } from "@astryxdesign/core/Link";
import { Theme } from "@astryxdesign/core/theme";
import {
  themes,
  defaultThemeSlug,
  type ThemeSlug,
} from "@/astryx-themes";

export type ThemePreference = "light" | "dark" | "system";

type ThemeModeContextValue = {
  mode: "light" | "dark";
  preference: ThemePreference;
  setPreference: (preference: ThemePreference) => void;
  toggle: () => void;
};

const THEME_STORAGE_KEY = "coya-theme";
const ThemeModeContext = createContext<ThemeModeContextValue | null>(null);

export function useThemeMode() {
  const value = use(ThemeModeContext);
  if (!value) {
    throw new Error("useThemeMode must be used inside Providers");
  }
  return value;
}

function resolveMode(preference: ThemePreference): "light" | "dark" {
  if (preference !== "system") return preference;
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function applyDocumentMode(mode: "light" | "dark") {
  document.documentElement.dataset.theme = mode;
  document.documentElement.style.colorScheme = mode;
}

export function Providers({ children }: { children: ReactNode }) {
  const [preference, setPreferenceState] = useState<ThemePreference>("system");
  // First render matches SSR; layout effects resolve the stored preference
  // synchronously before the browser paints.
  const [mode, setMode] = useState<"light" | "dark">("light");

  useLayoutEffect(() => {
    try {
      const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (stored === "light" || stored === "dark" || stored === "system") {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- resolve persisted preference before first paint
        setPreferenceState(stored);
      }
    } catch {
      // storage unavailable — keep system preference
    }
  }, []);

  useLayoutEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = () => {
      const resolved = resolveMode(preference);
      setMode(resolved);
      applyDocumentMode(resolved);
    };
    apply();
    if (preference !== "system") return;
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, [preference]);

  const setPreference = useCallback((next: ThemePreference) => {
    setPreferenceState(next);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // ignore unavailable storage
    }
  }, []);

  const toggle = useCallback(() => {
    const next = mode === "dark" ? "light" : "dark";
    setPreference(next);
  }, [mode, setPreference]);

  const theme = themes[defaultThemeSlug as ThemeSlug];

  return (
    <ThemeModeContext value={{ mode, preference, setPreference, toggle }}>
      <Theme theme={theme} mode={mode}>
        <InternationalizationProvider
          locale="zh-CN"
          dir="ltr"
          messages={{ "zh-CN": zhCN }}
        >
          <LinkProvider component={NextLink}>
            <div className="theme-surface">{children}</div>
          </LinkProvider>
        </InternationalizationProvider>
      </Theme>
    </ThemeModeContext>
  );
}
