import type { ReactNode } from "react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components";
import { cn } from "@/lib/utils";

import { FocusVisual, LayersVisual, SkillVisual, TokenVisual } from "./agent-visuals";
import { CornerMarks, type MarkKind } from "./marks";
import { VariantCycler } from "./variant-cycler";

interface AgentCard {
  title: string;
  body: string;
  visual: ReactNode;
  span: string;
  marks: readonly [MarkKind, MarkKind, MarkKind, MarkKind];
}

const CARDS: readonly AgentCard[] = [
  {
    title: "A skill file agents actually read",
    body: "One folder lists the structure, the naming and the token rules. An agent loads it first and builds the way a maintainer would.",
    visual: <SkillVisual />,
    span: "lg:col-span-3",
    marks: ["plus", "plus", "plus", "star"],
  },
  {
    title: "Tokens, never raw values",
    body: "Colour, radius, shadow and motion are named in two tiers. An agent reaches for bg-primary, not a hex code, and light and dark follow.",
    visual: <TokenVisual />,
    span: "lg:col-span-3",
    marks: ["star", "plus", "plus", "plus"],
  },
  {
    title: "A finite menu of variants",
    body: "Every option is a TypeScript variant, so the valid choices live in the types and nothing has to be guessed.",
    visual: <VariantCycler />,
    span: "lg:col-span-2",
    marks: ["plus", "x", "plus", "plus"],
  },
  {
    title: "Imports run one way",
    body: "Primitives, then composites, then patterns. Each layer imports only from below, so a new file has one obvious home.",
    visual: <LayersVisual />,
    span: "lg:col-span-2",
    marks: ["plus", "plus", "x", "plus"],
  },
  {
    title: "Accessible before styled",
    body: "Base UI supplies keyboard handling, focus and ARIA. The system only styles on top, so generated code starts out accessible.",
    visual: <FocusVisual />,
    span: "lg:col-span-2",
    marks: ["plus", "plus", "plus", "x"],
  },
];

/** Five cards, each with a looping illustration of one reason this system is easy for an agent to use. */
export function AgentCards() {
  return (
    <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-6">
      {CARDS.map((card) => (
        <li key={card.title} className={cn("relative flex", card.span)}>
          <CornerMarks kinds={card.marks} />
          <Card as="div" className="w-full">
            <CardHeader>
              <CardTitle as="h3">{card.title}</CardTitle>
              <CardDescription>{card.body}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              <div
                inert
                aria-hidden="true"
                className="flex h-full min-h-44 items-center justify-center rounded-lg border bg-background p-4 shadow-well"
              >
                {card.visual}
              </div>
            </CardContent>
          </Card>
        </li>
      ))}
    </ul>
  );
}
