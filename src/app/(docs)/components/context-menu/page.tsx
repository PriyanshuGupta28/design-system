import type { Metadata } from "next";

import {
  Button,
  ContextMenu,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuGroupLabel,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuSubmenu,
  ContextMenuSubmenuContent,
  ContextMenuSubmenuTrigger,
  ContextMenuTrigger,
  Menu,
  MenuContent,
  MenuItem,
  MenuTrigger,
} from "@/components";

import { ApiTable, type ApiRow } from "../../../_components/docs/api-table";
import { CodeBlock } from "../../../_components/docs/code-block";
import { ComponentShowcase } from "../../../_components/docs/component-showcase";
import { ComponentPreview } from "../../../_components/docs/component-preview";
import type { TocItem } from "../../../_components/docs/docs.types";
import { DocsPage } from "../../../_components/docs/docs-page";
import { DocsSection } from "../../../_components/docs/docs-section";
import { ContextMenuCheckboxRadioExample } from "./_examples/context-menu-checkbox-radio";

export const metadata: Metadata = {
  title: "Context Menu",
  description: "A menu opened by right-click or long-press.",
};

/** One object drives both the headings and the table of contents. */
const SECTIONS = {
  anatomy: { id: "anatomy", title: "Anatomy" },
  submenu: { id: "submenu", title: "Submenu" },
  groups: { id: "groups", title: "Groups" },
  checkbox_radio: { id: "checkbox-radio", title: "Checkbox and radio items" },
  visible_menu: { id: "visible-menu", title: "With a visible menu" },
  accessibility: { id: "accessibility", title: "Accessibility" },
  api: { id: "api", title: "API" },
  usage: { id: "usage", title: "Usage" },
} as const satisfies Record<string, TocItem>;

/** Our parts, the Base UI part each wraps, and what we add on top. */
const API: readonly ApiRow[] = [
  {
    part: "ContextMenu",
    wraps: "ContextMenu.Root",
    props: "Nothing.",
  },
  {
    part: "ContextMenuTrigger",
    wraps: "ContextMenu.Trigger",
    props: "Unstyled area; style it with className.",
  },
  {
    part: "ContextMenuContent",
    wraps: "ContextMenu.Portal + Positioner + Popup",
    props: "Positioning props side, align, sideOffset, alignOffset, anchor, collisionAvoidance, collisionPadding, sticky, positionMethod (opens at the pointer).",
  },
  {
    part: "ContextMenuItem",
    wraps: "ContextMenu.Item",
    props: "tone: neutral | danger (default neutral).",
  },
  {
    part: "ContextMenuLinkItem",
    wraps: "ContextMenu.LinkItem",
    props: "Item styles.",
  },
  {
    part: "ContextMenuGroup",
    wraps: "ContextMenu.Group",
    props: "Nothing.",
  },
  {
    part: "ContextMenuGroupLabel",
    wraps: "ContextMenu.GroupLabel",
    props: "Label styles.",
  },
  {
    part: "ContextMenuSeparator",
    wraps: "ContextMenu.Separator",
    props: "Divider styles.",
  },
  {
    part: "ContextMenuCheckboxItem",
    wraps: "ContextMenu.CheckboxItem + CheckboxItemIndicator",
    props: "A check indicator.",
  },
  {
    part: "ContextMenuRadioGroup",
    wraps: "ContextMenu.RadioGroup",
    props: "Nothing.",
  },
  {
    part: "ContextMenuRadioItem",
    wraps: "ContextMenu.RadioItem + RadioItemIndicator",
    props: "A dot indicator.",
  },
  {
    part: "ContextMenuSubmenu",
    wraps: "ContextMenu.SubmenuRoot",
    props: "Nothing.",
  },
  {
    part: "ContextMenuSubmenuTrigger",
    wraps: "ContextMenu.SubmenuTrigger",
    props: "A chevron; tinted while open.",
  },
  {
    part: "ContextMenuSubmenuContent",
    wraps: "ContextMenu.Portal + Positioner + Popup",
    props: "Same positioning props (sideOffset 0, alignOffset -5).",
  },
];

export default function ContextMenuPage() {
  return (
    <DocsPage
      title="Context Menu"
      description="A menu opened by right-click or long-press on an area. Built on Base UI Context Menu."
      toc={Object.values(SECTIONS)}
    >
      <ComponentShowcase
        slug="context-menu"
        code={`
        <ContextMenu>
          <ContextMenuTrigger className="flex h-40 w-full max-w-sm select-none items-center justify-center rounded-md border border-dashed border-input bg-background text-sm text-muted-foreground">
            Right-click or long-press here
          </ContextMenuTrigger>
          <ContextMenuContent>
            <ContextMenuItem>Back</ContextMenuItem>
            <ContextMenuItem>Reload</ContextMenuItem>
            <ContextMenuSeparator />
            <ContextMenuItem>Copy link</ContextMenuItem>
            <ContextMenuItem tone="danger">Remove</ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>`}
      >
                <ComponentPreview>
                  <ContextMenu>
                    <ContextMenuTrigger className="flex h-40 w-full max-w-sm select-none items-center justify-center rounded-md border border-dashed border-input bg-background text-sm text-muted-foreground">
                      Right-click or long-press here
                    </ContextMenuTrigger>
                    <ContextMenuContent>
                      <ContextMenuItem>Back</ContextMenuItem>
                      <ContextMenuItem>Reload</ContextMenuItem>
                      <ContextMenuSeparator />
                      <ContextMenuItem>Copy link</ContextMenuItem>
                      <ContextMenuItem tone="danger">Remove</ContextMenuItem>
                    </ContextMenuContent>
                  </ContextMenu>
                </ComponentPreview>
      
      </ComponentShowcase>



      <DocsSection
        section={SECTIONS.anatomy}
        description="ContextMenuContent hides the Base UI Portal, Positioner and Popup."
      >
        <CodeBlock
          code={`
<ContextMenu>
  <ContextMenuTrigger />
  <ContextMenuContent>
    <ContextMenuItem />
    <ContextMenuLinkItem />
    <ContextMenuSeparator />
    <ContextMenuGroup>
      <ContextMenuGroupLabel />
      <ContextMenuItem />
    </ContextMenuGroup>
    <ContextMenuCheckboxItem />
    <ContextMenuRadioGroup>
      <ContextMenuGroupLabel />
      <ContextMenuRadioItem />
    </ContextMenuRadioGroup>
    <ContextMenuSubmenu>
      <ContextMenuSubmenuTrigger />
      <ContextMenuSubmenuContent>
        <ContextMenuItem />
      </ContextMenuSubmenuContent>
    </ContextMenuSubmenu>
  </ContextMenuContent>
</ContextMenu>`}
        />
      </DocsSection>

      <DocsSection
        section={SECTIONS.submenu}
        description="Nest a ContextMenuSubmenu for secondary choices."
      >
        <ComponentPreview>
          <ContextMenu>
            <ContextMenuTrigger className="flex h-40 w-full max-w-sm select-none items-center justify-center rounded-md border border-dashed border-input bg-background text-sm text-muted-foreground">
              Right-click or long-press here
            </ContextMenuTrigger>
            <ContextMenuContent>
              <ContextMenuItem>Open</ContextMenuItem>
              <ContextMenuSubmenu>
                <ContextMenuSubmenuTrigger>Share</ContextMenuSubmenuTrigger>
                <ContextMenuSubmenuContent>
                  <ContextMenuItem>Email</ContextMenuItem>
                  <ContextMenuItem>Messages</ContextMenuItem>
                  <ContextMenuItem>Copy link</ContextMenuItem>
                </ContextMenuSubmenuContent>
              </ContextMenuSubmenu>
              <ContextMenuSeparator />
              <ContextMenuItem>Rename</ContextMenuItem>
            </ContextMenuContent>
          </ContextMenu>
        </ComponentPreview>
        <CodeBlock
          code={`
<ContextMenu>
  <ContextMenuTrigger className="flex h-40 w-full max-w-sm select-none items-center justify-center rounded-md border border-dashed border-input bg-background text-sm text-muted-foreground">
    Right-click or long-press here
  </ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem>Open</ContextMenuItem>
    <ContextMenuSubmenu>
      <ContextMenuSubmenuTrigger>Share</ContextMenuSubmenuTrigger>
      <ContextMenuSubmenuContent>
        <ContextMenuItem>Email</ContextMenuItem>
        <ContextMenuItem>Messages</ContextMenuItem>
        <ContextMenuItem>Copy link</ContextMenuItem>
      </ContextMenuSubmenuContent>
    </ContextMenuSubmenu>
    <ContextMenuSeparator />
    <ContextMenuItem>Rename</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>`}
        />
      </DocsSection>

      <DocsSection
        section={SECTIONS.groups}
        description="Label groups of related items."
      >
        <ComponentPreview>
          <ContextMenu>
            <ContextMenuTrigger className="flex h-40 w-full max-w-sm select-none items-center justify-center rounded-md border border-dashed border-input bg-background text-sm text-muted-foreground">
              Right-click or long-press here
            </ContextMenuTrigger>
            <ContextMenuContent>
              <ContextMenuGroup>
                <ContextMenuGroupLabel>Edit</ContextMenuGroupLabel>
                <ContextMenuItem>Cut</ContextMenuItem>
                <ContextMenuItem>Copy</ContextMenuItem>
                <ContextMenuItem disabled>Paste</ContextMenuItem>
              </ContextMenuGroup>
              <ContextMenuSeparator />
              <ContextMenuGroup>
                <ContextMenuGroupLabel>Arrange</ContextMenuGroupLabel>
                <ContextMenuItem>Bring to front</ContextMenuItem>
                <ContextMenuItem>Send to back</ContextMenuItem>
              </ContextMenuGroup>
            </ContextMenuContent>
          </ContextMenu>
        </ComponentPreview>
        <CodeBlock
          code={`
<ContextMenu>
  <ContextMenuTrigger className="flex h-40 w-full max-w-sm select-none items-center justify-center rounded-md border border-dashed border-input bg-background text-sm text-muted-foreground">
    Right-click or long-press here
  </ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuGroup>
      <ContextMenuGroupLabel>Edit</ContextMenuGroupLabel>
      <ContextMenuItem>Cut</ContextMenuItem>
      <ContextMenuItem>Copy</ContextMenuItem>
      <ContextMenuItem disabled>Paste</ContextMenuItem>
    </ContextMenuGroup>
    <ContextMenuSeparator />
    <ContextMenuGroup>
      <ContextMenuGroupLabel>Arrange</ContextMenuGroupLabel>
      <ContextMenuItem>Bring to front</ContextMenuItem>
      <ContextMenuItem>Send to back</ContextMenuItem>
    </ContextMenuGroup>
  </ContextMenuContent>
</ContextMenu>`}
        />
      </DocsSection>

      <DocsSection
        section={SECTIONS.checkbox_radio}
        description="Control settings with checked / onCheckedChange and value / onValueChange."
      >
        <ComponentPreview>
          <ContextMenuCheckboxRadioExample />
        </ComponentPreview>
        <CodeBlock
          code={`
export function ContextMenuCheckboxRadioExample() {
  const [showGrid, setShowGrid] = useState(true);
  const [zoom, setZoom] = useState("100");

  return (
    <div className="flex w-full flex-col items-center gap-3">
      <p className="text-sm text-muted-foreground">
        Grid {showGrid ? "on" : "off"}, zoom {zoom}%
      </p>
      <ContextMenu>
        <ContextMenuTrigger className="flex h-40 w-full max-w-sm select-none items-center justify-center rounded-md border border-dashed border-input bg-background text-sm text-muted-foreground">
          Right-click or long-press here
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuCheckboxItem checked={showGrid} onCheckedChange={setShowGrid}>
            Show grid
          </ContextMenuCheckboxItem>
          <ContextMenuSeparator />
          <ContextMenuRadioGroup value={zoom} onValueChange={setZoom}>
            <ContextMenuGroupLabel>Zoom</ContextMenuGroupLabel>
            <ContextMenuRadioItem value="50">50%</ContextMenuRadioItem>
            <ContextMenuRadioItem value="100">100%</ContextMenuRadioItem>
            <ContextMenuRadioItem value="200">200%</ContextMenuRadioItem>
          </ContextMenuRadioGroup>
        </ContextMenuContent>
      </ContextMenu>
    </div>
  );
}`}
        />
      </DocsSection>

      <DocsSection
        section={SECTIONS.visible_menu}
        description="A context menu is a shortcut. Offer the same actions through a visible Menu button too."
      >
        <ComponentPreview>
          <div className="flex w-full max-w-sm flex-col gap-2">
            <ContextMenu>
              <ContextMenuTrigger className="flex h-40 w-full max-w-sm select-none items-center justify-center rounded-md border border-dashed border-input bg-background text-sm text-muted-foreground">
                report.pdf
              </ContextMenuTrigger>
              <ContextMenuContent>
                <ContextMenuItem>Download</ContextMenuItem>
                <ContextMenuItem>Rename</ContextMenuItem>
                <ContextMenuItem tone="danger">Delete</ContextMenuItem>
              </ContextMenuContent>
            </ContextMenu>
            <Menu>
              <MenuTrigger render={<Button variant="outline" size="sm" className="self-end" />}>
                File actions
              </MenuTrigger>
              <MenuContent align="end">
                <MenuItem>Download</MenuItem>
                <MenuItem>Rename</MenuItem>
                <MenuItem tone="danger">Delete</MenuItem>
              </MenuContent>
            </Menu>
          </div>
        </ComponentPreview>
        <CodeBlock
          code={`
<div className="flex w-full max-w-sm flex-col gap-2">
  <ContextMenu>
    <ContextMenuTrigger className="flex h-40 w-full max-w-sm select-none items-center justify-center rounded-md border border-dashed border-input bg-background text-sm text-muted-foreground">
      report.pdf
    </ContextMenuTrigger>
    <ContextMenuContent>
      <ContextMenuItem>Download</ContextMenuItem>
      <ContextMenuItem>Rename</ContextMenuItem>
      <ContextMenuItem tone="danger">Delete</ContextMenuItem>
    </ContextMenuContent>
  </ContextMenu>
  <Menu>
    <MenuTrigger render={<Button variant="outline" size="sm" className="self-end" />}>
      File actions
    </MenuTrigger>
    <MenuContent align="end">
      <MenuItem>Download</MenuItem>
      <MenuItem>Rename</MenuItem>
      <MenuItem tone="danger">Delete</MenuItem>
    </MenuContent>
  </Menu>
</div>`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.accessibility}>
        <ul className="flex list-disc flex-col gap-2 pl-5 text-muted-foreground">
          <li>Opens on right-click, on long-press for touch, and with the keyboard context-menu key or Shift+F10 while the trigger area has focus.</li>
          <li>Inside the menu, keyboard behaviour matches <code>Menu</code>: arrow keys, typeahead, Esc to close.</li>
          <li>Many users never discover context menus. Always offer the same actions through a visible control.</li>
          <li>The trigger is a plain <code>div</code>; make sure its content explains what it represents.</li>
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
            href="https://base-ui.com/react/components/context-menu"
            className="font-medium text-foreground underline underline-offset-4"
          >
            Base UI Context Menu docs
          </a>{" "}
          for all props, data attributes and CSS variables.
        </p>
      </DocsSection>

      <DocsSection section={SECTIONS.usage}>
        <CodeBlock
          code={`
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@/components";

<ContextMenu>
  <ContextMenuTrigger>Right-click here</ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem onClick={copy}>Copy</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>`}
        />
      </DocsSection>
    </DocsPage>
  );
}

/** Part / Base UI part / additions table for the API section. */
