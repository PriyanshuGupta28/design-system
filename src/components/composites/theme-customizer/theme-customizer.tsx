"use client";

import { useEffect, useRef, useState } from "react";

import {
  Button,
  Input,
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
  Slider,
  SliderLabel,
  SliderValue,
} from "@/components/primitives";
import { useThemeCustomization } from "@/hooks";
import { CheckIcon, CopyIcon, PaletteIcon, RotateCcwIcon, SparklesIcon } from "@/icons";
import {
  ACCENTS,
  DEFAULT_CUSTOMIZATION,
  isHexColor,
  MAX_RADIUS,
  MIN_RADIUS,
  randomCustomization,
  toCss,
  TONES,
  type ToneId,
} from "@/lib/theme";
import { cn } from "@/lib/utils";

import type { ThemeCustomizerProps } from "./theme-customizer.types";
import {
  customizerCornerVariants,
  customizerLabelVariants,
  customizerPanelVariants,
  customizerSwatchVariants,
  customizerToneVariants,
} from "./theme-customizer.variants";

/**
 * "Make it yours": lets a visitor try the library in their own accent colour,
 * neutral tone and corner radius. Everything applies live to the whole page
 * (the tokens are overridden on <html>) and is remembered. "Copy CSS" gives a
 * `:root` block with the same overrides to paste into a project.
 * Pair with `CUSTOMIZATION_SCRIPT` in the root layout to avoid a flash.
 */
export function ThemeCustomizer({ "aria-label": ariaLabel = "Customise theme", className, trigger }: ThemeCustomizerProps) {
  const { customization, update, reset } = useThemeCustomization();
  const { accent, tone, radius } = customization;
  const isDefault =
    accent === DEFAULT_CUSTOMIZATION.accent &&
    tone === DEFAULT_CUSTOMIZATION.tone &&
    radius === DEFAULT_CUSTOMIZATION.radius;
  const customAccent = accent !== null && !ACCENTS.some((a) => a.hex === accent);

  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  return (
    <Popover>
      {trigger ? (
        <PopoverTrigger render={trigger} aria-label={ariaLabel} className={className} />
      ) : (
        <PopoverTrigger
          render={<Button variant="outline" size="icon" aria-label={ariaLabel} className={cn("size-8", className)} />}
        >
          <PaletteIcon className="size-4" />
        </PopoverTrigger>
      )}
      <PopoverContent align="end" className={customizerPanelVariants()}>
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col gap-1">
            <PopoverTitle>Make it yours</PopoverTitle>
            <PopoverDescription>Try the whole library in your own colours. It updates live.</PopoverDescription>
          </div>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Reset to the default theme"
            disabled={isDefault}
            onClick={reset}
            className="size-8 shrink-0 text-muted-foreground"
          >
            <RotateCcwIcon className="size-4" />
          </Button>
        </div>

        {/* A tiny live preview, so changes read even when the page is behind the panel. */}
        <div className="flex items-center gap-3 rounded-lg border bg-surface p-3">
          <span aria-hidden="true" className={customizerCornerVariants()} />
          <Button size="sm">Primary</Button>
          <Input aria-label="Preview input" placeholder="Input" size="sm" readOnly tabIndex={-1} className="min-w-0 flex-1" />
        </div>

        <fieldset className="flex flex-col gap-2.5">
          <legend className={cn(customizerLabelVariants(), "mb-2.5 w-full")}>
            <span>Accent</span>
            <span className="font-mono normal-case">{accent ?? "ink"}</span>
          </legend>
          <div className="flex flex-wrap gap-2">
            {ACCENTS.map((preset) => {
              const selected = preset.hex === accent;
              return (
                <button
                  key={preset.id}
                  type="button"
                  aria-label={preset.label}
                  aria-pressed={selected}
                  data-selected={selected}
                  onClick={() => update({ accent: preset.hex })}
                  className={cn(customizerSwatchVariants(), preset.hex ? "" : "bg-foreground")}
                  style={preset.hex ? { backgroundColor: preset.hex } : undefined}
                >
                  {selected ? <CheckIcon className="size-3.5 text-white mix-blend-difference" /> : null}
                </button>
              );
            })}
            {/* Any colour. */}
            <label
              data-selected={customAccent}
              className={cn(customizerSwatchVariants(), "cursor-pointer bg-hue-wheel focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-ring")}
              style={customAccent && accent ? { backgroundColor: accent, backgroundImage: "none" } : undefined}
            >
              <span className="sr-only">Pick any colour</span>
              <input
                type="color"
                value={accent ?? "#4f46e5"}
                onChange={(event) => {
                  if (isHexColor(event.target.value)) update({ accent: event.target.value });
                }}
                className="absolute inset-0 size-full cursor-pointer opacity-0"
              />
              {customAccent ? <CheckIcon className="size-3.5 text-white mix-blend-difference" /> : null}
            </label>
          </div>
        </fieldset>

        <fieldset className="flex flex-col gap-2.5">
          <legend className={cn(customizerLabelVariants(), "mb-2.5 w-full")}>
            <span>Neutrals</span>
          </legend>
          <div className="grid grid-cols-3 gap-2">
            {(Object.keys(TONES) as ToneId[]).map((id) => (
              <button
                key={id}
                type="button"
                aria-pressed={tone === id}
                data-selected={tone === id}
                onClick={() => update({ tone: id })}
                className={customizerToneVariants()}
              >
                <span aria-hidden="true" className="size-3.5 shrink-0 rounded-full" style={{ backgroundColor: TONES[id].swatch }} />
                {TONES[id].label}
              </button>
            ))}
          </div>
        </fieldset>

        <Slider
          value={[radius]}
          min={MIN_RADIUS}
          max={MAX_RADIUS}
          step={1}
          onValueChange={(value) => update({ radius: Array.isArray(value) ? (value[0] ?? radius) : value })}
          getAriaLabel={() => "Corner radius"}
          getAriaValueText={(text) => `${text} pixels`}
        >
          <div className={customizerLabelVariants()}>
            <SliderLabel className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Roundness</SliderLabel>
            <SliderValue className="font-mono normal-case">{(_formatted, values) => `${values[0]}px`}</SliderValue>
          </div>
        </Slider>

        <div className="flex gap-2">
          <Button
            variant="secondary"
            size="sm"
            className="flex-1"
            leadingIcon={<SparklesIcon className="size-4" />}
            onClick={() => update(randomCustomization())}
          >
            Surprise me
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="flex-1"
            disabled={isDefault}
            leadingIcon={copied ? <CheckIcon className="size-4" /> : <CopyIcon className="size-4" />}
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(toCss(customization));
              } catch {
                return;
              }
              setCopied(true);
              window.clearTimeout(timer.current);
              timer.current = window.setTimeout(() => setCopied(false), 1600);
            }}
          >
            {copied ? "Copied" : "Copy CSS"}
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
