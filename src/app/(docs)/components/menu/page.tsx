import type { Metadata } from "next";
import Link from "next/link";

import {
  Button,
  Menu,
  MenuContent,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuLinkItem,
  MenuSeparator,
  MenuSubmenu,
  MenuSubmenuContent,
  MenuSubmenuTrigger,
  MenuTrigger,
} from "@/components";
import { ChevronDownIcon } from "@/icons";

import { ApiTable, type ApiRow } from "../../../_components/docs/api-table";
import { CodeBlock } from "../../../_components/docs/code-block";
import { ComponentShowcase } from "../../../_components/docs/component-showcase";
import { ComponentPreview } from "../../../_components/docs/component-preview";
import type { TocItem } from "../../../_components/docs/docs.types";
import { DocsPage } from "../../../_components/docs/docs-page";
import { DocsSection } from "../../../_components/docs/docs-section";
import { MenuActionsExample } from "./_examples/menu-actions";
import { MenuCheckboxItemsExample } from "./_examples/menu-checkbox-items";
import { MenuRadioItemsExample } from "./_examples/menu-radio-items";

export const metadata: Metadata = {
  title: "Menu",
  description: "A list of actions in a dropdown.",
};

/** One object drives both the headings and the table of contents. */
const SECTIONS = {
  anatomy: { id: "anatomy", title: "Anatomy" },
  actions: { id: "actions", title: "Actions" },
  groups: { id: "groups", title: "Groups" },
  checkbox_items: { id: "checkbox-items", title: "Checkbox items" },
  radio_items: { id: "radio-items", title: "Radio items" },
  submenu: { id: "submenu", title: "Submenu" },
  links: { id: "links", title: "Links" },
  states: { id: "states", title: "Danger and disabled items" },
  open_on_hover: { id: "open-on-hover", title: "Open on hover" },
  accessibility: { id: "accessibility", title: "Accessibility" },
  api: { id: "api", title: "API" },
  usage: { id: "usage", title: "Usage" },
} as const satisfies Record<string, TocItem>;

/** Our parts, the Base UI part each wraps, and what we add on top. */
const API: readonly ApiRow[] = [
  {
    part: "Menu",
    wraps: "Menu.Root",
    props: "Nothing.",
  },
  {
    part: "MenuTrigger",
    wraps: "Menu.Trigger",
    props: "Unstyled; compose Button via render.",
  },
  {
    part: "MenuContent",
    wraps: "Menu.Portal + Positioner + Popup",
    props: "Positioning props side, align, sideOffset (default 4), alignOffset, anchor, collisionAvoidance, collisionPadding, sticky, positionMethod.",
  },
  {
    part: "MenuItem",
    wraps: "Menu.Item",
    props: "tone: neutral | danger (default neutral).",
  },
  {
    part: "MenuLinkItem",
    wraps: "Menu.LinkItem",
    props: "Item styles.",
  },
  {
    part: "MenuGroup",
    wraps: "Menu.Group",
    props: "Nothing.",
  },
  {
    part: "MenuGroupLabel",
    wraps: "Menu.GroupLabel",
    props: "Label styles.",
  },
  {
    part: "MenuSeparator",
    wraps: "Menu.Separator",
    props: "Divider styles.",
  },
  {
    part: "MenuCheckboxItem",
    wraps: "Menu.CheckboxItem + CheckboxItemIndicator",
    props: "A check indicator.",
  },
  {
    part: "MenuRadioGroup",
    wraps: "Menu.RadioGroup",
    props: "Nothing.",
  },
  {
    part: "MenuRadioItem",
    wraps: "Menu.RadioItem + RadioItemIndicator",
    props: "A dot indicator.",
  },
  {
    part: "MenuSubmenu",
    wraps: "Menu.SubmenuRoot",
    props: "Nothing.",
  },
  {
    part: "MenuSubmenuTrigger",
    wraps: "Menu.SubmenuTrigger",
    props: "A chevron; tinted while open.",
  },
  {
    part: "MenuSubmenuContent",
    wraps: "Menu.Portal + Positioner + Popup",
    props: "Same positioning props as MenuContent (sideOffset 0, alignOffset -5).",
  },
  {
    part: "createMenuHandle",
    wraps: "Menu.createHandle",
    props: "Connects a Menu to triggers rendered outside it.",
  },
];

export default function MenuPage() {
  return (
    <DocsPage
      title="Menu"
      description="A list of actions in a dropdown, opened from a button. Built on Base UI Menu."
      toc={Object.values(SECTIONS)}
    >
      <ComponentShowcase
        slug="menu"
        code={`
        <Menu>
          <MenuTrigger render={<Button variant="outline" />}>
            Options
            <ChevronDownIcon />
          </MenuTrigger>
          <MenuContent align="start">
            <MenuItem>Rename</MenuItem>
            <MenuItem>Duplicate</MenuItem>
            <MenuItem>Archive</MenuItem>
            <MenuSeparator />
            <MenuItem tone="danger">Delete</MenuItem>
          </MenuContent>
        </Menu>`}
      >
                <ComponentPreview>
                  <Menu>
                    <MenuTrigger render={<Button variant="outline" />}>
                      Options
                      <ChevronDownIcon />
                    </MenuTrigger>
                    <MenuContent align="start">
                      <MenuItem>Rename</MenuItem>
                      <MenuItem>Duplicate</MenuItem>
                      <MenuItem>Archive</MenuItem>
                      <MenuSeparator />
                      <MenuItem tone="danger">Delete</MenuItem>
                    </MenuContent>
                  </Menu>
                </ComponentPreview>
      
      </ComponentShowcase>



      <DocsSection
        section={SECTIONS.anatomy}
        description="Every part, nested as it must be composed. MenuContent hides the Base UI Portal, Positioner and Popup."
      >
        <CodeBlock
          code={`
<Menu>
  <MenuTrigger />
  <MenuContent>
    <MenuItem />
    <MenuLinkItem />
    <MenuSeparator />
    <MenuGroup>
      <MenuGroupLabel />
      <MenuItem />
    </MenuGroup>
    <MenuCheckboxItem />
    <MenuRadioGroup>
      <MenuGroupLabel />
      <MenuRadioItem />
    </MenuRadioGroup>
    <MenuSubmenu>
      <MenuSubmenuTrigger />
      <MenuSubmenuContent>
        <MenuItem />
      </MenuSubmenuContent>
    </MenuSubmenu>
  </MenuContent>
</Menu>`}
        />
      </DocsSection>

      <DocsSection
        section={SECTIONS.actions}
        description="Run the action in onClick. The menu closes after an item is chosen."
      >
        <ComponentPreview>
          <MenuActionsExample />
        </ComponentPreview>
        <CodeBlock
          code={`
export function MenuActionsExample() {
  const [lastAction, setLastAction] = useState("none");

  return (
    <div className="flex flex-col items-center gap-3">
      <p className="text-sm text-muted-foreground">Last action: {lastAction}</p>
      <Menu>
        <MenuTrigger render={<Button variant="outline" />}>Actions</MenuTrigger>
        <MenuContent>
          <MenuItem onClick={() => setLastAction("Copy")}>Copy</MenuItem>
          <MenuItem onClick={() => setLastAction("Paste")}>Paste</MenuItem>
          <MenuSeparator />
          <MenuItem tone="danger" onClick={() => setLastAction("Delete")}>
            Delete
          </MenuItem>
        </MenuContent>
      </Menu>
    </div>
  );
}`}
        />
      </DocsSection>

      <DocsSection
        section={SECTIONS.groups}
        description="Group related items under a label. The label names the group for screen readers."
      >
        <ComponentPreview>
          <Menu>
            <MenuTrigger render={<Button variant="outline" />}>Account</MenuTrigger>
            <MenuContent>
              <MenuGroup>
                <MenuGroupLabel>Signed in as Ada</MenuGroupLabel>
                <MenuItem>Profile</MenuItem>
                <MenuItem>Settings</MenuItem>
              </MenuGroup>
              <MenuSeparator />
              <MenuGroup>
                <MenuGroupLabel>Team</MenuGroupLabel>
                <MenuItem>Invite people</MenuItem>
                <MenuItem>Billing</MenuItem>
              </MenuGroup>
            </MenuContent>
          </Menu>
        </ComponentPreview>
        <CodeBlock
          code={`
<Menu>
  <MenuTrigger render={<Button variant="outline" />}>Account</MenuTrigger>
  <MenuContent>
    <MenuGroup>
      <MenuGroupLabel>Signed in as Ada</MenuGroupLabel>
      <MenuItem>Profile</MenuItem>
      <MenuItem>Settings</MenuItem>
    </MenuGroup>
    <MenuSeparator />
    <MenuGroup>
      <MenuGroupLabel>Team</MenuGroupLabel>
      <MenuItem>Invite people</MenuItem>
      <MenuItem>Billing</MenuItem>
    </MenuGroup>
  </MenuContent>
</Menu>`}
        />
      </DocsSection>

      <DocsSection
        section={SECTIONS.checkbox_items}
        description="Toggle a setting with checked and onCheckedChange. The menu stays open."
      >
        <ComponentPreview>
          <MenuCheckboxItemsExample />
        </ComponentPreview>
        <CodeBlock
          code={`
export function MenuCheckboxItemsExample() {
  const [showToolbar, setShowToolbar] = useState(true);
  const [showStatusBar, setShowStatusBar] = useState(false);

  return (
    <div className="flex flex-col items-center gap-3">
      <p className="text-sm text-muted-foreground">
        Toolbar {showToolbar ? "on" : "off"}, status bar {showStatusBar ? "on" : "off"}
      </p>
      <Menu>
        <MenuTrigger render={<Button variant="outline" />}>View</MenuTrigger>
        <MenuContent>
          <MenuCheckboxItem checked={showToolbar} onCheckedChange={setShowToolbar}>
            Toolbar
          </MenuCheckboxItem>
          <MenuCheckboxItem checked={showStatusBar} onCheckedChange={setShowStatusBar}>
            Status bar
          </MenuCheckboxItem>
        </MenuContent>
      </Menu>
    </div>
  );
}`}
        />
      </DocsSection>

      <DocsSection
        section={SECTIONS.radio_items}
        description="Pick one value with a MenuRadioGroup and value / onValueChange."
      >
        <ComponentPreview>
          <MenuRadioItemsExample />
        </ComponentPreview>
        <CodeBlock
          code={`
export function MenuRadioItemsExample() {
  const [sort, setSort] = useState("date");

  return (
    <div className="flex flex-col items-center gap-3">
      <p className="text-sm text-muted-foreground">Sorted by {sort}</p>
      <Menu>
        <MenuTrigger render={<Button variant="outline" />}>Sort</MenuTrigger>
        <MenuContent>
          <MenuRadioGroup value={sort} onValueChange={setSort}>
            <MenuGroupLabel>Sort by</MenuGroupLabel>
            <MenuRadioItem value="name">Name</MenuRadioItem>
            <MenuRadioItem value="date">Date</MenuRadioItem>
            <MenuRadioItem value="size">Size</MenuRadioItem>
          </MenuRadioGroup>
        </MenuContent>
      </Menu>
    </div>
  );
}`}
        />
      </DocsSection>

      <DocsSection
        section={SECTIONS.submenu}
        description="Nest a MenuSubmenu. It opens on hover, click, or the right arrow key."
      >
        <ComponentPreview>
          <Menu>
            <MenuTrigger render={<Button variant="outline" />}>File</MenuTrigger>
            <MenuContent align="start">
              <MenuItem>New file</MenuItem>
              <MenuItem>Open…</MenuItem>
              <MenuSubmenu>
                <MenuSubmenuTrigger>Export as</MenuSubmenuTrigger>
                <MenuSubmenuContent>
                  <MenuItem>PDF</MenuItem>
                  <MenuItem>PNG</MenuItem>
                  <MenuItem>SVG</MenuItem>
                </MenuSubmenuContent>
              </MenuSubmenu>
              <MenuSeparator />
              <MenuItem>Print</MenuItem>
            </MenuContent>
          </Menu>
        </ComponentPreview>
        <CodeBlock
          code={`
<Menu>
  <MenuTrigger render={<Button variant="outline" />}>File</MenuTrigger>
  <MenuContent align="start">
    <MenuItem>New file</MenuItem>
    <MenuItem>Open…</MenuItem>
    <MenuSubmenu>
      <MenuSubmenuTrigger>Export as</MenuSubmenuTrigger>
      <MenuSubmenuContent>
        <MenuItem>PDF</MenuItem>
        <MenuItem>PNG</MenuItem>
        <MenuItem>SVG</MenuItem>
      </MenuSubmenuContent>
    </MenuSubmenu>
    <MenuSeparator />
    <MenuItem>Print</MenuItem>
  </MenuContent>
</Menu>`}
        />
      </DocsSection>

      <DocsSection
        section={SECTIONS.links}
        description="MenuLinkItem renders a link. Pass a Next.js Link through render for client-side routing."
      >
        <ComponentPreview>
          <Menu>
            <MenuTrigger render={<Button variant="outline" />}>Go to</MenuTrigger>
            <MenuContent>
              <MenuLinkItem render={<Link href="/components/button" />}>Button docs</MenuLinkItem>
              <MenuLinkItem render={<Link href="/components/menubar" />}>Menubar docs</MenuLinkItem>
            </MenuContent>
          </Menu>
        </ComponentPreview>
        <CodeBlock
          code={`
<Menu>
  <MenuTrigger render={<Button variant="outline" />}>Go to</MenuTrigger>
  <MenuContent>
    <MenuLinkItem render={<Link href="/components/button" />}>Button docs</MenuLinkItem>
    <MenuLinkItem render={<Link href="/components/menubar" />}>Menubar docs</MenuLinkItem>
  </MenuContent>
</Menu>`}
        />
      </DocsSection>

      <DocsSection
        section={SECTIONS.states}
        description="Use tone danger for destructive actions. Disabled items stay visible but can't be chosen."
      >
        <ComponentPreview>
          <Menu>
            <MenuTrigger render={<Button variant="outline" />}>Project</MenuTrigger>
            <MenuContent>
              <MenuItem>Open</MenuItem>
              <MenuItem disabled>Publish</MenuItem>
              <MenuSeparator />
              <MenuItem tone="danger">Delete project</MenuItem>
            </MenuContent>
          </Menu>
        </ComponentPreview>
        <CodeBlock
          code={`
<Menu>
  <MenuTrigger render={<Button variant="outline" />}>Project</MenuTrigger>
  <MenuContent>
    <MenuItem>Open</MenuItem>
    <MenuItem disabled>Publish</MenuItem>
    <MenuSeparator />
    <MenuItem tone="danger">Delete project</MenuItem>
  </MenuContent>
</Menu>`}
        />
      </DocsSection>

      <DocsSection
        section={SECTIONS.open_on_hover}
        description="Set openOnHover on the trigger. Click and keyboard still work."
      >
        <ComponentPreview>
          <Menu>
            <MenuTrigger openOnHover render={<Button variant="ghost" />}>
              Hover me
            </MenuTrigger>
            <MenuContent>
              <MenuItem>Recent</MenuItem>
              <MenuItem>Starred</MenuItem>
            </MenuContent>
          </Menu>
        </ComponentPreview>
        <CodeBlock
          code={`
<Menu>
  <MenuTrigger openOnHover render={<Button variant="ghost" />}>
    Hover me
  </MenuTrigger>
  <MenuContent>
    <MenuItem>Recent</MenuItem>
    <MenuItem>Starred</MenuItem>
  </MenuContent>
</Menu>`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.accessibility}>
        <ul className="flex list-disc flex-col gap-2 pl-5 text-muted-foreground">
          <li>The trigger gets <code>aria-haspopup</code> and <code>aria-expanded</code>; the popup has <code>role=&quot;menu&quot;</code>.</li>
          <li>Arrow keys move between items, Home and End jump, typing a letter jumps to a matching item, and Esc closes and returns focus to the trigger.</li>
          <li>Checkbox and radio items expose <code>menuitemcheckbox</code> / <code>menuitemradio</code> with <code>aria-checked</code>.</li>
          <li>Give an icon-only trigger an <code>aria-label</code>.</li>
          <li>Use <code>MenuLinkItem</code> for navigation so it stays a real link.</li>
          <li>Enter and exit animations are disabled under reduced motion.</li>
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
            href="https://base-ui.com/react/components/menu"
            className="font-medium text-foreground underline underline-offset-4"
          >
            Base UI Menu docs
          </a>{" "}
          for all props, data attributes and CSS variables.
        </p>
      </DocsSection>

      <DocsSection section={SECTIONS.usage}>
        <CodeBlock
          code={`
import { Button, Menu, MenuContent, MenuItem, MenuTrigger } from "@/components";

<Menu>
  <MenuTrigger render={<Button variant="outline" />}>Options</MenuTrigger>
  <MenuContent>
    <MenuItem onClick={rename}>Rename</MenuItem>
  </MenuContent>
</Menu>`}
        />
      </DocsSection>
    </DocsPage>
  );
}

/** Part / Base UI part / additions table for the API section. */
