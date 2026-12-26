"use client";

import { type KeyboardEvent, useRef, useState } from "react";

import { ToggleGroup, ToggleGroupItem } from "@/components";
import { cn } from "@/lib/utils";

import type { ColourFamily, Shade } from "../../_lib/tailwind-theme";
import { useCopied } from "./use-copied";

const FORMATS = {
  class: { label: "Class", text: (family: string, shade: Shade) => `bg-${family}-${shade.step}` },
  hex: { label: "Hex", text: (_family: string, shade: Shade) => shade.hex },
  oklch: { label: "OKLCH", text: (_family: string, shade: Shade) => shade.oklch },
  variable: { label: "Variable", text: (family: string, shade: Shade) => `var(--color-${family}-${shade.step})` },
} as const;
type Format = keyof typeof FORMATS;

/** The mid step: black text reads on everything lighter, white on everything darker. */
const isLight = (step: string) => Number(step) < 500;

/**
 * Every Tailwind colour as one sheet of swatches. Pick what a click copies;
 * the line above the sheet names the swatch under the pointer. The sheet is one
 * tab stop: the arrow keys move inside it.
 */
export function PaletteGrid({ families }: { families: readonly ColourFamily[] }) {
  const [format, setFormat] = useState<Format>("class");
  const [at, setAt] = useState<readonly [row: number, column: number]>([0, 5]);
  const { copied, copy } = useCopied();
  const sheet = useRef<HTMLDivElement>(null);

  const family = families[at[0]];
  const shade = family?.shades[at[1]];
  const steps = families[0]?.shades ?? [];

  const onKeyDown = (event: KeyboardEvent) => {
    const move = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[event.key];
    if (!move) return;
    event.preventDefault();
    const row = Math.min(families.length - 1, Math.max(0, at[0] + move[0]));
    const column = Math.min(steps.length - 1, Math.max(0, at[1] + move[1]));
    sheet.current?.querySelector<HTMLElement>(`[data-at="${row}-${column}"]`)?.focus();
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="sticky top-header z-10 flex flex-wrap items-center justify-between gap-3 border-b bg-background py-3">
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="size-9 rounded-md border" style={{ backgroundColor: shade?.oklch }} />
          <p aria-live="polite" className="flex flex-col">
            <span className="text-sm font-medium">
              {family?.name} {shade?.step}
            </span>
            <span className="font-mono text-xs text-muted-foreground">
              {copied ? `Copied ${copied}` : family && shade ? FORMATS[format].text(family.name, shade) : ""}
            </span>
          </p>
        </div>
        <ToggleGroup
          aria-label="What a click copies"
          value={[format]}
          onValueChange={(value) => {
            if (value[0]) setFormat(value[0] as Format);
          }}
        >
          {Object.entries(FORMATS).map(([id, { label }]) => (
            <ToggleGroupItem key={id} value={id} size="sm">
              {label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>

      <div ref={sheet} role="group" aria-label="Tailwind colours" onKeyDown={onKeyDown} className="flex flex-col gap-3 sm:gap-1">
        <div aria-hidden="true" className="hidden grid-cols-[calc(var(--spacing)*20)_minmax(0,1fr)] sm:grid">
          <span />
          <span className="grid grid-cols-11">
            {steps.map(({ step }) => (
              <span key={step} className="text-center font-mono text-xs text-muted-foreground">
                {step}
              </span>
            ))}
          </span>
        </div>
        {families.map(({ name, shades }, row) => (
          <div key={name} className="grid items-center gap-1 sm:grid-cols-[calc(var(--spacing)*20)_minmax(0,1fr)] sm:gap-0">
            <span className="text-sm text-muted-foreground">{name}</span>
            <div className="grid grid-cols-11">
              {shades.map((entry, column) => {
                const text = FORMATS[format].text(name, entry);
                const current = at[0] === row && at[1] === column;
                return (
                  <button
                    key={entry.step}
                    type="button"
                    data-at={`${row}-${column}`}
                    tabIndex={current ? 0 : -1}
                    aria-label={`Copy ${text}, ${name} ${entry.step}`}
                    onPointerEnter={() => setAt([row, column])}
                    onFocus={() => setAt([row, column])}
                    onClick={() => copy(text)}
                    className="flex h-10 items-center justify-center focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    style={{ backgroundColor: entry.oklch }}
                  >
                    {/* A square hole marks the swatch being read. */}
                    <span className={cn("size-2", isLight(entry.step) ? "bg-black" : "bg-white", current ? "opacity-100" : "opacity-0")} />
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
