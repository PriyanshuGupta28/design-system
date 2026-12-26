"use client";

import { Button, ThemeCustomizer } from "@/components";
import { useTheme } from "@/hooks";
import { MonitorIcon, MoonIcon, PaletteIcon, SunIcon } from "@/icons";
import type { ThemePreference } from "@/lib/theme";
import { cn } from "@/lib/utils";

/** No box around the icons: they only light up. */
const TOOL = "text-muted-foreground hover:text-foreground hover:not-data-disabled:bg-transparent data-popup-open:text-foreground";

const MODES = {
  system: { label: "Auto", next: "light", Icon: MonitorIcon },
  light: { label: "Light", next: "dark", Icon: SunIcon },
  dark: { label: "Dark", next: "system", Icon: MoonIcon },
} as const satisfies Record<ThemePreference, { label: string; next: ThemePreference; Icon: typeof SunIcon }>;

/** The site's two settings: its colours and corners, and light or dark. */
export function HeaderTools() {
  const { preference, setPreference } = useTheme();
  const { label, next, Icon } = MODES[preference ?? "system"];

  return (
    <>
      <ThemeCustomizer
        aria-label="Colour and corners"
        trigger={
          <Button variant="ghost" size="icon" className={TOOL}>
            <PaletteIcon className="size-5" />
          </Button>
        }
      />
      <Button
        variant="ghost"
        size="icon"
        aria-label={`${label} mode. Switch to ${MODES[next].label.toLowerCase()}`}
        onClick={() => setPreference(next)}
        // Unknown until hydrated: the space is held, unseen.
        className={cn(TOOL, preference === null && "opacity-0")}
      >
        <Icon className="size-5" />
      </Button>
    </>
  );
}
