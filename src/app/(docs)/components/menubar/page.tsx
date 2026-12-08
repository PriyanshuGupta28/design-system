import type { Metadata } from "next";

import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroupLabel,
  MenuItem,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuSubmenu,
  MenuSubmenuContent,
  MenuSubmenuTrigger,
  Menubar,
  MenubarTrigger,
} from "@/components";

import { ApiTable, type ApiRow } from "../../../_components/docs/api-table";
import { CodeBlock } from "../../../_components/docs/code-block";
import { ComponentShowcase } from "../../../_components/docs/component-showcase";
import { ComponentPreview } from "../../../_components/docs/component-preview";
import type { TocItem } from "../../../_components/docs/docs.types";
import { DocsPage } from "../../../_components/docs/docs-page";
import { DocsSection } from "../../../_components/docs/docs-section";
import { MenubarControlledExample } from "./_examples/menubar-controlled";

export const metadata: Metadata = {
  title: "Menubar",
  description: "A horizontal bar of application menus.",
};

/** One object drives both the headings and the table of contents. */
const SECTIONS = {
  anatomy: { id: "anatomy", title: "Anatomy" },
  controlled: { id: "controlled", title: "Actions and settings" },
  vertical: { id: "vertical", title: "Vertical" },
  disabled: { id: "disabled", title: "Disabled" },
  accessibility: { id: "accessibility", title: "Accessibility" },
  api: { id: "api", title: "API" },
  usage: { id: "usage", title: "Usage" },
} as const satisfies Record<string, TocItem>;

/** Our parts, the Base UI part each wraps, and what we add on top. */
const API: readonly ApiRow[] = [
  {
    part: "Menubar",
    wraps: "Menubar",
    props: "Bar styles (horizontal and vertical).",
  },
  {
    part: "MenubarTrigger",
    wraps: "Menu.Trigger",
    props: "Bar-button styles; tinted while its menu is open. Use it inside a Menu.",
  },
  {
    part: "Menu, MenuContent, MenuItem…",
    wraps: "Menu parts",
    props: "See the Menu page.",
  },
];

export default function MenubarPage() {
  return (
    <DocsPage
      title="Menubar"
      description="A horizontal bar of application menus with arrow-key navigation between them. Built on Base UI Menubar; the menus are our Menu parts."
      toc={Object.values(SECTIONS)}
    >
      <ComponentShowcase
        slug="menubar"
        code={`
        <Menubar aria-label="Application">
          <Menu>
            <MenubarTrigger>File</MenubarTrigger>
            <MenuContent>
              <MenuItem>New tab</MenuItem>
              <MenuItem>New window</MenuItem>
              <MenuSubmenu>
                <MenuSubmenuTrigger>Share</MenuSubmenuTrigger>
                <MenuSubmenuContent>
                  <MenuItem>Email link</MenuItem>
                  <MenuItem>Messages</MenuItem>
                </MenuSubmenuContent>
              </MenuSubmenu>
              <MenuSeparator />
              <MenuItem>Print…</MenuItem>
            </MenuContent>
          </Menu>
          <Menu>
            <MenubarTrigger>Edit</MenubarTrigger>
            <MenuContent>
              <MenuItem>Undo</MenuItem>
              <MenuItem disabled>Redo</MenuItem>
              <MenuSeparator />
              <MenuItem>Cut</MenuItem>
              <MenuItem>Copy</MenuItem>
              <MenuItem>Paste</MenuItem>
            </MenuContent>
          </Menu>
          <Menu>
            <MenubarTrigger>View</MenubarTrigger>
            <MenuContent>
              <MenuCheckboxItem defaultChecked>Show bookmarks</MenuCheckboxItem>
              <MenuCheckboxItem>Show full URLs</MenuCheckboxItem>
              <MenuSeparator />
              <MenuRadioGroup defaultValue="comfortable">
                <MenuGroupLabel>Density</MenuGroupLabel>
                <MenuRadioItem value="compact">Compact</MenuRadioItem>
                <MenuRadioItem value="comfortable">Comfortable</MenuRadioItem>
              </MenuRadioGroup>
            </MenuContent>
          </Menu>
        </Menubar>`}
      >
                <ComponentPreview>
                  <Menubar aria-label="Application">
                    <Menu>
                      <MenubarTrigger>File</MenubarTrigger>
                      <MenuContent>
                        <MenuItem>New tab</MenuItem>
                        <MenuItem>New window</MenuItem>
                        <MenuSubmenu>
                          <MenuSubmenuTrigger>Share</MenuSubmenuTrigger>
                          <MenuSubmenuContent>
                            <MenuItem>Email link</MenuItem>
                            <MenuItem>Messages</MenuItem>
                          </MenuSubmenuContent>
                        </MenuSubmenu>
                        <MenuSeparator />
                        <MenuItem>Print…</MenuItem>
                      </MenuContent>
                    </Menu>
                    <Menu>
                      <MenubarTrigger>Edit</MenubarTrigger>
                      <MenuContent>
                        <MenuItem>Undo</MenuItem>
                        <MenuItem disabled>Redo</MenuItem>
                        <MenuSeparator />
                        <MenuItem>Cut</MenuItem>
                        <MenuItem>Copy</MenuItem>
                        <MenuItem>Paste</MenuItem>
                      </MenuContent>
                    </Menu>
                    <Menu>
                      <MenubarTrigger>View</MenubarTrigger>
                      <MenuContent>
                        <MenuCheckboxItem defaultChecked>Show bookmarks</MenuCheckboxItem>
                        <MenuCheckboxItem>Show full URLs</MenuCheckboxItem>
                        <MenuSeparator />
                        <MenuRadioGroup defaultValue="comfortable">
                          <MenuGroupLabel>Density</MenuGroupLabel>
                          <MenuRadioItem value="compact">Compact</MenuRadioItem>
                          <MenuRadioItem value="comfortable">Comfortable</MenuRadioItem>
                        </MenuRadioGroup>
                      </MenuContent>
                    </Menu>
                  </Menubar>
                </ComponentPreview>
      
      </ComponentShowcase>



      <DocsSection
        section={SECTIONS.anatomy}
        description="Each menu in the bar is a Menu with a MenubarTrigger. Everything inside MenuContent is the usual Menu parts."
      >
        <CodeBlock
          code={`
<Menubar>
  <Menu>
    <MenubarTrigger />
    <MenuContent>
      <MenuItem />
      <MenuSubmenu>
        <MenuSubmenuTrigger />
        <MenuSubmenuContent />
      </MenuSubmenu>
    </MenuContent>
  </Menu>
</Menubar>`}
        />
      </DocsSection>

      <DocsSection
        section={SECTIONS.controlled}
        description="Items run actions in onClick; checkbox and radio items can be controlled."
      >
        <ComponentPreview>
          <MenubarControlledExample />
        </ComponentPreview>
        <CodeBlock
          code={`
export function MenubarControlledExample() {
  const [lastAction, setLastAction] = useState("none");
  const [wordWrap, setWordWrap] = useState(true);
  const [theme, setTheme] = useState("system");

  return (
    <div className="flex flex-col items-center gap-3">
      <p className="text-sm text-muted-foreground">
        Last action: {lastAction}. Word wrap {wordWrap ? "on" : "off"}, theme {theme}.
      </p>
      <Menubar aria-label="Editor">
        <Menu>
          <MenubarTrigger>File</MenubarTrigger>
          <MenuContent>
            <MenuItem onClick={() => setLastAction("Save")}>Save</MenuItem>
            <MenuItem onClick={() => setLastAction("Save as")}>Save as…</MenuItem>
          </MenuContent>
        </Menu>
        <Menu>
          <MenubarTrigger>View</MenubarTrigger>
          <MenuContent>
            <MenuCheckboxItem checked={wordWrap} onCheckedChange={setWordWrap}>
              Word wrap
            </MenuCheckboxItem>
            <MenuSeparator />
            <MenuRadioGroup value={theme} onValueChange={setTheme}>
              <MenuGroupLabel>Theme</MenuGroupLabel>
              <MenuRadioItem value="light">Light</MenuRadioItem>
              <MenuRadioItem value="dark">Dark</MenuRadioItem>
              <MenuRadioItem value="system">System</MenuRadioItem>
            </MenuRadioGroup>
          </MenuContent>
        </Menu>
      </Menubar>
    </div>
  );
}`}
        />
      </DocsSection>

      <DocsSection
        section={SECTIONS.vertical}
        description="Set orientation to vertical. Menus then open to the side and the up and down arrow keys move between them."
      >
        <ComponentPreview>
          <Menubar aria-label="Sidebar" orientation="vertical">
            <Menu>
              <MenubarTrigger>Projects</MenubarTrigger>
              <MenuContent>
                <MenuItem>New project</MenuItem>
                <MenuItem>Import</MenuItem>
              </MenuContent>
            </Menu>
            <Menu>
              <MenubarTrigger>Team</MenubarTrigger>
              <MenuContent>
                <MenuItem>Members</MenuItem>
                <MenuItem>Invite</MenuItem>
              </MenuContent>
            </Menu>
          </Menubar>
        </ComponentPreview>
        <CodeBlock
          code={`
<Menubar aria-label="Sidebar" orientation="vertical">
  <Menu>
    <MenubarTrigger>Projects</MenubarTrigger>
    <MenuContent>
      <MenuItem>New project</MenuItem>
      <MenuItem>Import</MenuItem>
    </MenuContent>
  </Menu>
  <Menu>
    <MenubarTrigger>Team</MenubarTrigger>
    <MenuContent>
      <MenuItem>Members</MenuItem>
      <MenuItem>Invite</MenuItem>
    </MenuContent>
  </Menu>
</Menubar>`}
        />
      </DocsSection>

      <DocsSection
        section={SECTIONS.disabled}
        description="Disable a single menu with disabled on its Menu, or the whole bar with disabled on Menubar."
      >
        <ComponentPreview>
          <Menubar aria-label="Document">
            <Menu>
              <MenubarTrigger>File</MenubarTrigger>
              <MenuContent>
                <MenuItem>Open</MenuItem>
              </MenuContent>
            </Menu>
            <Menu disabled>
              <MenubarTrigger>Help</MenubarTrigger>
            </Menu>
          </Menubar>
        </ComponentPreview>
        <CodeBlock
          code={`
<Menubar aria-label="Document">
  <Menu>
    <MenubarTrigger>File</MenubarTrigger>
    <MenuContent>
      <MenuItem>Open</MenuItem>
    </MenuContent>
  </Menu>
  <Menu disabled>
    <MenubarTrigger>Help</MenubarTrigger>
  </Menu>
</Menubar>`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.accessibility}>
        <ul className="flex list-disc flex-col gap-2 pl-5 text-muted-foreground">
          <li>The bar has <code>role=&quot;menubar&quot;</code>; give it an <code>aria-label</code>.</li>
          <li>Left and right arrows move between menus (up and down when vertical). While one menu is open, moving to the next opens it.</li>
          <li>Inside a menu, keyboard behaviour matches <code>Menu</code>.</li>
          <li>The bar is a single Tab stop.</li>
        </ul>
      </DocsSection>

      <DocsSection
        section={SECTIONS.api}
        description="Every Base UI prop passes through to the part it wraps. See the Menu page for the parts inside each menu."
      >
        <ApiTable rows={API} />
        <p className="text-sm text-muted-foreground">
          See the{" "}
          <a
            href="https://base-ui.com/react/components/menubar"
            className="font-medium text-foreground underline underline-offset-4"
          >
            Base UI Menubar docs
          </a>{" "}
          for all props, data attributes and CSS variables.
        </p>
      </DocsSection>

      <DocsSection section={SECTIONS.usage}>
        <CodeBlock
          code={`
import {
  Menu,
  Menubar,
  MenubarTrigger,
  MenuContent,
  MenuItem,
} from "@/components";

<Menubar aria-label="Application">
  <Menu>
    <MenubarTrigger>File</MenubarTrigger>
    <MenuContent>
      <MenuItem onClick={save}>Save</MenuItem>
    </MenuContent>
  </Menu>
</Menubar>`}
        />
      </DocsSection>
    </DocsPage>
  );
}

/** Part / Base UI part / additions table for the API section. */
