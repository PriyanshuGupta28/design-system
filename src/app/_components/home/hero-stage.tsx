"use client";

import { Badge, Button, Input, Slider, Switch } from "@/components";
import { useThemeCustomization } from "@/hooks";
import { TONES } from "@/lib/theme";

import { SheetGrid } from "../blueprint/sheet";
import { CornerMarks } from "./marks";
import { HeroDiagram } from "./hero-diagram";

/** One line of the token readout: a name, its live value and a dot that pings when it changes. */
function TokenRow({ name, value }: { name: string; value: string }) {
  return (
    <li className="flex items-center justify-between gap-3 border-b border-dashed py-2 last:border-b-0">
      <code className="font-mono text-xs text-muted-foreground">{name}</code>
      <span key={value} className="font-mono text-xs text-foreground [animation:ds-fade-up_400ms_ease-out_both]">
        {value}
      </span>
    </li>
  );
}

/**
 * The hero's drawing board: real components on the left, the blueprint that
 * keeps redrawing itself in the middle, and the tokens behind it on the right.
 * Change the accent, tone or radius (hero swatches or the header's palette
 * button) and the specimen and the readout follow at once.
 */
export function HeroStage() {
  const { customization } = useThemeCustomization();
  const { accent, tone, radius } = customization;

  return (
    <div className="relative mx-auto w-full max-w-6xl rounded-2xl border bg-background/70 backdrop-blur-sm">
      <CornerMarks kinds={["plus", "plus", "star", "plus"]} />
      <SheetGrid className="rounded-2xl" />
      <div className="relative grid items-stretch gap-6 p-4 md:p-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)_minmax(0,1fr)]">
        {/* Live specimen */}
        <section aria-label="Live components" className="flex flex-col gap-4 rounded-xl border bg-surface p-4 shadow-well">
          <header className="flex items-center justify-between font-mono text-[11px] tracking-wide text-muted-foreground uppercase">
            <span>Live</span>
            <span className="inline-flex items-center gap-1.5">
              <span aria-hidden="true" className="size-1.5 animate-blink rounded-full bg-foreground" />
              Real components
            </span>
          </header>
          <div className="flex flex-wrap items-center gap-2">
            <Button size="sm">Deploy</Button>
            <Button size="sm" variant="secondary">
              Preview
            </Button>
            <Button size="sm" variant="outline">
              Share
            </Button>
          </div>
          <Input aria-label="Email" placeholder="you@company.com" defaultValue="" />
          <div className="flex items-center justify-between">
            <Badge variant="outline">Accessible</Badge>
            <Switch aria-label="Notifications" defaultChecked />
          </div>
          <Slider defaultValue={[62]} getAriaLabel={() => "Volume"} />
        </section>

        {/* The drawing */}
        <div className="relative flex items-center justify-center py-2">
          <HeroDiagram className="w-full max-w-md" />
        </div>

        {/* Tokens behind it */}
        <section aria-label="Tokens" className="flex flex-col gap-3 rounded-xl border bg-surface p-4 shadow-well">
          <header className="flex items-center justify-between font-mono text-[11px] tracking-wide text-muted-foreground uppercase">
            <span>Tokens</span>
            <span>:root</span>
          </header>
          <ul className="flex flex-col">
            <TokenRow name="--ds-color-primary" value={accent ?? "ink"} />
            <TokenRow name="--ds-radius-md" value={`${radius}px`} />
            <TokenRow name="--ds-radius-lg" value={`${Math.round(radius * 1.5)}px`} />
            <TokenRow name="--palette-neutral" value={TONES[tone].label.toLowerCase()} />
            <TokenRow name="--ds-shadow-popup" value="lit" />
          </ul>
          <p className="mt-auto text-xs text-pretty text-muted-foreground">
            Change one token and every component below follows. Try the swatches above, or open the palette in the header.
          </p>
        </section>

      </div>
    </div>
  );
}
