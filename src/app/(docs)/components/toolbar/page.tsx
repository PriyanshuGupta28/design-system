import type { Metadata } from "next";
import Link from "next/link";

import {
  Menu,
  MenuContent,
  MenuItem,
  MenuTrigger,
  Toggle,
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarInput,
  ToolbarLink,
  ToolbarSeparator,
} from "@/components";
import { ChevronDownIcon } from "@/icons";

import { ApiTable, type ApiRow } from "../../../_components/docs/api-table";
import { CodeBlock } from "../../../_components/docs/code-block";
import { ComponentShowcase } from "../../../_components/docs/component-showcase";
import { ComponentPreview } from "../../../_components/docs/component-preview";
import type { TocItem } from "../../../_components/docs/docs.types";
import { DocsPage } from "../../../_components/docs/docs-page";
import { DocsSection } from "../../../_components/docs/docs-section";

export const metadata: Metadata = {
  title: "Toolbar",
  description: "Groups buttons and controls with arrow-key navigation.",
};

/** One object drives both the headings and the table of contents. */
const SECTIONS = {
  anatomy: { id: "anatomy", title: "Anatomy" },
  sizes: { id: "sizes", title: "Sizes" },
  with_menu: { id: "with-menu", title: "With a menu" },
  with_input: { id: "with-input", title: "With an input" },
  vertical: { id: "vertical", title: "Vertical" },
  disabled: { id: "disabled", title: "Disabled" },
  accessibility: { id: "accessibility", title: "Accessibility" },
  api: { id: "api", title: "API" },
  usage: { id: "usage", title: "Usage" },
} as const satisfies Record<string, TocItem>;

/** Our parts, the Base UI part each wraps, and what we add on top. */
const API: readonly ApiRow[] = [
  {
    part: "Toolbar",
    wraps: "Toolbar.Root",
    props: "Bar styles (horizontal and vertical).",
  },
  {
    part: "ToolbarGroup",
    wraps: "Toolbar.Group",
    props: "Row / column layout.",
  },
  {
    part: "ToolbarButton",
    wraps: "Toolbar.Button",
    props: "size: sm | md (default md). Tinted when pressed or when its popup is open.",
  },
  {
    part: "ToolbarLink",
    wraps: "Toolbar.Link",
    props: "size: sm | md (default md); button look.",
  },
  {
    part: "ToolbarSeparator",
    wraps: "Toolbar.Separator",
    props: "Divider perpendicular to the toolbar.",
  },
  {
    part: "ToolbarInput",
    wraps: "Toolbar.Input",
    props: "Control styles (controlBase, sm).",
  },
];

export default function ToolbarPage() {
  return (
    <DocsPage
      title="Toolbar"
      description="Groups buttons and controls into a single Tab stop with arrow-key navigation. Built on Base UI Toolbar."
      toc={Object.values(SECTIONS)}
    >
      <ComponentShowcase
        slug="toolbar"
        code={`
        <Toolbar aria-label="Text formatting">
          <ToolbarGroup aria-label="Style">
            <ToolbarButton render={<Toggle />} aria-label="Bold">
              <span className="font-bold">B</span>
            </ToolbarButton>
            <ToolbarButton render={<Toggle />} aria-label="Italic">
              <span className="italic">I</span>
            </ToolbarButton>
            <ToolbarButton render={<Toggle />} aria-label="Underline">
              <span className="underline">U</span>
            </ToolbarButton>
          </ToolbarGroup>
          <ToolbarSeparator />
          <ToolbarButton>Clear</ToolbarButton>
          <ToolbarSeparator />
          <ToolbarLink render={<Link href="/components" />}>All components</ToolbarLink>
        </Toolbar>`}
      >
                <ComponentPreview>
                  <Toolbar aria-label="Text formatting">
                    <ToolbarGroup aria-label="Style">
                      <ToolbarButton render={<Toggle />} aria-label="Bold">
                        <span className="font-bold">B</span>
                      </ToolbarButton>
                      <ToolbarButton render={<Toggle />} aria-label="Italic">
                        <span className="italic">I</span>
                      </ToolbarButton>
                      <ToolbarButton render={<Toggle />} aria-label="Underline">
                        <span className="underline">U</span>
                      </ToolbarButton>
                    </ToolbarGroup>
                    <ToolbarSeparator />
                    <ToolbarButton>Clear</ToolbarButton>
                    <ToolbarSeparator />
                    <ToolbarLink render={<Link href="/components" />}>All components</ToolbarLink>
                  </Toolbar>
                </ComponentPreview>
      
      </ComponentShowcase>



      <DocsSection section={SECTIONS.anatomy}>
        <CodeBlock
          code={`
<Toolbar>
  <ToolbarButton />
  <ToolbarLink />
  <ToolbarSeparator />
  <ToolbarGroup>
    <ToolbarButton />
    <ToolbarButton />
  </ToolbarGroup>
  <ToolbarInput />
</Toolbar>`}
        />
      </DocsSection>

      <DocsSection
        section={SECTIONS.sizes}
        description="Buttons and links come in sm and md (default)."
      >
        <ComponentPreview className="flex-col">
          <Toolbar aria-label="Small toolbar">
            <ToolbarButton size="sm">Cut</ToolbarButton>
            <ToolbarButton size="sm">Copy</ToolbarButton>
            <ToolbarButton size="sm">Paste</ToolbarButton>
          </Toolbar>
          <Toolbar aria-label="Medium toolbar">
            <ToolbarButton>Cut</ToolbarButton>
            <ToolbarButton>Copy</ToolbarButton>
            <ToolbarButton>Paste</ToolbarButton>
          </Toolbar>
        </ComponentPreview>
        <CodeBlock
          code={`
<Toolbar aria-label="Small toolbar">
  <ToolbarButton size="sm">Cut</ToolbarButton>
  <ToolbarButton size="sm">Copy</ToolbarButton>
  <ToolbarButton size="sm">Paste</ToolbarButton>
</Toolbar>
<Toolbar aria-label="Medium toolbar">
  <ToolbarButton>Cut</ToolbarButton>
  <ToolbarButton>Copy</ToolbarButton>
  <ToolbarButton>Paste</ToolbarButton>
</Toolbar>`}
        />
      </DocsSection>

      <DocsSection
        section={SECTIONS.with_menu}
        description="Pass a MenuTrigger to render, so the trigger joins the toolbar's keyboard navigation."
      >
        <ComponentPreview>
          <Toolbar aria-label="Editor">
            <ToolbarButton>Undo</ToolbarButton>
            <ToolbarButton>Redo</ToolbarButton>
            <ToolbarSeparator />
            <Menu>
              <ToolbarButton render={<MenuTrigger />}>
                Insert
                <ChevronDownIcon />
              </ToolbarButton>
              <MenuContent align="start">
                <MenuItem>Image</MenuItem>
                <MenuItem>Table</MenuItem>
                <MenuItem>Code block</MenuItem>
              </MenuContent>
            </Menu>
          </Toolbar>
        </ComponentPreview>
        <CodeBlock
          code={`
<Toolbar aria-label="Editor">
  <ToolbarButton>Undo</ToolbarButton>
  <ToolbarButton>Redo</ToolbarButton>
  <ToolbarSeparator />
  <Menu>
    <ToolbarButton render={<MenuTrigger />}>
      Insert
      <ChevronDownIcon />
    </ToolbarButton>
    <MenuContent align="start">
      <MenuItem>Image</MenuItem>
      <MenuItem>Table</MenuItem>
      <MenuItem>Code block</MenuItem>
    </MenuContent>
  </Menu>
</Toolbar>`}
        />
      </DocsSection>

      <DocsSection
        section={SECTIONS.with_input}
        description="ToolbarInput joins the arrow-key navigation. Give it an aria-label."
      >
        <ComponentPreview>
          <Toolbar aria-label="Search tools">
            <ToolbarInput aria-label="Search" placeholder="Search…" className="w-48" />
            <ToolbarButton>Find</ToolbarButton>
            <ToolbarButton>Replace</ToolbarButton>
          </Toolbar>
        </ComponentPreview>
        <CodeBlock
          code={`
<Toolbar aria-label="Search tools">
  <ToolbarInput aria-label="Search" placeholder="Search…" className="w-48" />
  <ToolbarButton>Find</ToolbarButton>
  <ToolbarButton>Replace</ToolbarButton>
</Toolbar>`}
        />
      </DocsSection>

      <DocsSection
        section={SECTIONS.vertical}
        description="Set orientation to vertical; the up and down arrow keys then move focus."
      >
        <ComponentPreview>
          <Toolbar aria-label="Drawing tools" orientation="vertical">
            <ToolbarButton>Select</ToolbarButton>
            <ToolbarButton>Pen</ToolbarButton>
            <ToolbarSeparator />
            <ToolbarButton>Erase</ToolbarButton>
          </Toolbar>
        </ComponentPreview>
        <CodeBlock
          code={`
<Toolbar aria-label="Drawing tools" orientation="vertical">
  <ToolbarButton>Select</ToolbarButton>
  <ToolbarButton>Pen</ToolbarButton>
  <ToolbarSeparator />
  <ToolbarButton>Erase</ToolbarButton>
</Toolbar>`}
        />
      </DocsSection>

      <DocsSection
        section={SECTIONS.disabled}
        description="Disabled toolbar items stay focusable, so keyboard users can still discover them."
      >
        <ComponentPreview>
          <Toolbar aria-label="Clipboard">
            <ToolbarButton>Copy</ToolbarButton>
            <ToolbarButton disabled>Paste</ToolbarButton>
            <ToolbarGroup aria-label="History" disabled>
              <ToolbarButton>Undo</ToolbarButton>
              <ToolbarButton>Redo</ToolbarButton>
            </ToolbarGroup>
          </Toolbar>
        </ComponentPreview>
        <CodeBlock
          code={`
<Toolbar aria-label="Clipboard">
  <ToolbarButton>Copy</ToolbarButton>
  <ToolbarButton disabled>Paste</ToolbarButton>
  <ToolbarGroup aria-label="History" disabled>
    <ToolbarButton>Undo</ToolbarButton>
    <ToolbarButton>Redo</ToolbarButton>
  </ToolbarGroup>
</Toolbar>`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.accessibility}>
        <ul className="flex list-disc flex-col gap-2 pl-5 text-muted-foreground">
          <li>Has <code>role=&quot;toolbar&quot;</code>; give it an <code>aria-label</code>.</li>
          <li>The toolbar is one Tab stop. Arrow keys move between items and wrap at the ends.</li>
          <li>Disabled items stay focusable (<code>aria-disabled</code>) so they can be discovered.</li>
          <li>Icon-only buttons and inputs need an <code>aria-label</code>.</li>
        </ul>
      </DocsSection>

      <DocsSection
        section={SECTIONS.api}
        description="Every Base UI prop passes through to the part it wraps."
      >
        <ApiTable rows={API} />
        <p className="text-sm text-muted-foreground">
          See the{" "}
          <a
            href="https://base-ui.com/react/components/toolbar"
            className="font-medium text-foreground underline underline-offset-4"
          >
            Base UI Toolbar docs
          </a>{" "}
          for all props, data attributes and CSS variables.
        </p>
      </DocsSection>

      <DocsSection section={SECTIONS.usage}>
        <CodeBlock
          code={`
import { Toolbar, ToolbarButton, ToolbarSeparator } from "@/components";

<Toolbar aria-label="Actions">
  <ToolbarButton onClick={undo}>Undo</ToolbarButton>
  <ToolbarButton onClick={redo}>Redo</ToolbarButton>
  <ToolbarSeparator />
  <ToolbarButton onClick={share}>Share</ToolbarButton>
</Toolbar>`}
        />
      </DocsSection>
    </DocsPage>
  );
}

/** Part / Base UI part / additions table for the API section. */
