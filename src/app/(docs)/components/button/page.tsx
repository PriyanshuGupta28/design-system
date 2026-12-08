import type { Metadata } from "next";
import Link from "next/link";

import { Button, ButtonLink } from "@/components";

import { ApiTable } from "../../../_components/docs/api-table";
import { CodeBlock } from "../../../_components/docs/code-block";
import { ComponentShowcase } from "../../../_components/docs/component-showcase";
import { ComponentPreview } from "../../../_components/docs/component-preview";
import type { TocItem } from "../../../_components/docs/docs.types";
import { DocsPage } from "../../../_components/docs/docs-page";
import { DocsSection } from "../../../_components/docs/docs-section";

export const metadata: Metadata = {
  title: "Button",
  description:
    "Triggers an action. Six variants, four sizes, loading state.",
};

/** One object drives both the headings and the table of contents. */
const SECTIONS = {
  anatomy: { id: "anatomy", title: "Anatomy" },
  variants: { id: "variants", title: "Variants" },
  sizes: { id: "sizes", title: "Sizes" },
  states: { id: "states", title: "States" },
  links: { id: "links", title: "Links" },
  accessibility: { id: "accessibility", title: "Accessibility" },
  api: { id: "api", title: "API" },
  usage: { id: "usage", title: "Usage" },
} as const satisfies Record<string, TocItem>;

export default function ButtonPage() {
  return (
    <DocsPage
      title="Button"
      description="Triggers an action. Built on Base UI Button."
      toc={Object.values(SECTIONS)}
    >
      <ComponentShowcase
        slug="button"
        code={`
import { Button } from "@/components";

<Button variant="primary" size="md" onClick={save}>
  Save
</Button>`}
      >
        <ComponentPreview>
          <Button>Button</Button>
        </ComponentPreview>
      
      </ComponentShowcase>



      <DocsSection
        section={SECTIONS.anatomy}
        description="Primary, secondary and danger share one construction: a surface lit from above, built from three layers inside one native button. Only the outer element is interactive; the inner two are decoration."
      >
        <ol className="flex list-decimal flex-col gap-2 pl-5 text-muted-foreground">
          <li>
            <strong className="font-medium text-foreground">Frame</strong>: the{" "}
            <code>&lt;button&gt;</code> itself. Its top and bottom borders are
            real borders in the variant&apos;s edge colour (black, deep red or
            grey), and its 1px left and right gutters show a white rim that
            fades out toward the bottom.
          </li>
          <li>
            <strong className="font-medium text-foreground">Face</strong>: the
            coloured surface with light falling from the top. Hovering fades a
            second layer of light in (opacity only).
          </li>
          <li>
            <strong className="font-medium text-foreground">Label span</strong>:
            the text and icons, lifted above the light.
          </li>
        </ol>
        <CodeBlock
          code={`
<button data-slot="button">              {/* frame: edge borders, side rim */}
  <span data-slot="button-face">         {/* face: colour + light from the top */}
    <span data-slot="button-content">    {/* label and icons */}
      Save
    </span>
  </span>
</button>`}
        />
        <p className="text-sm text-muted-foreground">
          Each material has tokens for its colour, edge, light and rim (for
          example <code>bg-ink</code>, <code>bg-ink-sheen</code> and{" "}
          <code>bg-ink-rim</code>; likewise <code>danger</code> and{" "}
          <code>secondary</code>). The look can be tuned in{" "}
          <code>styles/tokens/effects.css</code> without touching the
          component. <code>outline</code>, <code>ghost</code> and{" "}
          <code>link</code> are deliberately quiet and have no surface.
        </p>
      </DocsSection>

      <DocsSection
        section={SECTIONS.variants}
        description="Use one primary action per view. Danger is for destructive actions only. Link is for low-emphasis actions inside text: it underlines on hover and keyboard focus."
      >
        <ComponentPreview>
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="danger">Danger</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="link">Link</Button>
        </ComponentPreview>
        <CodeBlock
          code={`
<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="danger">Danger</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="link">Link</Button>`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.sizes}>
        <ComponentPreview>
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </ComponentPreview>
        <ComponentPreview>
          <Button variant="secondary" size="sm">Small</Button>
          <Button variant="secondary" size="md">Medium</Button>
          <Button variant="secondary" size="lg">Large</Button>
        </ComponentPreview>
        <ComponentPreview>
          <Button variant="danger" size="sm">Small</Button>
          <Button variant="danger" size="md">Medium</Button>
          <Button variant="danger" size="lg">Large</Button>
        </ComponentPreview>
        <CodeBlock
          code={`
<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>
{/* the same sizes apply to every variant */}`}
        />
      </DocsSection>

      <DocsSection
        section={SECTIONS.states}
        description="Loading keeps the button focusable so keyboard users don't lose their place. Pressing scales it to 96% (not while disabled, and not with reduced motion)."
      >
        <ComponentPreview>
          <Button loading>Saving</Button>
          <Button variant="secondary" loading>Saving</Button>
          <Button variant="danger" loading>Deleting</Button>
          <Button disabled>Disabled</Button>
          <Button variant="secondary" disabled>Disabled</Button>
          <Button variant="danger" disabled>Disabled</Button>
        </ComponentPreview>
        <CodeBlock
          code={`
<Button loading>Saving</Button>
<Button variant="danger" loading>Deleting</Button>
<Button disabled>Disabled</Button>`}
        />
      </DocsSection>

      <DocsSection
        section={SECTIONS.links}
        description="Navigation must stay a real link. ButtonLink renders an <a> with the same look, so Cmd-click and “open in new tab” keep working."
      >
        <ComponentPreview>
          <ButtonLink href="#preview">Plain link</ButtonLink>
          <ButtonLink render={<Link href="/components" />} variant="outline">
            With next/link
          </ButtonLink>
        </ComponentPreview>
        <CodeBlock
          code={`
import Link from "next/link";

<ButtonLink href="#preview">Plain link</ButtonLink>
<ButtonLink render={<Link href="/components" />} variant="outline">
  With next/link
</ButtonLink>`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.accessibility}>
        <ul className="flex list-disc flex-col gap-2 pl-5 text-muted-foreground">
          <li>
            One native <code>&lt;button&gt;</code>; Enter and Space activate it.
            The layers inside are plain spans, so there is no nested interactive
            element and no extra tab stop.
          </li>
          <li>
            Label contrast is at least 4.5:1 on every lit variant, at every size
            and on hover, calculated with the light at its brightest under the
            text. Danger uses a deep red so white text still passes.
          </li>
          <li>
            Visible focus ring from the <code>ring</code> token, offset from the
            frame so it stays visible on the black surface.
          </li>
          <li>
            <code>loading</code> sets <code>aria-busy</code> and stays focusable.
          </li>
          <li>
            Hover effects only apply on devices that can hover. Press and hover
            motion is disabled for <code>prefers-reduced-motion</code>.
          </li>
          <li>
            In forced-colors (high contrast) mode the gradients are dropped and
            the system button colours and a border are used. The link variant
            keeps its text and shows the underline on hover and focus.
          </li>
          <li>Icon-only buttons need an <code>aria-label</code>.</li>
        </ul>
      </DocsSection>

      <DocsSection
        section={SECTIONS.api}
        description="All Base UI Button props pass through (e.g. render, nativeButton, focusableWhenDisabled)."
      >
        <ApiTable
          rows={[
            {
              part: "Button",
              wraps: "Button",
              props:
                'variant: "primary" | "secondary" | "danger" | "outline" | "ghost" | "link"; size: "sm" | "md" | "lg" | "icon"; loading; leadingIcon; trailingIcon',
            },
            {
              part: "ButtonLink",
              wraps: "<a> (not a Base UI part)",
              props:
                "Same variant, size, leadingIcon and trailingIcon; render to swap the <a> for next/link",
            },
          ]}
        />
        <a
          href="https://base-ui.com/react/components/button"
          className="text-sm text-primary underline underline-offset-4"
        >
          Base UI Button documentation
        </a>
      </DocsSection>

      <DocsSection section={SECTIONS.usage}>
        <CodeBlock
          code={`
import { Button } from "@/components";

<Button variant="primary" size="md" onClick={save}>
  Save
</Button>`}
        />
      </DocsSection>
    </DocsPage>
  );
}
