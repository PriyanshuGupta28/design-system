"use client";

import { useCallback, useSyncExternalStore } from "react";

import {
  applyCustomization,
  CUSTOMIZATION_STORAGE_KEY,
  DEFAULT_CUSTOMIZATION,
  readCustomization,
  type Customization,
} from "@/lib/theme";

const listeners = new Set<() => void>();
let cached: Customization = DEFAULT_CUSTOMIZATION;
let cachedRaw: string | null | undefined;

function notify() {
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  // Another tab changed it.
  const onStorage = (event: StorageEvent) => {
    if (event.key !== CUSTOMIZATION_STORAGE_KEY) return;
    applyCustomization(readCustomization());
    listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

/** A stable snapshot: the same object until the stored value changes. */
function getSnapshot(): Customization {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(CUSTOMIZATION_STORAGE_KEY);
  } catch {
    // Storage blocked.
  }
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cached = readCustomization();
  }
  return cached;
}

const getServerSnapshot = () => DEFAULT_CUSTOMIZATION;

/**
 * Reads and updates the visitor's theme customisation (accent, neutral tone,
 * radius). Changes apply live to <html> and persist; no provider needed.
 * Pair with CUSTOMIZATION_SCRIPT in the root layout to avoid a flash.
 */
export function useThemeCustomization() {
  const customization = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const update = useCallback((patch: Partial<Customization>) => {
    applyCustomization({ ...getSnapshot(), ...patch });
    notify();
  }, []);

  const reset = useCallback(() => {
    applyCustomization(DEFAULT_CUSTOMIZATION);
    notify();
  }, []);

  return { customization, update, reset };
}
