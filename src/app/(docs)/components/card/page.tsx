import type { Metadata } from "next";
import { Fragment } from "react";

import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Field,
  FieldLabel,
  OtpField,
  OtpFieldInput,
  OtpFieldSeparator,
} from "@/components";

import { ApiTable } from "../../../_components/docs/api-table";
import { CodeBlock } from "../../../_components/docs/code-block";
import { ComponentShowcase } from "../../../_components/docs/component-showcase";
import { ComponentPreview } from "../../../_components/docs/component-preview";
import type { TocItem } from "../../../_components/docs/docs.types";
import { DocsPage } from "../../../_components/docs/docs-page";
import { DocsSection } from "../../../_components/docs/docs-section";

export const metadata: Metadata = {
  title: "Card",
  description: "A lit surface that groups related content, with one padding rule.",
};

const SECTIONS = {
  anatomy: { id: "anatomy", title: "Anatomy" },
  variants: { id: "variants", title: "Variants" },
  sizes: { id: "sizes", title: "Sizes and padding" },
  verification: { id: "verification", title: "Example: verification" },
  accessibility: { id: "accessibility", title: "Accessibility" },
  api: { id: "api", title: "API" },
  usage: { id: "usage", title: "Usage" },
} as const satisfies Record<string, TocItem>;

/** Same stage as the other pages, but on the page colour so the card stands out. */
const STAGE = "bg-background";

function PlanCard({
  variant,
  size,
}: {
  variant?: "default" | "ink" | "outline";
  size?: "sm" | "md" | "lg";
}) {
  const ink = variant === "ink";
  return (
    <Card variant={variant} size={size} className="w-72">
      <CardHeader>
        <CardTitle>Team plan</CardTitle>
        <CardDescription>Up to 10 seats, billed monthly.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-3xl font-semibold tracking-tight">
          $24<span className="text-sm font-normal opacity-70"> / month</span>
        </p>
      </CardContent>
      <CardFooter>
        <Button variant={ink ? "secondary" : "primary"} size="sm">
          Upgrade
        </Button>
        <Button variant="ghost" size="sm" className={ink ? "text-ink-foreground hover:not-data-disabled:bg-white/10" : undefined}>
          Compare
        </Button>
      </CardFooter>
    </Card>
  );
}

export default function CardPage() {
  return (
    <DocsPage
      title="Card"
      description="A surface that groups related content. Built from the same lit construction as Button."
      toc={Object.values(SECTIONS)}
    >
      <ComponentShowcase
        slug="card"
        code={`
import {
  Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter, Button,
} from "@/components";

<Card>
  <CardHeader>
    <CardTitle>Team plan</CardTitle>
    <CardDescription>Up to 10 seats, billed monthly.</CardDescription>
  </CardHeader>
  <CardContent>…</CardContent>
  <CardFooter>
    <Button size="sm">Upgrade</Button>
  </CardFooter>
</Card>`}
      >
        <ComponentPreview className={STAGE}>
          <PlanCard />
        </ComponentPreview>
      
      </ComponentShowcase>



      <DocsSection
        section={SECTIONS.anatomy}
        description="Frame, face and content, the same three layers as the button. A card is plain markup, so it is a Server Component."
      >
        <CodeBlock
          code={`
<div data-slot="card">           {/* frame: edge borders, side rim */}
  <div data-slot="card-face">    {/* face: colour, light from above, padding */}
    <div data-slot="card-header">…</div>
    <div data-slot="card-content">…</div>
    <div data-slot="card-footer">…</div>
  </div>
</div>`}
        />
        <p className="text-sm text-muted-foreground">
          Light falls from the top: the face is brightest under the top edge and
          the left and right rims fade out toward the bottom. The glow has a
          fixed size, so a tall card is not washed out.
        </p>
      </DocsSection>

      <DocsSection
        section={SECTIONS.variants}
        description="Default for most content. Ink to draw the eye to one card per view. Outline when a surface would be too heavy."
      >
        <ComponentPreview className={STAGE}>
          <PlanCard />
          <PlanCard variant="ink" />
          <PlanCard variant="outline" />
        </ComponentPreview>
        <CodeBlock
          code={`
<Card variant="default">…</Card>
<Card variant="ink">…</Card>
<Card variant="outline">…</Card>`}
        />
      </DocsSection>

      <DocsSection
        section={SECTIONS.sizes}
        description="Size sets one variable, --card-padding. The face pads by it on all four sides and spaces its parts by it, so top, left, right, bottom and the gaps always match."
      >
        <ComponentPreview className={STAGE}>
          <PlanCard size="sm" />
          <PlanCard size="md" />
          <PlanCard size="lg" />
        </ComponentPreview>
        <CodeBlock
          code={`
<Card size="sm">…</Card>   {/* 16px */}
<Card size="md">…</Card>   {/* 20px, default */}
<Card size="lg">…</Card>   {/* 24px */}

{/* any value, still the same on every side */}
<Card className="[--card-padding:2rem]">…</Card>`}
        />
      </DocsSection>

      <DocsSection
        section={SECTIONS.verification}
        description="Card, Field, OtpField and Button together. The slots are wells pressed into the page; a filled slot comes forward."
      >
        <ComponentPreview className={STAGE}>
          <Card as="section" aria-labelledby="verify-title" className="w-full max-w-sm">
            <CardHeader>
              <CardTitle id="verify-title">Verify your phone</CardTitle>
              <CardDescription>
                We sent a 6-digit code to +1 •••• 0142.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Field name="code">
                <FieldLabel>Verification code</FieldLabel>
                <OtpField length={6} defaultValue="48">
                  {Array.from({ length: 6 }, (_, i) => (
                    <Fragment key={i}>
                      {i === 3 && <OtpFieldSeparator />}
                      <OtpFieldInput aria-label={i ? `Character ${i + 1} of 6` : undefined} />
                    </Fragment>
                  ))}
                </OtpField>
              </Field>
            </CardContent>
            <CardFooter className="justify-between">
              <Button variant="link" size="sm">
                Resend code
              </Button>
              <Button size="sm">Verify</Button>
            </CardFooter>
          </Card>
        </ComponentPreview>
        <CodeBlock
          code={`
<Card as="section" aria-labelledby="verify-title">
  <CardHeader>
    <CardTitle id="verify-title">Verify your phone</CardTitle>
    <CardDescription>We sent a 6-digit code to +1 •••• 0142.</CardDescription>
  </CardHeader>
  <CardContent>
    <Field name="code">
      <FieldLabel>Verification code</FieldLabel>
      <OtpField length={6}>…</OtpField>
    </Field>
  </CardContent>
  <CardFooter className="justify-between">
    <Button variant="link" size="sm">Resend code</Button>
    <Button size="sm">Verify</Button>
  </CardFooter>
</Card>`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.accessibility}>
        <ul className="flex list-disc flex-col gap-2 pl-5 text-muted-foreground">
          <li>
            A card has no role of its own. Use <code>as=&quot;section&quot;</code> with{" "}
            <code>aria-labelledby</code> pointing at the title when it should be a landmark,
            or <code>as=&quot;li&quot;</code> inside a list of cards.
          </li>
          <li>
            Pick the title level with <code>as</code> on <code>CardTitle</code> so the heading
            outline stays correct.
          </li>
          <li>
            Description text on the ink variant is 70% white on black, above 4.5:1.
          </li>
          <li>
            In forced-colors mode the gradients are dropped and the card keeps a full border.
          </li>
          <li>
            Cards are not interactive. For a clickable card, make the title a link and
            stretch it over the card, so there is one tab stop and one focus ring.
          </li>
        </ul>
      </DocsSection>

      <DocsSection section={SECTIONS.api}>
        <ApiTable
          rows={[
            {
              part: "Card",
              wraps: "<div>",
              props:
                'variant: "default" | "ink" | "outline"; size: "sm" | "md" | "lg"; as: "div" | "section" | "article" | "aside" | "li"',
            },
            { part: "CardHeader", wraps: "<div>", props: "Title and description, stacked" },
            { part: "CardTitle", wraps: "<h3>", props: 'as: "h1"…"h6" | "div"' },
            { part: "CardDescription", wraps: "<p>", props: "None" },
            { part: "CardContent", wraps: "<div>", props: "None" },
            { part: "CardFooter", wraps: "<div>", props: "None; add justify-end or justify-between via className" },
          ]}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.usage}>
        <CodeBlock
          code={`
import {
  Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter, Button,
} from "@/components";

<Card>
  <CardHeader>
    <CardTitle>Team plan</CardTitle>
    <CardDescription>Up to 10 seats, billed monthly.</CardDescription>
  </CardHeader>
  <CardContent>…</CardContent>
  <CardFooter>
    <Button size="sm">Upgrade</Button>
  </CardFooter>
</Card>`}
        />
      </DocsSection>
    </DocsPage>
  );
}
