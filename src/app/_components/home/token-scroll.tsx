"use client";

import type { CSSProperties } from "react";

import { Badge, Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Input, Slider, Switch } from "@/components";
import { useScrollProgress } from "@/hooks";
import { buildVars, hslToHex } from "@/lib/theme";
import { cn } from "@/lib/utils";

import { TokensBackdrop } from "../blueprint/backdrops";
import { CornerMarks } from "./marks";

const PHASES = [
  { name: "Radius", token: "--ds-radius-md", note: "One token sets every corner." },
  { name: "Colour", token: "--ds-color-primary", note: "Named by intent. An accent is one override." },
  { name: "Spacing", token: "--spacing", note: "A 4px unit under every gap and height." },
] as const;

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

/** Splits overall progress into the active phase and how far through it we are. */
function locate(progress: number) {
  const scaled = progress * PHASES.length;
  const index = Math.min(PHASES.length - 1, Math.floor(scaled));
  return { index, local: clamp(scaled - index) };
}

/**
 * Scrolling scrubs three tokens on a real piece of UI. The track is tall and
 * the stage inside it is pinned; scroll position becomes the value of the
 * token being shown (radius, then an accent hue, then the spacing unit), set
 * as CSS variables on a wrapper, so the components are not mocked.
 */
export function TokenScroll() {
  const { ref, progress } = useScrollProgress<HTMLDivElement>();
  const { index, local } = locate(progress);

  const radius = index === 0 ? ease(local) * 28 : 28;
  const hue = index === 0 ? null : index === 1 ? 262 + local * 300 : 562;
  const accent = hue === null ? null : hslToHex(hue, 0.78, 0.52);
  const spacing = index === 2 ? 4 + ease(local) * 2.5 : 4;

  const vars = {
    ...buildVars({ accent, tone: "neutral", radius: Math.round(radius) }),
    // `-inner` is derived from md at :root, so it must be derived again here.
    "--ds-radius-md-inner": "max(0rem, calc(var(--ds-radius-md) - 1px))",
    "--ds-radius-xl-inner": "max(0rem, calc(var(--ds-radius-xl) - 1px))",
    "--spacing": `${spacing}px`,
  } as CSSProperties;

  const readout = index === 0 ? `${Math.round(radius)}px` : index === 1 ? (accent ?? "ink").toUpperCase() : `${spacing.toFixed(1)}px`;

  return (
    <div ref={ref} className="relative -mx-4 h-[420vh] md:-mx-6">
      <div className="sticky top-header isolate flex h-below-header items-center overflow-hidden px-4 md:px-6">
        <TokensBackdrop />
        <div className="mx-auto grid w-full max-w-6xl items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          {/* Left: what is being scrubbed */}
          <div className="flex flex-col gap-6 lg:gap-10">
            <ol className="flex gap-6 lg:flex-col lg:gap-3">
              {PHASES.map((phase, i) => (
                <li key={phase.name} className={cn("flex items-baseline gap-3 transition-opacity duration-slow ease-standard", i === index ? "opacity-100" : "opacity-25")}>
                  <span className="font-mono text-xs">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-xl font-semibold tracking-tight md:text-4xl">{phase.name}</span>
                </li>
              ))}
            </ol>
            <div className="flex flex-col gap-2">
              <p aria-live="off" className="font-mono text-6xl leading-none font-semibold tracking-tighter tabular-nums md:text-8xl">
                {readout}
              </p>
              <p className="font-mono text-sm text-muted-foreground">{PHASES[index]?.token}</p>
              <p className="max-w-sm text-pretty text-muted-foreground">{PHASES[index]?.note}</p>
            </div>
            <div aria-hidden="true" className="relative h-px w-full max-w-sm bg-border">
              <span className="absolute inset-y-0 left-0 w-full origin-left bg-foreground" style={{ transform: `scaleX(${progress})`, height: 1 }} />
              {[0, 1 / 3, 2 / 3, 1].map((tick) => (
                <span key={tick} className="absolute -top-1 h-2 w-px bg-foreground" style={{ left: `${tick * 100}%` }} />
              ))}
            </div>
          </div>

          {/* Right: the real thing, wearing those values */}
          <div className="relative">
            <CornerMarks kinds={["plus", "plus", "plus", "plus"]} className="m-0" />
            <div inert style={vars} className="relative flex items-center justify-center border border-dashed p-6 md:p-10">
              <Card className="w-full max-w-sm">
                <CardHeader>
                  <CardTitle as="h3">New project</CardTitle>
                  <CardDescription>Every value in this card is a token.</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                  <Input aria-label="Project name" placeholder="Project name" tabIndex={-1} readOnly />
                  <div className="flex items-center justify-between">
                    <Badge variant="outline">Private</Badge>
                    <Switch aria-label="Notifications" defaultChecked tabIndex={-1} />
                  </div>
                  <Slider defaultValue={[58]} getAriaLabel={() => "Capacity"} />
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" size="sm" tabIndex={-1}>
                      Cancel
                    </Button>
                    <Button size="sm" tabIndex={-1}>
                      Create
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
