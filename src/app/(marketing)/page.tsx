import Link from "next/link";

import { Badge, ButtonLink } from "@/components";
import { BLUEPRINT_COUNT } from "@/blueprints/registry";

import { AgentCards } from "../_components/home/agent-cards";
import { ComponentTiles } from "../_components/home/component-tiles";
import { HeroDiagram } from "../_components/home/hero-diagram";
import { CornerMarks, Section } from "../_components/home/marks";
import { Workflow } from "../_components/home/workflow";
import { DOCS_NAV } from "../_config/docs-navigation";

const COMPONENT_COUNT = DOCS_NAV.flatMap((section) => section.items).filter(
  (item) => item.href !== "/components",
).length;

const PRINCIPLES = [
  "Accessible by default",
  "Token-driven",
  "Typed variants",
  "Skill file included",
] as const;

function Heading({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="flex max-w-2xl flex-col gap-3">
      <p className="font-mono text-xs tracking-wide text-muted-foreground uppercase">{eyebrow}</p>
      <h2 id={id} className="text-3xl font-semibold tracking-tight text-balance md:text-4xl">
        {title}
      </h2>
      {children ? <p className="text-pretty text-muted-foreground">{children}</p> : null}
    </div>
  );
}

export default function HomePage() {
  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <div className="mx-auto w-full max-w-page flex-1 border-x border-border">
        <Section className="grid items-center gap-10 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-[1.1fr_1fr]">
          <div className="flex flex-col items-start gap-6">
            <ul aria-label="Highlights" className="flex flex-wrap gap-2">
              {PRINCIPLES.map((item) => (
                <li key={item}>
                  <Badge variant="outline">{item}</Badge>
                </li>
              ))}
            </ul>
            <h1 className="text-5xl leading-[1.02] font-semibold tracking-tighter text-balance md:text-7xl">
              A design system people and agents can both read.
            </h1>
            <p className="max-w-xl text-lg text-pretty text-muted-foreground md:text-xl">
              Accessible components on Base UI and Tailwind CSS. Every colour, radius and shadow is a
              token, and the folder structure, the naming and the rules are written down, so an AI
              agent builds with it the way a maintainer would.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <ButtonLink render={<Link href="/components" />} size="lg">
                Browse {COMPONENT_COUNT} components
              </ButtonLink>
              <ButtonLink render={<Link href="/blueprints" />} variant="outline" size="lg">
                See {BLUEPRINT_COUNT} blueprints
              </ButtonLink>
            </div>
          </div>
          <div className="relative mx-auto hidden w-full max-w-xl lg:block">
            <CornerMarks kinds={["plus", "x", "star", "plus"]} className="m-3" />
            <HeroDiagram className="w-full" />
          </div>
        </Section>

        <Section aria-labelledby="agents-heading" className="flex flex-col gap-12 px-4 py-20 md:px-6">
          <Heading id="agents-heading" eyebrow="Built for agents" title="Why an AI builds correctly with it">
            Most generated UI drifts because nothing tells the model where things go or which values
            are allowed. Here the answers are in the files.
          </Heading>
          <AgentCards />
        </Section>

        <Section aria-labelledby="workflow-heading" className="flex flex-col gap-12 bg-surface px-4 py-20 md:px-6">
          <Heading id="workflow-heading" eyebrow="The loop" title="Four moves, the same every time" />
          <Workflow />
        </Section>

        <Section aria-labelledby="components-heading" className="flex flex-col gap-12 px-4 py-20 md:px-6">
          <Heading id="components-heading" eyebrow="Library" title={`${COMPONENT_COUNT} components, all live`}>
            Every one is a real component with a preview, its variants and a snippet to copy.
          </Heading>
          <ComponentTiles />
        </Section>

        <Section aria-labelledby="cta-heading" className="relative flex flex-col items-center gap-6 px-4 py-24 text-center md:px-6">
          <h2 id="cta-heading" className="max-w-2xl text-4xl font-semibold tracking-tighter text-balance md:text-6xl">
            Start with the button.
          </h2>
          <p className="max-w-md text-pretty text-muted-foreground">
            Light from above, one set of tokens, nothing to second-guess.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <ButtonLink render={<Link href="/components/button" />} size="lg">
              Open the button docs
            </ButtonLink>
            <ButtonLink render={<Link href="/components" />} variant="outline" size="lg">
              All components
            </ButtonLink>
          </div>
        </Section>
      </div>
    </main>
  );
}
