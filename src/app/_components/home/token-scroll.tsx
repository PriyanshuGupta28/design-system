"use client";

import type { CSSProperties, ReactNode } from "react";

import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Checkbox,
  Input,
  Slider,
  Switch,
  ToggleGroup,
  ToggleGroupItem,
} from "@/components";
import { useScrollProgress, useThemeCustomization } from "@/hooks";
import { buildVars, hslToHex } from "@/lib/theme";
import { cn } from "@/lib/utils";

const NOTES = ["One token rounds every corner.", "One token colours every control.", "One token sets every gap and height."] as const;

const RADIUS_END = 16;
const SPACING_START = 4;
const SPACING_END = 5.5;
/* Red-orange round to blue: the sweep never passes through purple. */
const HUE_START = 12;
const HUE_SWEEP = 200;

const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

/** Which token is being edited, and how far through its change we are. The last fifth of each turn holds still. */
function locate(progress: number) {
  const scaled = progress * NOTES.length;
  const index = Math.min(NOTES.length - 1, Math.floor(scaled));
  return { index, local: ease(Math.min(1, (scaled - index) * 1.25)) };
}

/** One declaration in the file. The one being edited is at full strength, with a caret after its value. */
function Declaration({ name, active, children }: { name: string; active: boolean; children: ReactNode }) {
  return (
    <span className={cn("block pl-[2ch] transition-colors duration-normal ease-standard", active ? "text-foreground" : "text-muted-foreground")}>
      {name}: <span className={cn(active && "font-semibold")}>{children}</span>;
      <span aria-hidden="true" className={cn("ml-1 inline-block h-[1em] w-0.5 translate-y-[0.15em] bg-foreground", active ? "animate-caret" : "opacity-0")} />
    </span>
  );
}

/**
 * Scrolling edits a CSS file. The track is tall and the stage inside it is
 * pinned, heading included; scroll position becomes the value of the token
 * being edited (radius, then colour, then the spacing unit). The same values
 * are set as CSS variables on the wrapper around the components, so nothing
 * on the right is mocked. It starts from the visitor's own theme. Phones get a
 * shorter card, because the whole stage has to fit one small screen.
 */
export function TokenScroll({ children }: { children: ReactNode }) {
  const { ref, progress } = useScrollProgress<HTMLDivElement>();
  const { customization } = useThemeCustomization();
  const { index, local } = locate(progress);

  const radius = Math.round(index === 0 ? customization.radius + local * (RADIUS_END - customization.radius) : RADIUS_END);
  const accent = index === 0 ? customization.accent : hslToHex(HUE_START + (index === 1 ? local : 1) * HUE_SWEEP, 0.72, 0.5);
  const spacing = index === 2 ? SPACING_START + local * (SPACING_END - SPACING_START) : SPACING_START;

  const vars = {
    ...buildVars({ accent, tone: customization.tone, radius }),
    // `-inner` and `-inset` are derived at :root, so they must be derived again here.
    "--ds-radius-md-inner": "max(0rem, calc(var(--ds-radius-md) - 1px))",
    "--ds-radius-xl-inner": "max(0rem, calc(var(--ds-radius-xl) - 1px))",
    "--ds-radius-md-inset": "max(0rem, calc(var(--ds-radius-md) - 3px))",
    "--spacing": `${spacing}px`,
  } as CSSProperties;

  return (
    <div ref={ref} className="relative h-[340vh]">
      <div className="sticky top-header flex h-below-header flex-col items-center justify-center gap-4 overflow-hidden px-4 pb-4 sm:gap-6 md:gap-10 md:px-6 md:pb-6">
        {children}

        <div className="grid w-full max-w-6xl items-center gap-4 sm:gap-6 lg:min-h-96 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
          <div className="flex flex-col gap-3 lg:gap-5">
            <pre className="font-mono text-sm leading-relaxed sm:text-base lg:text-lg xl:text-2xl">
              <code>
                <span className="block text-muted-foreground">{":root {"}</span>
                <Declaration name="--ds-radius-md" active={index === 0}>
                  {radius}px
                </Declaration>
                <Declaration name="--ds-color-primary" active={index === 1}>
                  {accent ? (
                    accent.toUpperCase()
                  ) : (
                    <>
                      <span className="dark:hidden">#09090B</span>
                      <span className="hidden dark:inline">#FAFAFA</span>
                    </>
                  )}
                </Declaration>
                <Declaration name="--spacing" active={index === 2}>
                  {spacing.toFixed(1)}px
                </Declaration>
                <span className="block text-muted-foreground">{"}"}</span>
              </code>
            </pre>
            <p className="hidden text-pretty text-muted-foreground sm:block lg:text-lg">{NOTES[index]}</p>
          </div>

          <div inert style={vars} className="grid items-center gap-4 sm:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
            <Card>
              <CardHeader>
                <CardTitle as="h3">New project</CardTitle>
                <CardDescription className="hidden sm:block">Private until you share it.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <Input aria-label="Project name" placeholder="Project name" readOnly />
                <div className="flex items-center justify-between">
                  <Badge variant="outline">Private</Badge>
                  <Switch aria-label="Private" defaultChecked />
                </div>
                <Slider defaultValue={[58]} getAriaLabel={() => "Capacity"} className="hidden sm:flex" />
                <div className="flex justify-end gap-2">
                  <Button variant="outline" size="sm">
                    Cancel
                  </Button>
                  <Button size="sm">Create</Button>
                </div>
              </CardContent>
            </Card>

            <div className="hidden flex-col gap-4 sm:flex">
              <ToggleGroup aria-label="Range" defaultValue={["week"]} className="self-start">
                <ToggleGroupItem value="day">Day</ToggleGroupItem>
                <ToggleGroupItem value="week">Week</ToggleGroupItem>
                <ToggleGroupItem value="month">Month</ToggleGroupItem>
              </ToggleGroup>
              <Card>
                <CardContent className="gap-4">
                  {["Copy written", "Images added", "Domain connected"].map((task, i) => (
                    <div key={task} className="flex items-center gap-3">
                      <Checkbox aria-label={task} defaultChecked={i < 2} />
                      <span>{task}</span>
                    </div>
                  ))}
                  <Button>Publish</Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
