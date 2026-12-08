"use client";

import { ToggleGroup, ToggleGroupItem } from "@/components/primitives";
import { useTheme } from "@/hooks";
import { MonitorIcon, MoonIcon, SunIcon } from "@/icons";
import { THEME_PREFERENCES, type ThemePreference } from "@/lib/theme";

import type { ThemeSwitcherProps } from "./theme-switcher.types";

const OPTIONS: Record<
  ThemePreference,
  { label: string; Icon: typeof SunIcon }
> = {
  light: { label: "Light theme", Icon: SunIcon },
  dark: { label: "Dark theme", Icon: MoonIcon },
  system: { label: "System theme", Icon: MonitorIcon },
};

function isThemePreference(value: unknown): value is ThemePreference {
  return THEME_PREFERENCES.includes(value as ThemePreference);
}

/**
 * Light / dark / system switch. Persists the choice and updates
 * <html data-theme>. Pair with THEME_SCRIPT in the root layout.
 */
export function ThemeSwitcher({
  "aria-label": ariaLabel = "Theme",
  ...props
}: ThemeSwitcherProps) {
  const { preference, setPreference } = useTheme();

  return (
    <ToggleGroup
      data-slot="theme-switcher"
      aria-label={ariaLabel}
      value={preference ? [preference] : []}
      onValueChange={(value) => {
        // Pressing the active option would deselect it; keep a choice.
        const next = value[0];
        if (isThemePreference(next)) setPreference(next);
      }}
      {...props}
    >
      {THEME_PREFERENCES.map((option) => {
        const { label, Icon } = OPTIONS[option];
        return (
          <ToggleGroupItem
            key={option}
            value={option}
            size="sm"
            aria-label={label}
          >
            <Icon />
          </ToggleGroupItem>
        );
      })}
    </ToggleGroup>
  );
}
