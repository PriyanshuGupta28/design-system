import type { Metadata } from "next";

import {
  Field,
  FieldDescription,
  FieldError,
  FieldItem,
  FieldLabel,
  Fieldset,
  FieldsetLegend,
  Input,
  RadioGroup,
  RadioGroupItem,
} from "@/components";

import { ApiTable } from "../../../_components/docs/api-table";
import { CodeBlock } from "../../../_components/docs/code-block";
import type { TocItem } from "../../../_components/docs/docs.types";
import { ComponentShowcase } from "../../../_components/docs/component-showcase";
import { DocsPage } from "../../../_components/docs/docs-page";
import { DocsSection } from "../../../_components/docs/docs-section";
import { FormPreview } from "../../../_components/docs/form-preview";

export const metadata: Metadata = {
  title: "Fieldset",
  description: "Groups related fields under a shared legend.",
};

/** One object drives both the headings and the table of contents. */
const SECTIONS = {
  anatomy: { id: "anatomy", title: "Anatomy" },
  controlGroups: { id: "control-groups", title: "Control groups" },
  disabled: { id: "disabled", title: "Disabled" },
  accessibility: { id: "accessibility", title: "Accessibility" },
  api: { id: "api", title: "API" },
  usage: { id: "usage", title: "Usage" },
} as const satisfies Record<string, TocItem>;

const API = [
  { part: "Fieldset", wraps: "Fieldset.Root", props: "None" },
  { part: "FieldsetLegend", wraps: "Fieldset.Legend", props: "None" },
];

export default function FieldsetPage() {
  return (
    <DocsPage
      title="Fieldset"
      description="Groups related fields under a shared legend. Built on Base UI Fieldset."
      toc={Object.values(SECTIONS)}
    >
      <ComponentShowcase
        slug="fieldset"
        code={`
        <Fieldset>
          <FieldsetLegend>Shipping address</FieldsetLegend>
          <Field name="street" validationMode="onBlur">
            <FieldLabel>Street</FieldLabel>
            <Input required autoComplete="street-address" />
            <FieldError />
          </Field>
          <Field name="city" validationMode="onBlur">
            <FieldLabel>City</FieldLabel>
            <Input required autoComplete="address-level2" />
            <FieldDescription>Used to estimate delivery time.</FieldDescription>
            <FieldError />
          </Field>
        </Fieldset>`}
      >
        <FormPreview>
          <Fieldset>
            <FieldsetLegend>Shipping address</FieldsetLegend>
            <Field name="street" validationMode="onBlur">
              <FieldLabel>Street</FieldLabel>
              <Input required autoComplete="street-address" />
              <FieldError />
            </Field>
            <Field name="city" validationMode="onBlur">
              <FieldLabel>City</FieldLabel>
              <Input required autoComplete="address-level2" />
              <FieldDescription>Used to estimate delivery time.</FieldDescription>
              <FieldError />
            </Field>
          </Fieldset>
        </FormPreview>
      
      </ComponentShowcase>



      <DocsSection section={SECTIONS.anatomy}>
        <CodeBlock
          code={`
        <Fieldset>
          <FieldsetLegend />
          {/* Fields */}
        </Fieldset>`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.controlGroups}
        description="For checkbox and radio groups, render the group through Fieldset inside a Field so the legend names the group."
      >
        <FormPreview>
          <Field name="plan">
            <Fieldset render={<RadioGroup defaultValue="monthly" />}>
              <FieldsetLegend>Billing period</FieldsetLegend>
              <FieldItem>
                <FieldLabel>
                  <RadioGroupItem value="monthly" />
                  Monthly
                </FieldLabel>
              </FieldItem>
              <FieldItem>
                <FieldLabel>
                  <RadioGroupItem value="yearly" />
                  Yearly
                </FieldLabel>
                <FieldDescription>Two months free.</FieldDescription>
              </FieldItem>
            </Fieldset>
            <FieldError />
          </Field>
        </FormPreview>
        <CodeBlock
          code={`
        <Field name="plan">
          <Fieldset render={<RadioGroup defaultValue="monthly" />}>
            <FieldsetLegend>Billing period</FieldsetLegend>
            <FieldItem>
              <FieldLabel>
                <RadioGroupItem value="monthly" />
                Monthly
              </FieldLabel>
            </FieldItem>
            <FieldItem>
              <FieldLabel>
                <RadioGroupItem value="yearly" />
                Yearly
              </FieldLabel>
              <FieldDescription>Two months free.</FieldDescription>
            </FieldItem>
          </Fieldset>
          <FieldError />
        </Field>`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.disabled}
        description="A disabled fieldset disables every field inside it."
      >
        <FormPreview>
          <Fieldset disabled>
            <FieldsetLegend>Billing address</FieldsetLegend>
            <Field name="billing-street">
              <FieldLabel>Street</FieldLabel>
              <Input placeholder="Same as shipping" />
              <FieldDescription>Disabled while “same as shipping” is on.</FieldDescription>
            </Field>
          </Fieldset>
        </FormPreview>
        <CodeBlock
          code={`
        <Fieldset disabled>
          <FieldsetLegend>Billing address</FieldsetLegend>
          <Field name="billing-street">
            <FieldLabel>Street</FieldLabel>
            <Input placeholder="Same as shipping" />
            <FieldDescription>Disabled while “same as shipping” is on.</FieldDescription>
          </Field>
        </Fieldset>`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.accessibility}>
        <ul className="flex list-disc flex-col gap-2 pl-5 text-muted-foreground">
          <li>Renders a native <code>&lt;fieldset&gt;</code>; FieldsetLegend gives the group its accessible name.</li>
          <li><code>disabled</code> reaches every Field and control inside.</li>
          <li>Use one for any group of controls that share a label, such as a checkbox or radio group.</li>
        </ul>
      </DocsSection>

      <DocsSection section={SECTIONS.api}
        description="Every Base UI prop passes through. The parts below add none of their own."
      >
        <ApiTable rows={API} />
        <p className="text-sm text-muted-foreground">
          Full prop list:{" "}
          <a
            href="https://base-ui.com/react/components/fieldset"
            className="underline underline-offset-4 hover:text-foreground"
          >
            Base UI Fieldset
          </a>
          .
        </p>
      </DocsSection>

      <DocsSection section={SECTIONS.usage}>
        <CodeBlock
          code={`
        import { Field, FieldLabel, Fieldset, FieldsetLegend, Input } from "@/components";

        <Fieldset>
          <FieldsetLegend>Shipping address</FieldsetLegend>
          <Field name="street">
            <FieldLabel>Street</FieldLabel>
            <Input />
          </Field>
        </Fieldset>`}
        />
      </DocsSection>
    </DocsPage>
  );
}

