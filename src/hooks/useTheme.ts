import { useCallback, useEffect, useState } from "react";

export type Theme = "light" | "dark" | "auto";
export type ResolvedTheme = "light" | "dark";

const STORAGE_KEY = "adwaiypedia:theme";

function readStored(): Theme {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === "light" || raw === "dark" || raw === "auto") return raw;
  } catch {
    // localStorage unavailable (privacy mode, sandboxed iframe). Fall back.
  }
  return "auto";
}

function systemPrefersDark(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function resolve(theme: Theme): ResolvedTheme {
  if (theme === "auto") return systemPrefersDark() ? "dark" : "light";
  return theme;
}

/**
 * useTheme - returns the current setting (`light` | `dark` | `auto`),
 * the resolved value (`light` | `dark`), and a setter that persists to
 * localStorage and updates `<html data-theme>`.
 *
 * The DOM attribute is initially seeded by an inline script in index.html,
 * so first-paint never flashes the wrong theme.
 */
export function useTheme() {
  const [theme, setThemeState] = useState<Theme>(() => readStored());
  const [resolved, setResolved] = useState<ResolvedTheme>(() => resolve(readStored()));

  useEffect(() => {
    const next = resolve(theme);
    document.documentElement.setAttribute("data-theme", next);
    setResolved(next);
  }, [theme]);

  useEffect(() => {
    if (theme !== "auto") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = () => {
      const next = resolve("auto");
      document.documentElement.setAttribute("data-theme", next);
      setResolved(next);
    };
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [theme]);

  const setTheme = useCallback((next: Theme) => {
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore
    }
    setThemeState(next);
  }, []);

  return { theme, resolved, setTheme };
}
