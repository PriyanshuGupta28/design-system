import type { Metadata } from "next";
import Link from "next/link";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIcon,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from "@/components";

import { ApiTable, type ApiRow } from "../../../_components/docs/api-table";
import { CodeBlock } from "../../../_components/docs/code-block";
import { ComponentShowcase } from "../../../_components/docs/component-showcase";
import { ComponentPreview } from "../../../_components/docs/component-preview";
import type { TocItem } from "../../../_components/docs/docs.types";
import { DocsPage } from "../../../_components/docs/docs-page";
import { DocsSection } from "../../../_components/docs/docs-section";

export const metadata: Metadata = {
  title: "Navigation Menu",
  description: "Site navigation with rich dropdown panels.",
};

/** One object drives both the headings and the table of contents. */
const SECTIONS = {
  anatomy: { id: "anatomy", title: "Anatomy" },
  active_link: { id: "active-link", title: "Active link" },
  positioning: { id: "positioning", title: "Positioning" },
  accessibility: { id: "accessibility", title: "Accessibility" },
  api: { id: "api", title: "API" },
  usage: { id: "usage", title: "Usage" },
} as const satisfies Record<string, TocItem>;

/** Our parts, the Base UI part each wraps, and what we add on top. */
const API: readonly ApiRow[] = [
  {
    part: "NavigationMenu",
    wraps: "NavigationMenu.Root",
    props: "Nothing beyond layout.",
  },
  {
    part: "NavigationMenuList",
    wraps: "NavigationMenu.List",
    props: "Row layout.",
  },
  {
    part: "NavigationMenuItem",
    wraps: "NavigationMenu.Item",
    props: "Nothing.",
  },
  {
    part: "NavigationMenuTrigger",
    wraps: "NavigationMenu.Trigger",
    props: "Trigger styles; tinted while open.",
  },
  {
    part: "NavigationMenuIcon",
    wraps: "NavigationMenu.Icon",
    props: "Defaults to ChevronDownIcon; flips while open.",
  },
  {
    part: "NavigationMenuContent",
    wraps: "NavigationMenu.Content",
    props: "Padding and slide-in animation.",
  },
  {
    part: "NavigationMenuLink",
    wraps: "NavigationMenu.Link",
    props: "Link styles; highlighted when active.",
  },
  {
    part: "NavigationMenuViewport",
    wraps: "NavigationMenu.Portal + Positioner + Popup + Viewport",
    props: "Positioning props side, align, sideOffset (default 8), alignOffset, collisionAvoidance, collisionPadding, sticky, positionMethod.",
  },
];

export default function NavigationMenuPage() {
  return (
    <DocsPage
      title="Navigation Menu"
      description="Site navigation whose items reveal rich panels on hover or click. Built on Base UI Navigation Menu."
      toc={Object.values(SECTIONS)}
    >
      <ComponentShowcase
        slug="navigation-menu"
        code={`
        <NavigationMenu aria-label="Example">
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>
                Overlays
                <NavigationMenuIcon />
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-96 max-w-full grid-cols-2 gap-1">
                  <li>
                    <NavigationMenuLink render={<Link href="/components/dialog" />}>
                      Dialog
                      <span className="text-muted-foreground">A modal window over the page.</span>
                    </NavigationMenuLink>
                  </li>
                  <li>
                    <NavigationMenuLink render={<Link href="/components/drawer" />}>
                      Drawer
                      <span className="text-muted-foreground">A panel that slides in from an edge.</span>
                    </NavigationMenuLink>
                  </li>
                  <li>
                    <NavigationMenuLink render={<Link href="/components/popover" />}>
                      Popover
                      <span className="text-muted-foreground">A panel anchored to a trigger.</span>
                    </NavigationMenuLink>
                  </li>
                  <li>
                    <NavigationMenuLink render={<Link href="/components/tooltip" />}>
                      Tooltip
                      <span className="text-muted-foreground">A short hint on hover or focus.</span>
                    </NavigationMenuLink>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger>
                Menus
                <NavigationMenuIcon />
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="flex w-64 flex-col gap-1">
                  <li>
                    <NavigationMenuLink render={<Link href="/components/menu" />}>Menu</NavigationMenuLink>
                  </li>
                  <li>
                    <NavigationMenuLink render={<Link href="/components/context-menu" />}>
                      Context Menu
                    </NavigationMenuLink>
                  </li>
                  <li>
                    <NavigationMenuLink render={<Link href="/components/menubar" />}>Menubar</NavigationMenuLink>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink render={<Link href="/components" />}>All components</NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
          <NavigationMenuViewport />
        </NavigationMenu>`}
      >
                <ComponentPreview>
                  <NavigationMenu aria-label="Example">
                    <NavigationMenuList>
                      <NavigationMenuItem>
                        <NavigationMenuTrigger>
                          Overlays
                          <NavigationMenuIcon />
                        </NavigationMenuTrigger>
                        <NavigationMenuContent>
                          <ul className="grid w-96 max-w-full grid-cols-2 gap-1">
                            <li>
                              <NavigationMenuLink render={<Link href="/components/dialog" />}>
                                Dialog
                                <span className="text-muted-foreground">A modal window over the page.</span>
                              </NavigationMenuLink>
                            </li>
                            <li>
                              <NavigationMenuLink render={<Link href="/components/drawer" />}>
                                Drawer
                                <span className="text-muted-foreground">A panel that slides in from an edge.</span>
                              </NavigationMenuLink>
                            </li>
                            <li>
                              <NavigationMenuLink render={<Link href="/components/popover" />}>
                                Popover
                                <span className="text-muted-foreground">A panel anchored to a trigger.</span>
                              </NavigationMenuLink>
                            </li>
                            <li>
                              <NavigationMenuLink render={<Link href="/components/tooltip" />}>
                                Tooltip
                                <span className="text-muted-foreground">A short hint on hover or focus.</span>
                              </NavigationMenuLink>
                            </li>
                          </ul>
                        </NavigationMenuContent>
                      </NavigationMenuItem>
                      <NavigationMenuItem>
                        <NavigationMenuTrigger>
                          Menus
                          <NavigationMenuIcon />
                        </NavigationMenuTrigger>
                        <NavigationMenuContent>
                          <ul className="flex w-64 flex-col gap-1">
                            <li>
                              <NavigationMenuLink render={<Link href="/components/menu" />}>Menu</NavigationMenuLink>
                            </li>
                            <li>
                              <NavigationMenuLink render={<Link href="/components/context-menu" />}>
                                Context Menu
                              </NavigationMenuLink>
                            </li>
                            <li>
                              <NavigationMenuLink render={<Link href="/components/menubar" />}>Menubar</NavigationMenuLink>
                            </li>
                          </ul>
                        </NavigationMenuContent>
                      </NavigationMenuItem>
                      <NavigationMenuItem>
                        <NavigationMenuLink render={<Link href="/components" />}>All components</NavigationMenuLink>
                      </NavigationMenuItem>
                    </NavigationMenuList>
                    <NavigationMenuViewport />
                  </NavigationMenu>
                </ComponentPreview>
      
      </ComponentShowcase>



      <DocsSection
        section={SECTIONS.anatomy}
        description="Render one NavigationMenuViewport after the list. It holds the Base UI Portal, Positioner, Popup and Viewport, and shows the active item's content."
      >
        <CodeBlock
          code={`
<NavigationMenu>
  <NavigationMenuList>
    <NavigationMenuItem>
      <NavigationMenuTrigger>
        <NavigationMenuIcon />
      </NavigationMenuTrigger>
      <NavigationMenuContent>
        <NavigationMenuLink />
      </NavigationMenuContent>
    </NavigationMenuItem>
    <NavigationMenuItem>
      <NavigationMenuLink />
    </NavigationMenuItem>
  </NavigationMenuList>
  <NavigationMenuViewport />
</NavigationMenu>`}
        />
      </DocsSection>

      <DocsSection
        section={SECTIONS.active_link}
        description="Mark the current page with active. Base UI sets aria-current on it."
      >
        <ComponentPreview>
          <NavigationMenu aria-label="Sections">
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuLink render={<Link href="/components/menu" />}>Menu</NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink active render={<Link href="/components/navigation-menu" />}>
                  Navigation Menu
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink render={<Link href="/components/toolbar" />}>Toolbar</NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </ComponentPreview>
        <CodeBlock
          code={`
<NavigationMenu aria-label="Sections">
  <NavigationMenuList>
    <NavigationMenuItem>
      <NavigationMenuLink render={<Link href="/components/menu" />}>Menu</NavigationMenuLink>
    </NavigationMenuItem>
    <NavigationMenuItem>
      <NavigationMenuLink active render={<Link href="/components/navigation-menu" />}>
        Navigation Menu
      </NavigationMenuLink>
    </NavigationMenuItem>
    <NavigationMenuItem>
      <NavigationMenuLink render={<Link href="/components/toolbar" />}>Toolbar</NavigationMenuLink>
    </NavigationMenuItem>
  </NavigationMenuList>
</NavigationMenu>`}
        />
      </DocsSection>

      <DocsSection
        section={SECTIONS.positioning}
        description="Pass positioning props to NavigationMenuViewport, for example align start."
      >
        <ComponentPreview>
          <NavigationMenu aria-label="Resources">
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger>
                  Resources
                  <NavigationMenuIcon />
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="flex w-64 flex-col gap-1">
                    <li>
                      <NavigationMenuLink render={<Link href="/components" />}>
                        Components
                        <span className="text-muted-foreground">Every component in the library.</span>
                      </NavigationMenuLink>
                    </li>
                    <li>
                      <NavigationMenuLink render={<Link href="/" />}>
                        Home
                        <span className="text-muted-foreground">Back to the start page.</span>
                      </NavigationMenuLink>
                    </li>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
            <NavigationMenuViewport align="start" />
          </NavigationMenu>
        </ComponentPreview>
        <CodeBlock
          code={`
<NavigationMenu aria-label="Resources">
  <NavigationMenuList>
    <NavigationMenuItem>
      <NavigationMenuTrigger>
        Resources
        <NavigationMenuIcon />
      </NavigationMenuTrigger>
      <NavigationMenuContent>
        <ul className="flex w-64 flex-col gap-1">
          <li>
            <NavigationMenuLink render={<Link href="/components" />}>
              Components
              <span className="text-muted-foreground">Every component in the library.</span>
            </NavigationMenuLink>
          </li>
          <li>
            <NavigationMenuLink render={<Link href="/" />}>
              Home
              <span className="text-muted-foreground">Back to the start page.</span>
            </NavigationMenuLink>
          </li>
        </ul>
      </NavigationMenuContent>
    </NavigationMenuItem>
  </NavigationMenuList>
  <NavigationMenuViewport align="start" />
</NavigationMenu>`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.accessibility}>
        <ul className="flex list-disc flex-col gap-2 pl-5 text-muted-foreground">
          <li>Renders a <code>nav</code> landmark; give it a unique <code>aria-label</code>.</li>
          <li>Triggers are buttons with <code>aria-expanded</code>; they open on hover, click, Enter or Space.</li>
          <li>Tab moves through triggers and links; Esc closes the open panel and returns focus to its trigger.</li>
          <li>Use <code>active</code> on the link to the current page so it gets <code>aria-current=&quot;page&quot;</code>.</li>
          <li>Panel transitions are disabled under reduced motion.</li>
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
            href="https://base-ui.com/react/components/navigation-menu"
            className="font-medium text-foreground underline underline-offset-4"
          >
            Base UI Navigation Menu docs
          </a>{" "}
          for all props, data attributes and CSS variables.
        </p>
      </DocsSection>

      <DocsSection section={SECTIONS.usage}>
        <CodeBlock
          code={`
import Link from "next/link";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIcon,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from "@/components";

<NavigationMenu aria-label="Main">
  <NavigationMenuList>
    <NavigationMenuItem>
      <NavigationMenuTrigger>
        Docs
        <NavigationMenuIcon />
      </NavigationMenuTrigger>
      <NavigationMenuContent>
        <NavigationMenuLink render={<Link href="/docs" />}>Getting started</NavigationMenuLink>
      </NavigationMenuContent>
    </NavigationMenuItem>
  </NavigationMenuList>
  <NavigationMenuViewport />
</NavigationMenu>`}
        />
      </DocsSection>
    </DocsPage>
  );
}

/** Part / Base UI part / additions table for the API section. */
