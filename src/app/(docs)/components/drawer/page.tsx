import type { Metadata } from "next";

import {
  Button,
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
  DrawerTrigger,
} from "@/components";

import { ApiTable } from "../../../_components/docs/api-table";
import { CodeBlock } from "../../../_components/docs/code-block";
import { ComponentShowcase } from "../../../_components/docs/component-showcase";
import { ComponentPreview } from "../../../_components/docs/component-preview";
import type { TocItem } from "../../../_components/docs/docs.types";
import { DocsPage } from "../../../_components/docs/docs-page";
import { DocsSection } from "../../../_components/docs/docs-section";
import { DrawerControlledExample } from "./_examples/drawer-controlled";

export const metadata: Metadata = {
  title: "Drawer",
  description: "A panel that slides in from the edge.",
};

const SECTIONS = {
  anatomy: { id: "anatomy", title: "Anatomy" },
  sides: { id: "sides", title: "Sides" },
  controlled: { id: "controlled", title: "Controlled" },
  accessibility: { id: "accessibility", title: "Accessibility" },
  api: { id: "api", title: "API" },
  usage: { id: "usage", title: "Usage" },
} as const satisfies Record<string, TocItem>;

const SIDES = ["left", "right"] as const;

const API = [
  {
    part: "Drawer",
    wraps: "Drawer.Root",
    props: 'side?: "left" | "right" (default "left"; also sets the swipe direction)',
  },
  { part: "DrawerTrigger", wraps: "Drawer.Trigger", props: "—" },
  {
    part: "DrawerContent",
    wraps: "Drawer.Portal + Backdrop + Viewport + Popup + Content",
    props: "backdropClassName?: string",
  },
  { part: "DrawerTitle", wraps: "Drawer.Title", props: "—" },
  { part: "DrawerDescription", wraps: "Drawer.Description", props: "—" },
  { part: "DrawerClose", wraps: "Drawer.Close", props: "—" },
] as const;

export default function DrawerPage() {
  return (
    <DocsPage
      title="Drawer"
      description="A panel that slides in from the edge, with swipe to dismiss. Built on Base UI Drawer."
      toc={Object.values(SECTIONS)}
    >
      <ComponentShowcase
        slug="drawer"
        code={`
        <Drawer>
          <DrawerTrigger render={<Button variant="outline" />}>Open drawer</DrawerTrigger>
          <DrawerContent className="gap-4 p-6">
            <DrawerTitle>Filters</DrawerTitle>
            <DrawerDescription>Narrow the list by status and owner.</DrawerDescription>
            <div className="mt-auto flex justify-end">
              <DrawerClose render={<Button />}>Done</DrawerClose>
            </div>
          </DrawerContent>
        </Drawer>`}
      >
                <ComponentPreview>
                  <Drawer>
                    <DrawerTrigger render={<Button variant="outline" />}>Open drawer</DrawerTrigger>
                    <DrawerContent className="gap-4 p-6">
                      <DrawerTitle>Filters</DrawerTitle>
                      <DrawerDescription>Narrow the list by status and owner.</DrawerDescription>
                      <div className="mt-auto flex justify-end">
                        <DrawerClose render={<Button />}>Done</DrawerClose>
                      </div>
                    </DrawerContent>
                  </Drawer>
                </ComponentPreview>
      
      </ComponentShowcase>



      <DocsSection
        section={SECTIONS.anatomy}
        description="DrawerContent renders the portal, backdrop and viewport for you. It has no padding, so pass your own."
      >
        <CodeBlock
          code={`
<Drawer>
  <DrawerTrigger />
  <DrawerContent>
    <DrawerTitle />
    <DrawerDescription />
    <DrawerClose />
  </DrawerContent>
</Drawer>`}
        />
      </DocsSection>

      <DocsSection
        section={SECTIONS.sides}
        description="side sets the edge the drawer slides from and the direction you swipe to dismiss it."
      >
        <ComponentPreview>
          {SIDES.map((side) => (
            <Drawer key={side} side={side}>
              <DrawerTrigger render={<Button variant="outline" />}>{side}</DrawerTrigger>
              <DrawerContent className="gap-4 p-6">
                <DrawerTitle>From the {side}</DrawerTitle>
                <DrawerDescription>Swipe {side} or press Esc to close.</DrawerDescription>
                <div className="mt-auto flex justify-end">
                  <DrawerClose render={<Button variant="outline" />}>Close</DrawerClose>
                </div>
              </DrawerContent>
            </Drawer>
          ))}
        </ComponentPreview>
        <CodeBlock
          code={`
const SIDES = ["left", "right"] as const;

{SIDES.map((side) => (
  <Drawer key={side} side={side}>
    <DrawerTrigger render={<Button variant="outline" />}>{side}</DrawerTrigger>
    <DrawerContent className="gap-4 p-6">
      <DrawerTitle>From the {side}</DrawerTitle>
      <DrawerDescription>Swipe {side} or press Esc to close.</DrawerDescription>
      <div className="mt-auto flex justify-end">
        <DrawerClose render={<Button variant="outline" />}>Close</DrawerClose>
      </div>
    </DrawerContent>
  </Drawer>
))}`}
        />
      </DocsSection>

      <DocsSection
        section={SECTIONS.controlled}
        description="Control the open state to close the drawer when a navigation link is chosen."
      >
        <ComponentPreview>
          <DrawerControlledExample />
        </ComponentPreview>
        <CodeBlock code={`
const LINKS = [
  { href: "/components/dialog", label: "Dialog" },
  { href: "/components/popover", label: "Popover" },
  { href: "/components/tooltip", label: "Tooltip" },
];

/** A navigation drawer that closes when a link is chosen. */
export function DrawerControlledExample() {
  const [open, setOpen] = useState(false);

  return (
    <Drawer side="left" open={open} onOpenChange={setOpen}>
      <DrawerTrigger render={<Button variant="outline" size="icon" />} aria-label="Open navigation">
        <MenuIcon className="size-5" />
      </DrawerTrigger>
      <DrawerContent className="gap-4 p-4">
        <div className="flex items-center justify-between">
          <DrawerTitle>Components</DrawerTitle>
          <DrawerClose render={<Button variant="ghost" size="icon" />} aria-label="Close navigation">
            <CloseIcon className="size-5" />
          </DrawerClose>
        </div>
        <nav aria-label="Components">
          <ul className="flex flex-col gap-1">
            {LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-3 py-2 text-sm hover:bg-muted"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </DrawerContent>
    </Drawer>
  );
}`} />
      </DocsSection>

      <DocsSection section={SECTIONS.accessibility}>
        <ul className="flex list-disc flex-col gap-2 pl-5 text-muted-foreground">
          <li>
            Modal: renders <code>role=&quot;dialog&quot;</code>, traps focus, locks page scroll and
            returns focus to the trigger on close.
          </li>
          <li>Esc, a click on the backdrop, or a swipe towards its edge closes it.</li>
          <li>
            Always render a <code>DrawerTitle</code>: it is the drawer&apos;s accessible name.
          </li>
          <li>Icon-only triggers and close buttons need an <code>aria-label</code>.</li>
          <li>The slide animation is disabled under reduced motion.</li>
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
            href="https://base-ui.com/react/components/drawer"
            className="font-medium text-foreground underline underline-offset-4"
          >
            Base UI Drawer docs
          </a>{" "}
          for all props, data attributes and CSS variables.
        </p>
      </DocsSection>

      <DocsSection section={SECTIONS.usage}>
        <CodeBlock
          code={`
import {
  Button,
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
  DrawerTrigger,
} from "@/components";

<Drawer side="right">
  <DrawerTrigger render={<Button />}>Open</DrawerTrigger>
  <DrawerContent className="gap-4 p-6">
    <DrawerTitle>Title</DrawerTitle>
    <DrawerDescription>Description</DrawerDescription>
    <DrawerClose render={<Button variant="ghost" />}>Close</DrawerClose>
  </DrawerContent>
</Drawer>`}
        />
      </DocsSection>
    </DocsPage>
  );
}

/** Each exported part, the Base UI part it wraps, and the props we add. */
