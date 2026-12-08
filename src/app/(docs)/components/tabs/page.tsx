import type { Metadata } from "next";

import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from "@/components";

import { ApiTable, type ApiRow } from "../../../_components/docs/api-table";
import { CodeBlock } from "../../../_components/docs/code-block";
import { ComponentShowcase } from "../../../_components/docs/component-showcase";
import { ComponentPreview } from "../../../_components/docs/component-preview";
import type { TocItem } from "../../../_components/docs/docs.types";
import { DocsPage } from "../../../_components/docs/docs-page";
import { DocsSection } from "../../../_components/docs/docs-section";
import { TabsControlledExample } from "./_examples/tabs-controlled";

export const metadata: Metadata = {
  title: "Tabs",
  description: "Switches between related panels.",
};

const SECTIONS = {
  anatomy: { id: "anatomy", title: "Anatomy" },
  vertical: { id: "vertical", title: "Vertical" },
  disabled: { id: "disabled", title: "Disabled tab" },
  controlled: { id: "controlled", title: "Controlled" },
  accessibility: { id: "accessibility", title: "Accessibility" },
  api: { id: "api", title: "API" },
  usage: { id: "usage", title: "Usage" },
} as const satisfies Record<string, TocItem>;

const API: readonly ApiRow[] = [
  { part: "Tabs", wraps: "Tabs.Root", props: "None" },
  { part: "TabsList", wraps: "Tabs.List", props: "None" },
  { part: "TabsTab", wraps: "Tabs.Tab", props: "None" },
  { part: "TabsIndicator", wraps: "Tabs.Indicator", props: "None; optional animated underline" },
  { part: "TabsPanel", wraps: "Tabs.Panel", props: "None" },
];

export default function TabsPage() {
  return (
    <DocsPage
      title="Tabs"
      description="Switches between related panels. Built on Base UI Tabs."
      toc={Object.values(SECTIONS)}
    >
      <ComponentShowcase
        slug="tabs"
        code={`
        <Tabs defaultValue="overview" className="mx-auto max-w-md">
          <TabsList aria-label="Project">
            <TabsTab value="overview">Overview</TabsTab>
            <TabsTab value="activity">Activity</TabsTab>
            <TabsTab value="settings">Settings</TabsTab>
            <TabsIndicator />
          </TabsList>
          <TabsPanel value="overview">Workspace stats and a summary.</TabsPanel>
          <TabsPanel value="activity">Recent commits and comments.</TabsPanel>
          <TabsPanel value="settings">Members, roles and billing.</TabsPanel>
        </Tabs>`}
      >
                <ComponentPreview className="block">
                  <Tabs defaultValue="overview" className="mx-auto max-w-md">
                    <TabsList aria-label="Project">
                      <TabsTab value="overview">Overview</TabsTab>
                      <TabsTab value="activity">Activity</TabsTab>
                      <TabsTab value="settings">Settings</TabsTab>
                      <TabsIndicator />
                    </TabsList>
                    <TabsPanel value="overview">Workspace stats and a summary.</TabsPanel>
                    <TabsPanel value="activity">Recent commits and comments.</TabsPanel>
                    <TabsPanel value="settings">Members, roles and billing.</TabsPanel>
                  </Tabs>
                </ComponentPreview>
      
      </ComponentShowcase>



      <DocsSection section={SECTIONS.anatomy}>
        <CodeBlock
          code={`
<Tabs>
  <TabsList>
    <TabsTab />
    <TabsIndicator />
  </TabsList>
  <TabsPanel />
</Tabs>`}
        />
      </DocsSection>

      <DocsSection
        section={SECTIONS.vertical}
        description={`orientation="vertical" stacks the tabs beside the panels; Up and Down arrows move between them.`}
      >
        <ComponentPreview className="block">
          <Tabs defaultValue="profile" orientation="vertical" className="mx-auto max-w-md">
            <TabsList aria-label="Settings">
              <TabsTab value="profile">Profile</TabsTab>
              <TabsTab value="security">Security</TabsTab>
              <TabsTab value="notifications">Notifications</TabsTab>
              <TabsIndicator />
            </TabsList>
            <TabsPanel value="profile">Name, avatar and bio.</TabsPanel>
            <TabsPanel value="security">Password and two-factor login.</TabsPanel>
            <TabsPanel value="notifications">Email and push preferences.</TabsPanel>
          </Tabs>
        </ComponentPreview>
        <CodeBlock
          code={`
<Tabs defaultValue="profile" orientation="vertical" className="mx-auto max-w-md">
  <TabsList aria-label="Settings">
    <TabsTab value="profile">Profile</TabsTab>
    <TabsTab value="security">Security</TabsTab>
    <TabsTab value="notifications">Notifications</TabsTab>
    <TabsIndicator />
  </TabsList>
  <TabsPanel value="profile">Name, avatar and bio.</TabsPanel>
  <TabsPanel value="security">Password and two-factor login.</TabsPanel>
  <TabsPanel value="notifications">Email and push preferences.</TabsPanel>
</Tabs>`}
        />
      </DocsSection>

      <DocsSection
        section={SECTIONS.disabled}
        description="A disabled tab can't be selected and is skipped by the arrow keys."
      >
        <ComponentPreview className="block">
          <Tabs defaultValue="code" className="mx-auto max-w-md">
            <TabsList aria-label="Repository">
              <TabsTab value="code">Code</TabsTab>
              <TabsTab value="issues">Issues</TabsTab>
              <TabsTab value="insights" disabled>
                Insights
              </TabsTab>
              <TabsIndicator />
            </TabsList>
            <TabsPanel value="code">Files and folders.</TabsPanel>
            <TabsPanel value="issues">Open and closed issues.</TabsPanel>
            <TabsPanel value="insights">Traffic and contributors.</TabsPanel>
          </Tabs>
        </ComponentPreview>
        <CodeBlock
          code={`
<Tabs defaultValue="code" className="mx-auto max-w-md">
  <TabsList aria-label="Repository">
    <TabsTab value="code">Code</TabsTab>
    <TabsTab value="issues">Issues</TabsTab>
    <TabsTab value="insights" disabled>
      Insights
    </TabsTab>
    <TabsIndicator />
  </TabsList>
  <TabsPanel value="code">Files and folders.</TabsPanel>
  <TabsPanel value="issues">Open and closed issues.</TabsPanel>
  <TabsPanel value="insights">Traffic and contributors.</TabsPanel>
</Tabs>`}
        />
      </DocsSection>

      <DocsSection
        section={SECTIONS.controlled}
        description="Own the selection with value and onValueChange."
      >
        <ComponentPreview className="block">
          <TabsControlledExample />
        </ComponentPreview>
        <CodeBlock
          code={`
"use client";

import { useState } from "react";

import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from "@/components";

export function TabsControlledExample() {
  const [value, setValue] = useState<string>("week");

  return (
    <Tabs
      value={value}
      onValueChange={(next) => setValue(String(next))}
      className="mx-auto max-w-md"
    >
      <TabsList aria-label="Range">
        <TabsTab value="day">Day</TabsTab>
        <TabsTab value="week">Week</TabsTab>
        <TabsTab value="month">Month</TabsTab>
        <TabsIndicator />
      </TabsList>
      <TabsPanel value="day">Showing the last 24 hours.</TabsPanel>
      <TabsPanel value="week">Showing the last 7 days.</TabsPanel>
      <TabsPanel value="month">Showing the last 30 days.</TabsPanel>
      <p className="text-sm text-muted-foreground">Selected: {value}</p>
    </Tabs>
  );
}`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.accessibility}>
        <ul className="flex list-disc flex-col gap-2 pl-5 text-muted-foreground">
          <li>
            Base UI sets <code>role=&quot;tablist&quot;</code>, <code>role=&quot;tab&quot;</code>,{" "}
            <code>aria-selected</code> and links each tab to its <code>role=&quot;tabpanel&quot;</code>.
          </li>
          <li>Arrow keys move between tabs (Left/Right, or Up/Down when vertical); Home and End jump to the ends.</li>
          <li>
            Give <code>TabsList</code> an <code>aria-label</code> that names the group.
          </li>
          <li>Panels are focusable so keyboard users can reach their content.</li>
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
            href="https://base-ui.com/react/components/tabs"
            className="underline underline-offset-4 hover:text-foreground"
          >
            Base UI Tabs
          </a>
          .
        </p>
      </DocsSection>

      <DocsSection section={SECTIONS.usage}>
        <CodeBlock
          code={`
import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from "@/components";

<Tabs defaultValue="a">
  <TabsList aria-label="Sections">
    <TabsTab value="a">A</TabsTab>
    <TabsTab value="b">B</TabsTab>
    <TabsIndicator />
  </TabsList>
  <TabsPanel value="a">Panel A</TabsPanel>
  <TabsPanel value="b">Panel B</TabsPanel>
</Tabs>`}
        />
      </DocsSection>
    </DocsPage>
  );
}

/** Our parts, the Base UI part each wraps, and the props we add on top. */
