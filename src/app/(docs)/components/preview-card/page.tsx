import type { Metadata } from "next";
import Link from "next/link";

import { PreviewCard, PreviewCardContent, PreviewCardTrigger } from "@/components";

import { ApiTable } from "../../../_components/docs/api-table";
import { CodeBlock } from "../../../_components/docs/code-block";
import { ComponentShowcase } from "../../../_components/docs/component-showcase";
import { ComponentPreview } from "../../../_components/docs/component-preview";
import type { TocItem } from "../../../_components/docs/docs.types";
import { DocsPage } from "../../../_components/docs/docs-page";
import { DocsSection } from "../../../_components/docs/docs-section";

export const metadata: Metadata = {
  title: "Preview Card",
  description: "A link preview shown on hover.",
};

const SECTIONS = {
  anatomy: { id: "anatomy", title: "Anatomy" },
  placement: { id: "placement", title: "Placement" },
  delay: { id: "delay", title: "Delay" },
  accessibility: { id: "accessibility", title: "Accessibility" },
  api: { id: "api", title: "API" },
  usage: { id: "usage", title: "Usage" },
} as const satisfies Record<string, TocItem>;

const API = [
  { part: "PreviewCard", wraps: "PreviewCard.Root", props: "—" },
  { part: "PreviewCardTrigger", wraps: "PreviewCard.Trigger", props: "—" },
  {
    part: "PreviewCardContent",
    wraps: "PreviewCard.Portal + Positioner + Popup",
    props: "side, align, sideOffset (8), alignOffset, anchor, collisionAvoidance, collisionPadding, sticky, positionMethod (to Positioner)",
  },
] as const;

export default function PreviewCardPage() {
  return (
    <DocsPage
      title="Preview Card"
      description="A link preview shown on hover. Built on Base UI PreviewCard."
      toc={Object.values(SECTIONS)}
    >
      <p className="text-muted-foreground">Hover or focus the link. The trigger is a real link, so it still navigates when clicked.</p>
      <ComponentShowcase
        slug="preview-card"
        code={`
        <p className="text-sm">
          Floating panels share the{" "}
          <PreviewCard>
            <PreviewCardTrigger
              render={<Link href="/components/popover" />}
              className="font-medium text-primary underline underline-offset-4"
            >
              Popover
            </PreviewCardTrigger>
            <PreviewCardContent>
              <p className="text-sm font-semibold">Popover</p>
              <p className="text-sm text-muted-foreground">
                Rich content anchored to a trigger, with a title, description and close button.
              </p>
            </PreviewCardContent>
          </PreviewCard>{" "}
          surface and animation.
        </p>`}
      >
                <ComponentPreview>
                  <p className="text-sm">
                    Floating panels share the{" "}
                    <PreviewCard>
                      <PreviewCardTrigger
                        render={<Link href="/components/popover" />}
                        className="font-medium text-primary underline underline-offset-4"
                      >
                        Popover
                      </PreviewCardTrigger>
                      <PreviewCardContent>
                        <p className="text-sm font-semibold">Popover</p>
                        <p className="text-sm text-muted-foreground">
                          Rich content anchored to a trigger, with a title, description and close button.
                        </p>
                      </PreviewCardContent>
                    </PreviewCard>{" "}
                    surface and animation.
                  </p>
                </ComponentPreview>
      
      </ComponentShowcase>



      <DocsSection
        section={SECTIONS.anatomy}
        description="PreviewCardContent renders the portal and positioner for you. Compose the trigger with next/link via render, not with Button: it must stay a link."
      >
        <CodeBlock
          code={`
<PreviewCard>
  <PreviewCardTrigger />
  <PreviewCardContent />
</PreviewCard>`}
        />
      </DocsSection>

      <DocsSection
        section={SECTIONS.placement}
        description="The card opens below the link by default. Set side and align on PreviewCardContent."
      >
        <ComponentPreview>
          <PreviewCard>
            <PreviewCardTrigger
              render={<Link href="/components/tooltip" />}
              className="text-sm font-medium text-primary underline underline-offset-4"
            >
              Tooltip
            </PreviewCardTrigger>
            <PreviewCardContent side="top" align="start">
              <p className="text-sm text-muted-foreground">A short label on hover or focus.</p>
            </PreviewCardContent>
          </PreviewCard>
        </ComponentPreview>
        <CodeBlock
          code={`
<PreviewCard>
  <PreviewCardTrigger
    render={<Link href="/components/tooltip" />}
    className="text-sm font-medium text-primary underline underline-offset-4"
  >
    Tooltip
  </PreviewCardTrigger>
  <PreviewCardContent side="top" align="start">
    <p className="text-sm text-muted-foreground">A short label on hover or focus.</p>
  </PreviewCardContent>
</PreviewCard>`}
        />
      </DocsSection>

      <DocsSection
        section={SECTIONS.delay}
        description="Set delay (default 600 ms) and closeDelay (default 300 ms) on the trigger."
      >
        <ComponentPreview>
          <PreviewCard>
            <PreviewCardTrigger
              render={<Link href="/components/dialog" />}
              delay={100}
              closeDelay={100}
              className="text-sm font-medium text-primary underline underline-offset-4"
            >
              Dialog
            </PreviewCardTrigger>
            <PreviewCardContent>
              <p className="text-sm text-muted-foreground">A modal window over the page.</p>
            </PreviewCardContent>
          </PreviewCard>
        </ComponentPreview>
        <CodeBlock
          code={`
<PreviewCard>
  <PreviewCardTrigger
    render={<Link href="/components/dialog" />}
    delay={100}
    closeDelay={100}
    className="text-sm font-medium text-primary underline underline-offset-4"
  >
    Dialog
  </PreviewCardTrigger>
  <PreviewCardContent>
    <p className="text-sm text-muted-foreground">A modal window over the page.</p>
  </PreviewCardContent>
</PreviewCard>`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.accessibility}>
        <ul className="flex list-disc flex-col gap-2 pl-5 text-muted-foreground">
          <li>Opens on hover and keyboard focus of the link; Esc closes it.</li>
          <li>
            The card is a visual enhancement: screen readers and touch users get the link only, so
            the link text must make sense on its own and the destination must hold the content.
          </li>
          <li>Keep the trigger a link (compose with next/link), never a button.</li>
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
            href="https://base-ui.com/react/components/preview-card"
            className="font-medium text-foreground underline underline-offset-4"
          >
            Base UI Preview Card docs
          </a>{" "}
          for all props, data attributes and CSS variables.
        </p>
      </DocsSection>

      <DocsSection section={SECTIONS.usage}>
        <CodeBlock
          code={`
import Link from "next/link";

import { PreviewCard, PreviewCardContent, PreviewCardTrigger } from "@/components";

<PreviewCard>
  <PreviewCardTrigger render={<Link href="/docs" />}>Docs</PreviewCardTrigger>
  <PreviewCardContent>A short summary of the page.</PreviewCardContent>
</PreviewCard>`}
        />
      </DocsSection>
    </DocsPage>
  );
}

/** Each exported part, the Base UI part it wraps, and the props we add. */
