import type { Metadata } from "next";

import {
  Button,
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@/components";
import { CloseIcon } from "@/icons";

import { ApiTable } from "../../../_components/docs/api-table";
import { CodeBlock } from "../../../_components/docs/code-block";
import { ComponentShowcase } from "../../../_components/docs/component-showcase";
import { ComponentPreview } from "../../../_components/docs/component-preview";
import type { TocItem } from "../../../_components/docs/docs.types";
import { DocsPage } from "../../../_components/docs/docs-page";
import { DocsSection } from "../../../_components/docs/docs-section";

export const metadata: Metadata = {
  title: "Popover",
  description: "Rich content anchored to a trigger.",
};

const SECTIONS = {
  anatomy: { id: "anatomy", title: "Anatomy" },
  placement: { id: "placement", title: "Placement" },
  close: { id: "close-button", title: "Close button" },
  hover: { id: "open-on-hover", title: "Open on hover" },
  accessibility: { id: "accessibility", title: "Accessibility" },
  api: { id: "api", title: "API" },
  usage: { id: "usage", title: "Usage" },
} as const satisfies Record<string, TocItem>;

const SIDES = ["top", "right", "bottom", "left"] as const;

const API = [
  { part: "Popover", wraps: "Popover.Root", props: "—" },
  { part: "PopoverTrigger", wraps: "Popover.Trigger", props: "—" },
  {
    part: "PopoverContent",
    wraps: "Popover.Portal + Positioner + Popup",
    props: "side, align, sideOffset (8), alignOffset, anchor, collisionAvoidance, collisionPadding, sticky, positionMethod (to Positioner)",
  },
  { part: "PopoverTitle", wraps: "Popover.Title", props: "—" },
  { part: "PopoverDescription", wraps: "Popover.Description", props: "—" },
  { part: "PopoverClose", wraps: "Popover.Close", props: "—" },
] as const;

export default function PopoverPage() {
  return (
    <DocsPage
      title="Popover"
      description="Rich content anchored to a trigger. Built on Base UI Popover."
      toc={Object.values(SECTIONS)}
    >
      <ComponentShowcase
        slug="popover"
        code={`
        <Popover>
          <PopoverTrigger render={<Button variant="outline" />}>Shipping</PopoverTrigger>
          <PopoverContent>
            <PopoverTitle>Free shipping</PopoverTitle>
            <PopoverDescription>
              Orders over 50 euros ship free and arrive in 2 to 3 business days.
            </PopoverDescription>
          </PopoverContent>
        </Popover>`}
      >
                <ComponentPreview>
                  <Popover>
                    <PopoverTrigger render={<Button variant="outline" />}>Shipping</PopoverTrigger>
                    <PopoverContent>
                      <PopoverTitle>Free shipping</PopoverTitle>
                      <PopoverDescription>
                        Orders over 50 euros ship free and arrive in 2 to 3 business days.
                      </PopoverDescription>
                    </PopoverContent>
                  </Popover>
                </ComponentPreview>
      
      </ComponentShowcase>



      <DocsSection
        section={SECTIONS.anatomy}
        description="PopoverContent renders the portal and positioner for you."
      >
        <CodeBlock
          code={`
<Popover>
  <PopoverTrigger />
  <PopoverContent>
    <PopoverTitle />
    <PopoverDescription />
    <PopoverClose />
  </PopoverContent>
</Popover>`}
        />
      </DocsSection>

      <DocsSection
        section={SECTIONS.placement}
        description="Set side and align on PopoverContent. It flips automatically when there is no room."
      >
        <ComponentPreview>
          {SIDES.map((side) => (
            <Popover key={side}>
              <PopoverTrigger render={<Button variant="outline" />}>{side}</PopoverTrigger>
              <PopoverContent side={side}>
                <PopoverDescription>Opens on the {side} side.</PopoverDescription>
              </PopoverContent>
            </Popover>
          ))}
        </ComponentPreview>
        <CodeBlock
          code={`
const SIDES = ["top", "right", "bottom", "left"] as const;

{SIDES.map((side) => (
  <Popover key={side}>
    <PopoverTrigger render={<Button variant="outline" />}>{side}</PopoverTrigger>
    <PopoverContent side={side}>
      <PopoverDescription>Opens on the {side} side.</PopoverDescription>
    </PopoverContent>
  </Popover>
))}`}
        />
      </DocsSection>

      <DocsSection
        section={SECTIONS.close}
        description="Compose PopoverClose with an icon Button. Esc and an outside click also close it."
      >
        <ComponentPreview>
          <Popover>
            <PopoverTrigger render={<Button variant="outline" />}>What&apos;s new</PopoverTrigger>
            <PopoverContent align="start">
              <div className="flex items-start justify-between gap-2">
                <PopoverTitle>Version 2.0</PopoverTitle>
                <PopoverClose
                  render={<Button variant="ghost" size="icon" className="-mr-2 -mt-2 size-8" />}
                  aria-label="Close"
                >
                  <CloseIcon className="size-4" />
                </PopoverClose>
              </div>
              <PopoverDescription>Dark mode, new tokens and faster builds.</PopoverDescription>
            </PopoverContent>
          </Popover>
        </ComponentPreview>
        <CodeBlock
          code={`
<Popover>
  <PopoverTrigger render={<Button variant="outline" />}>What's new</PopoverTrigger>
  <PopoverContent align="start">
    <div className="flex items-start justify-between gap-2">
      <PopoverTitle>Version 2.0</PopoverTitle>
      <PopoverClose
        render={<Button variant="ghost" size="icon" className="-mr-2 -mt-2 size-8" />}
        aria-label="Close"
      >
        <CloseIcon className="size-4" />
      </PopoverClose>
    </div>
    <PopoverDescription>Dark mode, new tokens and faster builds.</PopoverDescription>
  </PopoverContent>
</Popover>`}
        />
      </DocsSection>

      <DocsSection
        section={SECTIONS.hover}
        description="For info tips, set openOnHover on the trigger. Unlike a tooltip, it still opens on click and touch."
      >
        <ComponentPreview>
          <Popover>
            <PopoverTrigger render={<Button variant="ghost" />} openOnHover delay={200}>
              What is a token?
            </PopoverTrigger>
            <PopoverContent>
              <PopoverTitle>Design token</PopoverTitle>
              <PopoverDescription>
                A named value, such as a colour or radius, shared by every component.
              </PopoverDescription>
            </PopoverContent>
          </Popover>
        </ComponentPreview>
        <CodeBlock
          code={`
<Popover>
  <PopoverTrigger render={<Button variant="ghost" />} openOnHover delay={200}>
    What is a token?
  </PopoverTrigger>
  <PopoverContent>
    <PopoverTitle>Design token</PopoverTitle>
    <PopoverDescription>
      A named value, such as a colour or radius, shared by every component.
    </PopoverDescription>
  </PopoverContent>
</Popover>`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.accessibility}>
        <ul className="flex list-disc flex-col gap-2 pl-5 text-muted-foreground">
          <li>
            The trigger gets <code>aria-expanded</code> and <code>aria-controls</code>; the popup is
            a <code>dialog</code> labelled by <code>PopoverTitle</code>.
          </li>
          <li>Focus moves into the popover on open and returns to the trigger on close.</li>
          <li>Esc and a click outside close it.</li>
          <li>
            Non-modal by default. Pass <code>modal</code> to <code>Popover</code> to trap focus and
            lock scroll.
          </li>
          <li>Icon-only close buttons need an <code>aria-label</code>.</li>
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
            href="https://base-ui.com/react/components/popover"
            className="font-medium text-foreground underline underline-offset-4"
          >
            Base UI Popover docs
          </a>{" "}
          for all props, data attributes and CSS variables.
        </p>
      </DocsSection>

      <DocsSection section={SECTIONS.usage}>
        <CodeBlock
          code={`
import {
  Button,
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@/components";

<Popover>
  <PopoverTrigger render={<Button />}>Open</PopoverTrigger>
  <PopoverContent side="bottom" align="start">
    <PopoverTitle>Title</PopoverTitle>
    <PopoverDescription>Description</PopoverDescription>
  </PopoverContent>
</Popover>`}
        />
      </DocsSection>
    </DocsPage>
  );
}

/** Each exported part, the Base UI part it wraps, and the props we add. */
