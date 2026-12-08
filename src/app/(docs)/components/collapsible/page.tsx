import type { Metadata } from "next";

import {
  Button,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components";
import { ChevronDownIcon } from "@/icons";

import { ApiTable, type ApiRow } from "../../../_components/docs/api-table";
import { CodeBlock } from "../../../_components/docs/code-block";
import { ComponentShowcase } from "../../../_components/docs/component-showcase";
import { ComponentPreview } from "../../../_components/docs/component-preview";
import type { TocItem } from "../../../_components/docs/docs.types";
import { DocsPage } from "../../../_components/docs/docs-page";
import { DocsSection } from "../../../_components/docs/docs-section";
import { CollapsibleControlledExample } from "./_examples/collapsible-controlled";

export const metadata: Metadata = {
  title: "Collapsible",
  description: "Shows and hides one panel.",
};

const SECTIONS = {
  anatomy: { id: "anatomy", title: "Anatomy" },
  open: { id: "default-open", title: "Open by default" },
  controlled: { id: "controlled", title: "Controlled" },
  accessibility: { id: "accessibility", title: "Accessibility" },
  api: { id: "api", title: "API" },
  usage: { id: "usage", title: "Usage" },
} as const satisfies Record<string, TocItem>;

const API: readonly ApiRow[] = [
  { part: "Collapsible", wraps: "Collapsible.Root", props: "None" },
  { part: "CollapsibleTrigger", wraps: "Collapsible.Trigger", props: "None" },
  { part: "CollapsibleContent", wraps: "Collapsible.Panel", props: "None" },
];

export default function CollapsiblePage() {
  return (
    <DocsPage
      title="Collapsible"
      description="Shows and hides one panel. Built on Base UI Collapsible."
      toc={Object.values(SECTIONS)}
    >
      <ComponentShowcase
        slug="collapsible"
        code={`
        <Collapsible className="mx-auto w-full max-w-sm gap-2">
          <CollapsibleTrigger render={<Button variant="outline" />}>
            Recovery keys
            <ChevronDownIcon className="transition-transform duration-normal ease-standard group-data-panel-open:rotate-180" />
          </CollapsibleTrigger>
          <CollapsibleContent>
            <ul className="flex flex-col gap-1 rounded-md border p-3 font-mono text-sm">
              <li>alien-bean-pasta</li>
              <li>wild-irish-burrito</li>
              <li>horse-battery-staple</li>
            </ul>
          </CollapsibleContent>
        </Collapsible>`}
      >
                <ComponentPreview className="flex-col items-stretch">
                  <Collapsible className="mx-auto w-full max-w-sm gap-2">
                    <CollapsibleTrigger render={<Button variant="outline" />}>
                      Recovery keys
                      <ChevronDownIcon className="transition-transform duration-normal ease-standard group-data-panel-open:rotate-180" />
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <ul className="flex flex-col gap-1 rounded-md border p-3 font-mono text-sm">
                        <li>alien-bean-pasta</li>
                        <li>wild-irish-burrito</li>
                        <li>horse-battery-staple</li>
                      </ul>
                    </CollapsibleContent>
                  </Collapsible>
                </ComponentPreview>
      
      </ComponentShowcase>



      <DocsSection section={SECTIONS.anatomy}>
        <CodeBlock
          code={`
<Collapsible>
  <CollapsibleTrigger />
  <CollapsibleContent />
</Collapsible>`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.open} description="Use defaultOpen to start expanded.">
        <ComponentPreview className="flex-col items-stretch">
          <Collapsible defaultOpen className="mx-auto w-full max-w-sm gap-2">
            <CollapsibleTrigger render={<Button variant="ghost" size="sm" />}>
              Release notes
            </CollapsibleTrigger>
            <CollapsibleContent>
              <p className="text-sm text-muted-foreground">
                Added Accordion, Tabs and Toast. Fixed focus rings in dark mode.
              </p>
            </CollapsibleContent>
          </Collapsible>
        </ComponentPreview>
        <CodeBlock
          code={`
<Collapsible defaultOpen className="mx-auto w-full max-w-sm gap-2">
  <CollapsibleTrigger render={<Button variant="ghost" size="sm" />}>
    Release notes
  </CollapsibleTrigger>
  <CollapsibleContent>
    <p className="text-sm text-muted-foreground">
      Added Accordion, Tabs and Toast. Fixed focus rings in dark mode.
    </p>
  </CollapsibleContent>
</Collapsible>`}
        />
      </DocsSection>

      <DocsSection
        section={SECTIONS.controlled}
        description="Own the state with open and onOpenChange, e.g. to change the trigger label."
      >
        <ComponentPreview className="flex-col items-stretch">
          <CollapsibleControlledExample />
        </ComponentPreview>
        <CodeBlock
          code={`
"use client";

import { useState } from "react";

import {
  Button,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components";

export function CollapsibleControlledExample() {
  const [open, setOpen] = useState(false);

  return (
    <Collapsible
      open={open}
      onOpenChange={setOpen}
      className="mx-auto w-full max-w-sm gap-2"
    >
      <CollapsibleTrigger render={<Button variant="secondary" size="sm" />}>
        {open ? "Hide filters" : "Show filters"}
      </CollapsibleTrigger>
      <CollapsibleContent>
        <p className="text-sm text-muted-foreground">
          Filters are {open ? "visible" : "hidden"}.
        </p>
      </CollapsibleContent>
    </Collapsible>
  );
}`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.accessibility}>
        <ul className="flex list-disc flex-col gap-2 pl-5 text-muted-foreground">
          <li>
            The trigger is a <code>&lt;button&gt;</code> with <code>aria-expanded</code> and{" "}
            <code>aria-controls</code> pointing at the content.
          </li>
          <li>Enter and Space toggle it.</li>
          <li>Compose the trigger with <code>Button</code> via <code>render</code>, never a nested button.</li>
          <li>The height animation is disabled when the user prefers reduced motion.</li>
        </ul>
      </DocsSection>

      <DocsSection
        section={SECTIONS.api}
        description="Every Base UI prop passes through. The parts below add none of their own."
      >
        <ApiTable rows={API} />
        <p className="text-sm text-muted-foreground">
          Full prop list:{" "}
          <a
            href="https://base-ui.com/react/components/collapsible"
            className="underline underline-offset-4 hover:text-foreground"
          >
            Base UI Collapsible
          </a>
          .
        </p>
      </DocsSection>

      <DocsSection section={SECTIONS.usage}>
        <CodeBlock
          code={`
import {
  Button,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components";

<Collapsible>
  <CollapsibleTrigger render={<Button variant="ghost" />}>
    Show details
  </CollapsibleTrigger>
  <CollapsibleContent>Details</CollapsibleContent>
</Collapsible>`}
        />
      </DocsSection>
    </DocsPage>
  );
}

/** Our parts, the Base UI part each wraps, and the props we add on top. */
