import type { Metadata } from "next";

import { ToggleGroup, ToggleGroupItem } from "@/components";
import { MonitorIcon, MoonIcon, SunIcon } from "@/icons";

import { ApiTable, type ApiRow } from "../../../_components/docs/api-table";
import { CodeBlock } from "../../../_components/docs/code-block";
import { ComponentShowcase } from "../../../_components/docs/component-showcase";
import { ComponentPreview } from "../../../_components/docs/component-preview";
import type { TocItem } from "../../../_components/docs/docs.types";
import { DocsPage } from "../../../_components/docs/docs-page";
import { DocsSection } from "../../../_components/docs/docs-section";

import { ToggleGroupControlledExample } from "./_examples/toggle-group-controlled";

export const metadata: Metadata = {
  title: "Toggle Group",
  description: "A set of toggles with single or multiple selection.",
};

const SECTIONS = {
  anatomy: { id: "anatomy", title: "Anatomy" },
  multiple: { id: "multiple", title: "Multiple selection" },
  sizes: { id: "sizes", title: "Sizes" },
  icons: { id: "icons", title: "Icon-only items" },
  disabled: { id: "disabled", title: "Disabled" },
  controlled: { id: "controlled", title: "Controlled" },
  accessibility: { id: "accessibility", title: "Accessibility" },
  api: { id: "api", title: "API" },
  usage: { id: "usage", title: "Usage" },
} as const satisfies Record<string, TocItem>;

const API: readonly ApiRow[] = [
  { part: "ToggleGroup", wraps: "ToggleGroup", props: "None. value and defaultValue are always arrays." },
  { part: "ToggleGroupItem", wraps: "Toggle", props: "size: sm | md (default md). Needs a value." },
];

export default function ToggleGroupPage() {
  return (
    <DocsPage
      title="Toggle Group"
      description="A set of toggles with single or multiple selection. Built on Base UI ToggleGroup."
      toc={Object.values(SECTIONS)}
    >
      <p className="text-muted-foreground">One item can be pressed at a time by default.</p>
      <ComponentShowcase
        slug="toggle-group"
        code={`
        <ToggleGroup aria-label="Text alignment" defaultValue={["left"]}>
          <ToggleGroupItem value="left">Left</ToggleGroupItem>
          <ToggleGroupItem value="center">Center</ToggleGroupItem>
          <ToggleGroupItem value="right">Right</ToggleGroupItem>
        </ToggleGroup>`}
      >
                <ComponentPreview>
                  <ToggleGroup aria-label="Text alignment" defaultValue={["left"]}>
                    <ToggleGroupItem value="left">Left</ToggleGroupItem>
                    <ToggleGroupItem value="center">Center</ToggleGroupItem>
                    <ToggleGroupItem value="right">Right</ToggleGroupItem>
                  </ToggleGroup>
                </ComponentPreview>
      
      </ComponentShowcase>



      <DocsSection section={SECTIONS.anatomy}>
        <CodeBlock
          code={`
<ToggleGroup>
  <ToggleGroupItem />
</ToggleGroup>`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.multiple} description="Add multiple to let several items be pressed at once.">
        <ComponentPreview>
          <ToggleGroup aria-label="Text style" multiple defaultValue={["bold", "underline"]}>
            <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
            <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
            <ToggleGroupItem value="underline">Underline</ToggleGroupItem>
          </ToggleGroup>
        </ComponentPreview>
        <CodeBlock code={`
<ToggleGroup aria-label="Text style" multiple defaultValue={["bold", "underline"]}>
  <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
  <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
  <ToggleGroupItem value="underline">Underline</ToggleGroupItem>
</ToggleGroup>`} />
      </DocsSection>

      <DocsSection section={SECTIONS.sizes} description="Items come in sm and md (default).">
        <ComponentPreview className="flex-col">
          <ToggleGroup aria-label="Range (small)" defaultValue={["week"]}>
            <ToggleGroupItem size="sm" value="day">Day</ToggleGroupItem>
            <ToggleGroupItem size="sm" value="week">Week</ToggleGroupItem>
            <ToggleGroupItem size="sm" value="month">Month</ToggleGroupItem>
          </ToggleGroup>
          <ToggleGroup aria-label="Range (medium)" defaultValue={["week"]}>
            <ToggleGroupItem size="md" value="day">Day</ToggleGroupItem>
            <ToggleGroupItem size="md" value="week">Week</ToggleGroupItem>
            <ToggleGroupItem size="md" value="month">Month</ToggleGroupItem>
          </ToggleGroup>
        </ComponentPreview>
        <CodeBlock code={`
<ToggleGroup aria-label="Range (small)" defaultValue={["week"]}>
  <ToggleGroupItem size="sm" value="day">Day</ToggleGroupItem>
  <ToggleGroupItem size="sm" value="week">Week</ToggleGroupItem>
  <ToggleGroupItem size="sm" value="month">Month</ToggleGroupItem>
</ToggleGroup>
<ToggleGroup aria-label="Range (medium)" defaultValue={["week"]}>
  <ToggleGroupItem size="md" value="day">Day</ToggleGroupItem>
  <ToggleGroupItem size="md" value="week">Week</ToggleGroupItem>
  <ToggleGroupItem size="md" value="month">Month</ToggleGroupItem>
</ToggleGroup>`} />
      </DocsSection>

      <DocsSection section={SECTIONS.icons} description="Give every icon-only item an aria-label.">
        <ComponentPreview>
          <ToggleGroup aria-label="Theme" defaultValue={["system"]}>
            <ToggleGroupItem value="light" aria-label="Light">
              <SunIcon />
            </ToggleGroupItem>
            <ToggleGroupItem value="dark" aria-label="Dark">
              <MoonIcon />
            </ToggleGroupItem>
            <ToggleGroupItem value="system" aria-label="System">
              <MonitorIcon />
            </ToggleGroupItem>
          </ToggleGroup>
        </ComponentPreview>
        <CodeBlock code={`
<ToggleGroup aria-label="Theme" defaultValue={["system"]}>
  <ToggleGroupItem value="light" aria-label="Light">
    <SunIcon />
  </ToggleGroupItem>
  <ToggleGroupItem value="dark" aria-label="Dark">
    <MoonIcon />
  </ToggleGroupItem>
  <ToggleGroupItem value="system" aria-label="System">
    <MonitorIcon />
  </ToggleGroupItem>
</ToggleGroup>`} />
      </DocsSection>

      <DocsSection section={SECTIONS.disabled} description="Disable the whole group, or single items.">
        <ComponentPreview className="flex-col">
          <ToggleGroup aria-label="Plan (disabled)" defaultValue={["pro"]} disabled>
            <ToggleGroupItem value="free">Free</ToggleGroupItem>
            <ToggleGroupItem value="pro">Pro</ToggleGroupItem>
          </ToggleGroup>
          <ToggleGroup aria-label="Plan" defaultValue={["free"]}>
            <ToggleGroupItem value="free">Free</ToggleGroupItem>
            <ToggleGroupItem value="pro">Pro</ToggleGroupItem>
            <ToggleGroupItem value="team" disabled>
              Team
            </ToggleGroupItem>
          </ToggleGroup>
        </ComponentPreview>
        <CodeBlock code={`
<ToggleGroup aria-label="Plan (disabled)" defaultValue={["pro"]} disabled>
  <ToggleGroupItem value="free">Free</ToggleGroupItem>
  <ToggleGroupItem value="pro">Pro</ToggleGroupItem>
</ToggleGroup>
<ToggleGroup aria-label="Plan" defaultValue={["free"]}>
  <ToggleGroupItem value="free">Free</ToggleGroupItem>
  <ToggleGroupItem value="pro">Pro</ToggleGroupItem>
  <ToggleGroupItem value="team" disabled>
    Team
  </ToggleGroupItem>
</ToggleGroup>`} />
      </DocsSection>

      <DocsSection
        section={SECTIONS.controlled}
        description="Pass value and onValueChange to own the state, for example to keep one item always pressed."
      >
        <ComponentPreview>
          <ToggleGroupControlledExample />
        </ComponentPreview>
        <CodeBlock code={`
"use client";

import { useState } from "react";

import { ToggleGroup, ToggleGroupItem } from "@/components";

export function ToggleGroupControlledExample() {
  const [view, setView] = useState<string[]>(["list"]);

  return (
    <div className="flex flex-col items-center gap-3">
      <ToggleGroup
        aria-label="View"
        value={view}
        onValueChange={(next) => {
          // Keep one item pressed: ignore attempts to unpress the current one.
          if (next.length > 0) setView(next);
        }}
      >
        <ToggleGroupItem value="list">List</ToggleGroupItem>
        <ToggleGroupItem value="grid">Grid</ToggleGroupItem>
        <ToggleGroupItem value="board">Board</ToggleGroupItem>
      </ToggleGroup>
      <p className="text-sm text-muted-foreground">Current view: {view.join(", ")}</p>
    </div>
  );
}`} />
      </DocsSection>

      <DocsSection section={SECTIONS.accessibility}>
        <ul className="flex list-disc flex-col gap-2 pl-5 text-muted-foreground">
          <li>
            Base UI makes the group one tab stop; Arrow keys move between items (roving focus),
            Enter and Space press them.
          </li>
          <li>
            Each item is a <code>&lt;button&gt;</code> with <code>aria-pressed</code>.
          </li>
          <li>
            Always give the group an <code>aria-label</code>, and icon-only items an{" "}
            <code>aria-label</code>.
          </li>
          <li>For a single on/off button, use Toggle.</li>
        </ul>
      </DocsSection>

      <DocsSection section={SECTIONS.api} description="All other props pass through to the Base UI part.">
        <ApiTable rows={API} />
        <p className="text-sm text-muted-foreground">
          See the{" "}
          <a
            href="https://base-ui.com/react/components/toggle-group"
            className="font-medium text-foreground underline underline-offset-4"
          >
            Base UI Toggle Group docs
          </a>{" "}
          for every prop and data attribute.
        </p>
      </DocsSection>

      <DocsSection section={SECTIONS.usage}>
        <CodeBlock
          code={`
import { ToggleGroup, ToggleGroupItem } from "@/components";

<ToggleGroup aria-label="Text alignment" defaultValue={["left"]}>
  <ToggleGroupItem value="left">Left</ToggleGroupItem>
  <ToggleGroupItem value="right">Right</ToggleGroupItem>
</ToggleGroup>`}
        />
      </DocsSection>
    </DocsPage>
  );
}

/** Our parts, the Base UI part each wraps, and the props we add on top. */
