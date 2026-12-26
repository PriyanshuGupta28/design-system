"use client";

import type { ReactNode } from "react";

import { Slider } from "@/components";
import { useThemeCustomization } from "@/hooks";
import { CheckIcon } from "@/icons";
import { ACCENTS, MAX_RADIUS, MIN_RADIUS } from "@/lib/theme";
import { cn } from "@/lib/utils";

const PICKS = ["ink", "indigo", "sky", "emerald", "amber", "rose", "violet"] as const;

/** A specimen of one token, its name and live value, and the control that sets it for the whole site. */
function Control({ label, value, specimen, children, className }: { label: string; value: string; specimen: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div role="group" aria-label={label} className={cn("flex items-center gap-4 xl:flex-col xl:gap-5", className)}>
      {specimen}
      <div className="flex w-full flex-col gap-3">
        <div className="flex items-baseline justify-between gap-3">
          <span className="text-sm font-medium">{label}</span>
          <span className="font-mono text-xs text-muted-foreground tabular-nums">{value}</span>
        </div>
        <div className="flex h-6 items-center justify-between">{children}</div>
      </div>
    </div>
  );
}

const specimenSize = "size-16 shrink-0";

/** Left of the headline: one slider sets every corner on the site. */
export function HeroCorners({ className }: { className?: string }) {
  const { customization, update } = useThemeCustomization();

  return (
    <Control
      label="Corners"
      value={`${customization.radius}px`}
      className={cn("xl:items-start", className)}
      specimen={<span aria-hidden="true" className={cn(specimenSize, "rounded-lg border border-foreground")} />}
    >
      <Slider value={customization.radius} min={MIN_RADIUS} max={MAX_RADIUS} step={1} onValueChange={(radius) => update({ radius })} getAriaLabel={() => "Corner radius in pixels"} />
    </Control>
  );
}

/** Right of the headline: seven swatches that re-colour the whole site. */
export function HeroColour({ className }: { className?: string }) {
  const { customization, update } = useThemeCustomization();
  const swatches = ACCENTS.filter((accent) => (PICKS as readonly string[]).includes(accent.id));
  const current = ACCENTS.find((accent) => accent.hex === customization.accent);

  return (
    <Control
      label="Colour"
      value={current?.label ?? customization.accent ?? ""}
      className={cn("xl:items-end", className)}
      specimen={<span aria-hidden="true" className={cn(specimenSize, "rounded-lg bg-primary")} />}
    >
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
    </Control>
  );
}
