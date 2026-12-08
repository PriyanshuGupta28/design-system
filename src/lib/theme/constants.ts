/** Resolved themes: the values of <html data-theme="…">. Must match tokens/colors.css. */
export const THEMES = ["light", "dark"] as const;
export type Theme = (typeof THEMES)[number];

/** What the user picks. "system" follows the OS `prefers-color-scheme`. */
export const THEME_PREFERENCES = ["light", "dark", "system"] as const;
export type ThemePreference = (typeof THEME_PREFERENCES)[number];

/** Rendered on the server before the inline script corrects it. */
export const DEFAULT_THEME: Theme = "light";
export const DEFAULT_THEME_PREFERENCE: ThemePreference = "system";

export const THEME_STORAGE_KEY = "ds-theme";
export const THEME_ATTRIBUTE = "data-theme";
export const DARK_MEDIA_QUERY = "(prefers-color-scheme: dark)";
