import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { Reveal } from "../blueprint/reveal";
import { Sheet } from "../blueprint/sheet";
import { FocusVisual, LayersVisual, SkillVisual, TokenVisual } from "./agent-visuals";
import { VariantCycler } from "./variant-cycler";

interface Figure {
  label: string;
  title: string;
  body: string;
  visual: ReactNode;
  span: string;
}

const FIGURES: readonly Figure[] = [
  {
    label: "Fig. 02 · Skill",
    title: "A skill file agents actually read",
    body: "One folder lists the structure, the naming and the token rules. An agent loads it first and builds the way a maintainer would.",
    visual: <SkillVisual />,
    span: "lg:col-span-3",
  },
  {
    label: "Fig. 03 · Tokens",
    title: "Tokens, never raw values",
    body: "Colour, radius, shadow and motion are named in two tiers. An agent reaches for bg-primary, not a hex code, and light and dark follow.",
    visual: <TokenVisual />,
    span: "lg:col-span-3",
  },
  {
    label: "Fig. 04 · Variants",
    title: "A finite menu of variants",
    body: "Every option is a TypeScript variant, so the valid choices live in the types.",
    visual: <VariantCycler />,
    span: "lg:col-span-2",
  },
  {
    label: "Fig. 05 · Layers",
    title: "Imports run one way",
    body: "Primitives, then composites, then patterns. A new file has one obvious home.",
    visual: <LayersVisual />,
    span: "lg:col-span-2",
  },
  {
    label: "Fig. 06 · Focus",
    title: "Accessible before styled",
    body: "Base UI supplies keyboard handling, focus and ARIA. The system only styles on top.",
    visual: <FocusVisual />,
    span: "lg:col-span-2",
  },
];

/** Five figures, each a looping drawing of one reason this system suits an AI agent. */
export function AgentFigures() {
  return (
    <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
      {FIGURES.map((figure) => (
        <Reveal as="li" key={figure.title} className={cn("flex", figure.span)}>
          <Sheet label={figure.label} className="w-full" bodyClassName="gap-4 p-4">
            <div inert aria-hidden="true" className="flex min-h-44 flex-1 items-center justify-center rounded-lg border bg-background/80 p-4 shadow-well">
              {figure.visual}
            </div>
            <div className="flex flex-col items-center gap-1 text-center">
              <h3 className="font-medium tracking-tight">{figure.title}</h3>
              <p className="text-sm text-pretty text-muted-foreground">{figure.body}</p>
            </div>
          </Sheet>
        </Reveal>
      ))}
    </ul>
  );
}
