import Link from "next/link";

import { BLUEPRINT_COUNT } from "@/blueprints/registry";
import { ButtonLink } from "@/components";

import { AgentsBackdrop, BlueprintsBackdrop } from "../_components/blueprint/backdrops";
import { AgentFigures } from "../_components/home/agent-figures";
import { BlueprintsTeaser } from "../_components/home/blueprints-teaser";
import { Closing } from "../_components/home/closing";
import { Hero } from "../_components/home/hero";
import { LibraryBrowser } from "../_components/home/library-browser";
import { Section } from "../_components/home/marks";
import { Process } from "../_components/home/process";
import { TokenScroll } from "../_components/home/token-scroll";
import { COMPONENT_SECTIONS } from "../_config/docs-navigation";
import { BASE_KEYWORDS, ogImagePath, pageMetadata, TAGLINE } from "../_config/seo";
import { SITE } from "../_config/site";

const COMPONENT_COUNT = COMPONENT_SECTIONS.flatMap((section) => section.items).length;

export const metadata = pageMetadata({
  title: `${SITE.name}: ${TAGLINE} for React, Tailwind CSS and Base UI`,
  absoluteTitle: true,
  description:
    "Vane is a free, open-source React design system: accessible components, 600+ Tailwind CSS blueprints, token-based theming and TypeScript. Copy, retheme and ship.",
  path: "/",
  keywords: [...BASE_KEYWORDS, "react component library tailwind", "react ui components free", "react blocks"],
  image: ogImagePath("home", "default"),
});

function Heading({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center gap-3 text-center">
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
    <main id="main-content" className="flex flex-1 flex-col overflow-x-clip">
      <Hero componentCount={COMPONENT_COUNT} />

      <div className="mx-auto w-full max-w-page flex-1 border-x border-border">
        <Section aria-labelledby="anatomy-heading">
          <TokenScroll>
            <Heading id="anatomy-heading" eyebrow="Tokens" title="Every value has a name">
              Keep scrolling to edit this file. Change a value once and every component follows.
            </Heading>
          </TokenScroll>
        </Section>

        <Section aria-labelledby="library-heading" className="flex flex-col gap-10 px-4 py-20 md:px-6">
          <Heading id="library-heading" eyebrow="Library" title={`${COMPONENT_COUNT} components, all live`}>
            Every one is a real component with a preview, its variants and a snippet to copy.
          </Heading>
          <LibraryBrowser groups={COMPONENT_SECTIONS} total={COMPONENT_COUNT} />
        </Section>

        <Section aria-labelledby="blueprints-heading" className="flex flex-col gap-10 px-4 py-20 md:px-6">
          <BlueprintsBackdrop />
          <Heading id="blueprints-heading" eyebrow="Blueprints" title={`${BLUEPRINT_COUNT} ready-made blocks`}>
            Image croppers, date pickers, steppers, tables, dialogs and more: built with the same tokens, so they match your theme the moment you paste them in.
          </Heading>
          <BlueprintsTeaser />
        </Section>

        <Section aria-labelledby="agents-heading" className="flex flex-col gap-12 px-4 py-20 md:px-6">
          <AgentsBackdrop />
          <Heading id="agents-heading" eyebrow="Built for agents" title="Why an AI builds correctly with it">
            Most generated UI drifts because nothing tells the model where things go or which values are allowed. Here the answers are in the files.
          </Heading>
          <AgentFigures />
          <div className="flex flex-wrap justify-center gap-3">
            <ButtonLink render={<Link href="/docs/mcp" />}>Connect the MCP server</ButtonLink>
            <ButtonLink render={<Link href="/docs/skill" />} variant="outline">
              Install the skill
            </ButtonLink>
          </div>
        </Section>

        <Section aria-labelledby="process-heading" className="flex flex-col gap-12 px-4 py-20 md:px-6">
          <Heading id="process-heading" eyebrow="The loop" title="Four moves, the same every time">
            Watch an agent work through the rules. It reads, places, styles and verifies, and lands in the same spot every run.
          </Heading>
          <Process />
        </Section>

        <Closing />
      </div>
    </main>
  );
}
