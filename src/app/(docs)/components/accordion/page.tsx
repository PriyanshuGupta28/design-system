import type { Metadata } from "next";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components";

import { ApiTable, type ApiRow } from "../../../_components/docs/api-table";
import { CodeBlock } from "../../../_components/docs/code-block";
import { ComponentShowcase } from "../../../_components/docs/component-showcase";
import { ComponentPreview } from "../../../_components/docs/component-preview";
import type { TocItem } from "../../../_components/docs/docs.types";
import { DocsPage } from "../../../_components/docs/docs-page";
import { DocsSection } from "../../../_components/docs/docs-section";

export const metadata: Metadata = {
  title: "Accordion",
  description: "Stacked headings that expand their panels.",
};

const SECTIONS = {
  anatomy: { id: "anatomy", title: "Anatomy" },
  multiple: { id: "multiple", title: "Multiple open" },
  disabled: { id: "disabled", title: "Disabled item" },
  accessibility: { id: "accessibility", title: "Accessibility" },
  api: { id: "api", title: "API" },
  usage: { id: "usage", title: "Usage" },
} as const satisfies Record<string, TocItem>;

const API: readonly ApiRow[] = [
  { part: "Accordion", wraps: "Accordion.Root", props: "None" },
  { part: "AccordionItem", wraps: "Accordion.Item", props: "None" },
  {
    part: "AccordionTrigger",
    wraps: "Accordion.Header + Accordion.Trigger",
    props: "None; renders a rotating chevron after its children",
  },
  { part: "AccordionContent", wraps: "Accordion.Panel", props: "None" },
];

export default function AccordionPage() {
  return (
    <DocsPage
      title="Accordion"
      description="Stacked headings that expand their panels. Built on Base UI Accordion."
      toc={Object.values(SECTIONS)}
    >
      <ComponentShowcase
        slug="accordion"
        code={`
        <Accordion defaultValue={["what"]} className="mx-auto max-w-md">
          <AccordionItem value="what">
            <AccordionTrigger>What is this library?</AccordionTrigger>
            <AccordionContent>
              A token-driven React component library built on Base UI.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="theme">
            <AccordionTrigger>Does it support dark mode?</AccordionTrigger>
            <AccordionContent>
              Yes. Every colour token has a light and a dark value.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="style">
            <AccordionTrigger>How is it styled?</AccordionTrigger>
            <AccordionContent>
              With Tailwind utilities that map to design tokens.
            </AccordionContent>
          </AccordionItem>
        </Accordion>`}
      >
                <ComponentPreview className="block">
                  <Accordion defaultValue={["what"]} className="mx-auto max-w-md">
                    <AccordionItem value="what">
                      <AccordionTrigger>What is this library?</AccordionTrigger>
                      <AccordionContent>
                        A token-driven React component library built on Base UI.
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="theme">
                      <AccordionTrigger>Does it support dark mode?</AccordionTrigger>
                      <AccordionContent>
                        Yes. Every colour token has a light and a dark value.
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="style">
                      <AccordionTrigger>How is it styled?</AccordionTrigger>
                      <AccordionContent>
                        With Tailwind utilities that map to design tokens.
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </ComponentPreview>
      
      </ComponentShowcase>



      <DocsSection section={SECTIONS.anatomy}>
        <CodeBlock
          code={`
<Accordion>
  <AccordionItem>
    <AccordionTrigger />
    <AccordionContent />
  </AccordionItem>
</Accordion>`}
        />
      </DocsSection>

      <DocsSection
        section={SECTIONS.multiple}
        description="By default opening one item closes the others. Pass multiple to keep several open."
      >
        <ComponentPreview className="block">
          <Accordion multiple className="mx-auto max-w-md">
            <AccordionItem value="shipping">
              <AccordionTrigger>Shipping</AccordionTrigger>
              <AccordionContent>Orders ship within two working days.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="returns">
              <AccordionTrigger>Returns</AccordionTrigger>
              <AccordionContent>Return any item within 30 days.</AccordionContent>
            </AccordionItem>
          </Accordion>
        </ComponentPreview>
        <CodeBlock
          code={`
<Accordion multiple className="mx-auto max-w-md">
  <AccordionItem value="shipping">
    <AccordionTrigger>Shipping</AccordionTrigger>
    <AccordionContent>Orders ship within two working days.</AccordionContent>
  </AccordionItem>
  <AccordionItem value="returns">
    <AccordionTrigger>Returns</AccordionTrigger>
    <AccordionContent>Return any item within 30 days.</AccordionContent>
  </AccordionItem>
</Accordion>`}
        />
      </DocsSection>

      <DocsSection
        section={SECTIONS.disabled}
        description="A disabled item can't be toggled and is skipped by arrow-key navigation."
      >
        <ComponentPreview className="block">
          <Accordion className="mx-auto max-w-md">
            <AccordionItem value="account">
              <AccordionTrigger>Account</AccordionTrigger>
              <AccordionContent>Manage your profile and email.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="billing" disabled>
              <AccordionTrigger>Billing (admins only)</AccordionTrigger>
              <AccordionContent>Invoices and payment methods.</AccordionContent>
            </AccordionItem>
          </Accordion>
        </ComponentPreview>
        <CodeBlock
          code={`
<Accordion className="mx-auto max-w-md">
  <AccordionItem value="account">
    <AccordionTrigger>Account</AccordionTrigger>
    <AccordionContent>Manage your profile and email.</AccordionContent>
  </AccordionItem>
  <AccordionItem value="billing" disabled>
    <AccordionTrigger>Billing (admins only)</AccordionTrigger>
    <AccordionContent>Invoices and payment methods.</AccordionContent>
  </AccordionItem>
</Accordion>`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.accessibility}>
        <ul className="flex list-disc flex-col gap-2 pl-5 text-muted-foreground">
          <li>
            Each trigger is a <code>&lt;button&gt;</code> inside an <code>&lt;h3&gt;</code>, with{" "}
            <code>aria-expanded</code> and <code>aria-controls</code> set by Base UI.
          </li>
          <li>Enter and Space toggle an item; Arrow keys, Home and End move between triggers.</li>
          <li>
            If the default <code>&lt;h3&gt;</code> breaks your heading order, wrap the accordion in a
            section with the right level of heading above it.
          </li>
          <li>The height animation is disabled when the user prefers reduced motion.</li>
        </ul>
      </DocsSection>

      <DocsSection
        section={SECTIONS.api}
        description="Every Base UI prop passes through. The parts below add none of their own."
      >
        <ApiTable rows={API} />
        <p className="text-sm text-muted-foreground">
          Full prop list:{" "}
          <a
            href="https://base-ui.com/react/components/accordion"
            className="underline underline-offset-4 hover:text-foreground"
          >
            Base UI Accordion
          </a>
          .
        </p>
      </DocsSection>

      <DocsSection section={SECTIONS.usage}>
        <CodeBlock
          code={`
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components";

<Accordion>
  <AccordionItem value="faq">
    <AccordionTrigger>Question</AccordionTrigger>
    <AccordionContent>Answer</AccordionContent>
  </AccordionItem>
</Accordion>`}
        />
      </DocsSection>
    </DocsPage>
  );
}

/** Our parts, the Base UI part each wraps, and the props we add on top. */
