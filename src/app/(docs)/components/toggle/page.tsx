import type { Metadata } from "next";

import { Toggle } from "@/components";
import { MenuIcon, MoonIcon } from "@/icons";

import { ApiTable, type ApiRow } from "../../../_components/docs/api-table";
import { CodeBlock } from "../../../_components/docs/code-block";
import { ComponentShowcase } from "../../../_components/docs/component-showcase";
import { ComponentPreview } from "../../../_components/docs/component-preview";
import type { TocItem } from "../../../_components/docs/docs.types";
import { DocsPage } from "../../../_components/docs/docs-page";
import { DocsSection } from "../../../_components/docs/docs-section";

import { ToggleControlledExample } from "./_examples/toggle-controlled";

export const metadata: Metadata = {
  title: "Toggle",
  description: "A two-state button that can be on or off.",
};

const SECTIONS = {
  variants: { id: "variants", title: "Variants" },
  sizes: { id: "sizes", title: "Sizes" },
  icons: { id: "icons", title: "With icons" },
  disabled: { id: "disabled", title: "Disabled" },
  controlled: { id: "controlled", title: "Controlled" },
  accessibility: { id: "accessibility", title: "Accessibility" },
  api: { id: "api", title: "API" },
  usage: { id: "usage", title: "Usage" },
} as const satisfies Record<string, TocItem>;

const API: readonly ApiRow[] = [
  {
    part: "Toggle",
    wraps: "Toggle",
    props: "variant: ghost | outline (default ghost); size: sm | md | lg (default md).",
  },
];

export default function TogglePage() {
  return (
    <DocsPage
      title="Toggle"
      description="A two-state button that can be on or off. Built on Base UI Toggle."
      toc={Object.values(SECTIONS)}
    >
      <ComponentShowcase
        slug="toggle"
        code={`
        <Toggle aria-label="Dark mode">
          <MoonIcon />
        </Toggle>
        <Toggle defaultPressed>Wrap lines</Toggle>`}
      >
                <ComponentPreview>
                  <Toggle aria-label="Dark mode">
                    <MoonIcon />
                  </Toggle>
                  <Toggle defaultPressed>Wrap lines</Toggle>
                </ComponentPreview>
      
      </ComponentShowcase>



      <DocsSection section={SECTIONS.variants} description="The pressed state fills the toggle with the muted token in both variants.">
        <ComponentPreview>
          <Toggle variant="ghost" defaultPressed>
            Ghost
          </Toggle>
          <Toggle variant="outline" defaultPressed>
            Outline
          </Toggle>
        </ComponentPreview>
        <CodeBlock code={`
<Toggle variant="ghost" defaultPressed>
  Ghost
</Toggle>
<Toggle variant="outline" defaultPressed>
  Outline
</Toggle>`} />
      </DocsSection>

      <DocsSection section={SECTIONS.sizes} description="Heights match Button: sm, md (default) and lg.">
        <ComponentPreview>
          <Toggle variant="outline" size="sm">
            Small
          </Toggle>
          <Toggle variant="outline" size="md">
            Medium
          </Toggle>
          <Toggle variant="outline" size="lg">
            Large
          </Toggle>
        </ComponentPreview>
        <CodeBlock code={`
<Toggle variant="outline" size="sm">
  Small
</Toggle>
<Toggle variant="outline" size="md">
  Medium
</Toggle>
<Toggle variant="outline" size="lg">
  Large
</Toggle>`} />
      </DocsSection>

      <DocsSection section={SECTIONS.icons} description="Icon-only toggles need an aria-label.">
        <ComponentPreview>
          <Toggle variant="outline" aria-label="Show sidebar">
            <MenuIcon />
          </Toggle>
          <Toggle variant="outline">
            <MoonIcon />
            Night shift
          </Toggle>
        </ComponentPreview>
        <CodeBlock code={`
<Toggle variant="outline" aria-label="Show sidebar">
  <MenuIcon />
</Toggle>
<Toggle variant="outline">
  <MoonIcon />
  Night shift
</Toggle>`} />
      </DocsSection>

      <DocsSection section={SECTIONS.disabled}>
        <ComponentPreview>
          <Toggle disabled>Disabled</Toggle>
          <Toggle variant="outline" defaultPressed disabled>
            Pressed and disabled
          </Toggle>
        </ComponentPreview>
        <CodeBlock code={`
<Toggle disabled>Disabled</Toggle>
<Toggle variant="outline" defaultPressed disabled>
  Pressed and disabled
</Toggle>`} />
      </DocsSection>

      <DocsSection section={SECTIONS.controlled} description="Pass pressed and onPressedChange to own the state.">
        <ComponentPreview>
          <ToggleControlledExample />
        </ComponentPreview>
        <CodeBlock code={`
"use client";

import { useState } from "react";

import { Toggle } from "@/components";

export function ToggleControlledExample() {
  const [pinned, setPinned] = useState(false);

  return (
    <div className="flex items-center gap-3">
      <Toggle variant="outline" pressed={pinned} onPressedChange={setPinned}>
        Pin note
      </Toggle>
      <p className="text-sm text-muted-foreground">
        The note is {pinned ? "pinned" : "not pinned"}.
      </p>
    </div>
  );
}`} />
      </DocsSection>

      <DocsSection section={SECTIONS.accessibility}>
        <ul className="flex list-disc flex-col gap-2 pl-5 text-muted-foreground">
          <li>
            Renders a native <code>&lt;button&gt;</code> with <code>aria-pressed</code>; Enter and
            Space toggle it.
          </li>
          <li>Keep the label the same in both states; the pressed state is announced for you.</li>
          <li>Icon-only toggles need an <code>aria-label</code>.</li>
          <li>Visible focus ring from the <code>ring</code> token.</li>
        </ul>
      </DocsSection>

      <DocsSection section={SECTIONS.api} description="All other props pass through to Base UI Toggle.">
        <ApiTable rows={API} />
        <p className="text-sm text-muted-foreground">
          See the{" "}
          <a
            href="https://base-ui.com/react/components/toggle"
            className="font-medium text-foreground underline underline-offset-4"
          >
            Base UI Toggle docs
          </a>{" "}
          for every prop and data attribute.
        </p>
      </DocsSection>

      <DocsSection
        section={SECTIONS.usage}
        description="For a set of related toggles, use ToggleGroup instead."
      >
        <CodeBlock
          code={`
import { Toggle } from "@/components";

<Toggle defaultPressed onPressedChange={(pressed) => save(pressed)}>
  Wrap lines
</Toggle>`}
        />
      </DocsSection>
    </DocsPage>
  );
}

/** Our parts, the Base UI part each wraps, and the props we add on top. */
