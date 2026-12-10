"use client";

import { useThemeCustomization } from "@/hooks";
import { CheckIcon } from "@/icons";
import { ACCENTS } from "@/lib/theme";
import { cn } from "@/lib/utils";

const PICKS = ["ink", "indigo", "sky", "emerald", "amber", "rose", "violet"] as const;

/** Seven accent swatches that re-colour the whole page (and this drawing) on click. */
export function HeroThemePicker({ className }: { className?: string }) {
  const { customization, update } = useThemeCustomization();
  const swatches = ACCENTS.filter((accent) => (PICKS as readonly string[]).includes(accent.id));

  return (
    <div role="group" aria-label="Try an accent colour" className={cn("flex items-center gap-3", className)}>
      <span className="font-mono text-xs tracking-wide text-muted-foreground uppercase">Try a colour</span>
      <div className="flex items-center gap-1.5">
        {swatches.map((accent) => {
          const selected = customization.accent === accent.hex;
          return (
            <button
              key={accent.id}
              type="button"
              aria-label={accent.label}
              aria-pressed={selected}
              onClick={() => update({ accent: accent.hex })}
              className={cn(
                "relative inline-flex size-6 items-center justify-center rounded-full shadow-thumb transition duration-fast ease-standard hover:scale-110 active:scale-95 motion-reduce:transition-none motion-reduce:hover:scale-100",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                selected && "outline-2 outline-offset-2 outline-foreground",
                accent.hex ? "" : "bg-foreground",
              )}
              style={accent.hex ? { backgroundColor: accent.hex } : undefined}
            >
              {selected ? <CheckIcon className="size-3 text-white mix-blend-difference" /> : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}
