"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";

import {
  applyTheme,
  DARK_MEDIA_QUERY,
  readThemePreference,
  THEME_STORAGE_KEY,
  writeThemePreference,
  type ThemePreference,
} from "@/lib/theme";

const listeners = new Set<() => void>();

function notify() {
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);

  // Another tab changed the theme.
  const onStorage = (event: StorageEvent) => {
    if (event.key !== THEME_STORAGE_KEY) return;
    applyTheme(readThemePreference());
    listener();
  };
  window.addEventListener("storage", onStorage);

  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

/** `null` on the server: the preference is only known in the browser. */
function getServerSnapshot(): ThemePreference | null {
  return null;
}

/**
 * Reads and updates the theme preference ("light" | "dark" | "system").
 * The resolved theme is applied to <html data-theme>; no provider needed.
 * `preference` is `null` during server rendering and hydration.
 */
export function useTheme() {
  const preference = useSyncExternalStore(
    subscribe,
    readThemePreference,
    getServerSnapshot,
  );

  const setPreference = useCallback((next: ThemePreference) => {
    writeThemePreference(next);
    applyTheme(next);
    notify();
  }, []);

  // While following the OS, react to OS theme changes.
  useEffect(() => {
    if (preference !== "system") return;
    const media = window.matchMedia(DARK_MEDIA_QUERY);
    const onChange = () => applyTheme("system");
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [preference]);

  return { preference, setPreference };
}
