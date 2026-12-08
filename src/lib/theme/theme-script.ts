import {
  DARK_MEDIA_QUERY,
  DEFAULT_THEME_PREFERENCE,
  THEME_ATTRIBUTE,
  THEME_PREFERENCES,
  THEME_STORAGE_KEY,
} from "./constants";

/**
 * Inline <head> script that applies the saved theme before first paint
 * (no flash). Mirrors `readThemePreference` + `applyTheme` in theme-dom.ts:
 * keep the two in sync. Rendered by src/app/layout.tsx.
 */
export const THEME_SCRIPT = `(function(){try{var p=localStorage.getItem(${JSON.stringify(
  THEME_STORAGE_KEY,
)});if(${JSON.stringify(THEME_PREFERENCES)}.indexOf(p)<0)p=${JSON.stringify(
  DEFAULT_THEME_PREFERENCE,
)};var t=p==="system"?(window.matchMedia(${JSON.stringify(
  DARK_MEDIA_QUERY,
)}).matches?"dark":"light"):p;document.documentElement.setAttribute(${JSON.stringify(
  THEME_ATTRIBUTE,
)},t)}catch(e){}})()`;
