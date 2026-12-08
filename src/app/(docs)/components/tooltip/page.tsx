import type { Metadata } from "next";

import {
  Button,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components";
import { CheckIcon, MinusIcon, PlusIcon } from "@/icons";

import { ApiTable } from "../../../_components/docs/api-table";
import { CodeBlock } from "../../../_components/docs/code-block";
import { ComponentShowcase } from "../../../_components/docs/component-showcase";
import { ComponentPreview } from "../../../_components/docs/component-preview";
import type { TocItem } from "../../../_components/docs/docs.types";
import { DocsPage } from "../../../_components/docs/docs-page";
import { DocsSection } from "../../../_components/docs/docs-section";

export const metadata: Metadata = {
  title: "Tooltip",
  description: "A short label on hover or focus.",
};

const SECTIONS = {
  anatomy: { id: "anatomy", title: "Anatomy" },
  placement: { id: "placement", title: "Placement" },
  delay: { id: "delay", title: "Delay" },
  accessibility: { id: "accessibility", title: "Accessibility" },
  api: { id: "api", title: "API" },
  usage: { id: "usage", title: "Usage" },
} as const satisfies Record<string, TocItem>;

const SIDES = ["top", "right", "bottom", "left"] as const;

const API = [
  { part: "TooltipProvider", wraps: "Tooltip.Provider", props: "—" },
  { part: "Tooltip", wraps: "Tooltip.Root", props: "—" },
  { part: "TooltipTrigger", wraps: "Tooltip.Trigger", props: "—" },
  {
    part: "TooltipContent",
    wraps: "Tooltip.Portal + Positioner + Popup",
    props: "side, align, sideOffset (4), alignOffset, anchor, collisionAvoidance, collisionPadding, sticky, positionMethod (to Positioner)",
  },
] as const;

export default function TooltipPage() {
  return (
    <DocsPage
      title="Tooltip"
      description="A short label on hover or focus. Built on Base UI Tooltip."
      toc={Object.values(SECTIONS)}
    >
      <p className="text-muted-foreground">Hover or focus a button. Within a TooltipProvider, moving to the next button opens its tooltip at once.</p>
      <ComponentShowcase
        slug="tooltip"
        code={`
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger render={<Button variant="outline" size="icon" />} aria-label="Add item">
              <PlusIcon className="size-4" />
            </TooltipTrigger>
            <TooltipContent>Add item</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger render={<Button variant="outline" size="icon" />} aria-label="Remove item">
              <MinusIcon className="size-4" />
            </TooltipTrigger>
            <TooltipContent>Remove item</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger render={<Button variant="outline" size="icon" />} aria-label="Mark as done">
              <CheckIcon className="size-4" />
            </TooltipTrigger>
            <TooltipContent>Mark as done</TooltipContent>
          </Tooltip>
        </TooltipProvider>`}
      >
                <ComponentPreview>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger render={<Button variant="outline" size="icon" />} aria-label="Add item">
                        <PlusIcon className="size-4" />
                      </TooltipTrigger>
                      <TooltipContent>Add item</TooltipContent>
                    </Tooltip>
                    <Tooltip>
                      <TooltipTrigger render={<Button variant="outline" size="icon" />} aria-label="Remove item">
                        <MinusIcon className="size-4" />
                      </TooltipTrigger>
                      <TooltipContent>Remove item</TooltipContent>
                    </Tooltip>
                    <Tooltip>
                      <TooltipTrigger render={<Button variant="outline" size="icon" />} aria-label="Mark as done">
                        <CheckIcon className="size-4" />
                      </TooltipTrigger>
                      <TooltipContent>Mark as done</TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </ComponentPreview>
      
      </ComponentShowcase>



      <DocsSection
        section={SECTIONS.anatomy}
        description="TooltipContent renders the portal and positioner for you. TooltipProvider is optional and groups nearby tooltips."
      >
        <CodeBlock
          code={`
<TooltipProvider>
  <Tooltip>
    <TooltipTrigger />
    <TooltipContent />
  </Tooltip>
</TooltipProvider>`}
        />
      </DocsSection>

      <DocsSection
        section={SECTIONS.placement}
        description="Tooltips open above the trigger by default. Set side and align on TooltipContent."
      >
        <ComponentPreview>
          <TooltipProvider>
            {SIDES.map((side) => (
              <Tooltip key={side}>
                <TooltipTrigger render={<Button variant="outline" />}>{side}</TooltipTrigger>
                <TooltipContent side={side}>Opens on the {side} side</TooltipContent>
              </Tooltip>
            ))}
          </TooltipProvider>
        </ComponentPreview>
        <CodeBlock
          code={`
const SIDES = ["top", "right", "bottom", "left"] as const;

<TooltipProvider>
  {SIDES.map((side) => (
    <Tooltip key={side}>
      <TooltipTrigger render={<Button variant="outline" />}>{side}</TooltipTrigger>
      <TooltipContent side={side}>Opens on the {side} side</TooltipContent>
    </Tooltip>
  ))}
</TooltipProvider>`}
        />
      </DocsSection>

      <DocsSection
        section={SECTIONS.delay}
        description="Set delay (default 600 ms) on a trigger, or on TooltipProvider for a whole group."
      >
        <ComponentPreview>
          <Tooltip>
            <TooltipTrigger render={<Button variant="outline" />} delay={0}>
              Instant
            </TooltipTrigger>
            <TooltipContent>Opens without delay</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger render={<Button variant="outline" />} delay={1200}>
              Slow
            </TooltipTrigger>
            <TooltipContent>Opens after 1.2 seconds</TooltipContent>
          </Tooltip>
        </ComponentPreview>
        <CodeBlock
          code={`
<Tooltip>
  <TooltipTrigger render={<Button variant="outline" />} delay={0}>
    Instant
  </TooltipTrigger>
  <TooltipContent>Opens without delay</TooltipContent>
</Tooltip>
<Tooltip>
  <TooltipTrigger render={<Button variant="outline" />} delay={1200}>
    Slow
  </TooltipTrigger>
  <TooltipContent>Opens after 1.2 seconds</TooltipContent>
</Tooltip>`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.accessibility}>
        <ul className="flex list-disc flex-col gap-2 pl-5 text-muted-foreground">
          <li>Opens on hover and keyboard focus; Esc closes it.</li>
          <li>
            Tooltips are visual only and don&apos;t open on touch. Never put essential information
            in one; use a Popover with <code>openOnHover</code> for info tips.
          </li>
          <li>
            Icon-only triggers still need their own <code>aria-label</code>; the tooltip does not
            name the button.
          </li>
          <li>Animations are disabled under reduced motion.</li>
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
            href="https://base-ui.com/react/components/tooltip"
            className="font-medium text-foreground underline underline-offset-4"
          >
            Base UI Tooltip docs
          </a>{" "}
          for all props, data attributes and CSS variables.
        </p>
      </DocsSection>

      <DocsSection section={SECTIONS.usage}>
        <CodeBlock
          code={`
import {
  Button,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components";

<TooltipProvider>
  <Tooltip>
    <TooltipTrigger render={<Button variant="ghost" size="icon" />} aria-label="Bold">
      <BoldIcon />
    </TooltipTrigger>
    <TooltipContent>Bold</TooltipContent>
  </Tooltip>
</TooltipProvider>`}
        />
      </DocsSection>
    </DocsPage>
  );
}

/** Each exported part, the Base UI part it wraps, and the props we add. */
