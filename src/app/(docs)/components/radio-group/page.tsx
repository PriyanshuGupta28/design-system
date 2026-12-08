import type { Metadata } from "next";

import {
  Field,
  FieldDescription,
  FieldError,
  FieldItem,
  FieldLabel,
  Fieldset,
  FieldsetLegend,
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

import { RadioGroupControlledExample } from "./_examples/radio-group-controlled";

export const metadata: Metadata = {
  title: "Radio Group",
  description: "Exactly one choice from a short list.",
};

/** One object drives both the headings and the table of contents. */
const SECTIONS = {
  anatomy: { id: "anatomy", title: "Anatomy" },
  states: { id: "states", title: "States" },
  controlled: { id: "controlled", title: "Controlled" },
  accessibility: { id: "accessibility", title: "Accessibility" },
  api: { id: "api", title: "API" },
  usage: { id: "usage", title: "Usage" },
} as const satisfies Record<string, TocItem>;

const API = [
  { part: "RadioGroup", wraps: "RadioGroup", props: "None; generic over the value type" },
  { part: "RadioGroupItem", wraps: "Radio.Root + Radio.Indicator", props: "indicatorClassName; takes no children (renders the dot)" },
];

export default function RadioGroupPage() {
  return (
    <DocsPage
      title="Radio Group"
      description="Exactly one choice from a short list. Built on Base UI RadioGroup and Radio."
      toc={Object.values(SECTIONS)}
    >
      <ComponentShowcase
        slug="radio-group"
        code={`
        <Field name="storage">
          <Fieldset render={<RadioGroup defaultValue="ssd" />}>
            <FieldsetLegend>Storage type</FieldsetLegend>
            <FieldItem>
              <FieldLabel>
                <RadioGroupItem value="ssd" />
                SSD
              </FieldLabel>
              <FieldDescription>Fast, for databases.</FieldDescription>
            </FieldItem>
            <FieldItem>
              <FieldLabel>
                <RadioGroupItem value="hdd" />
                HDD
              </FieldLabel>
              <FieldDescription>Cheap, for backups.</FieldDescription>
            </FieldItem>
          </Fieldset>
          <FieldError />
        </Field>`}
      >
        <FormPreview>
          <Field name="storage">
            <Fieldset render={<RadioGroup defaultValue="ssd" />}>
              <FieldsetLegend>Storage type</FieldsetLegend>
              <FieldItem>
                <FieldLabel>
                  <RadioGroupItem value="ssd" />
                  SSD
                </FieldLabel>
                <FieldDescription>Fast, for databases.</FieldDescription>
              </FieldItem>
              <FieldItem>
                <FieldLabel>
                  <RadioGroupItem value="hdd" />
                  HDD
                </FieldLabel>
                <FieldDescription>Cheap, for backups.</FieldDescription>
              </FieldItem>
            </Fieldset>
            <FieldError />
          </Field>
        </FormPreview>
      
      </ComponentShowcase>



      <DocsSection section={SECTIONS.anatomy}>
        <CodeBlock
          code={`
        <Field>
          <Fieldset render={<RadioGroup />}>
            <FieldsetLegend />
            <FieldItem>
              <FieldLabel>
                <RadioGroupItem value="…" />
              </FieldLabel>
              <FieldDescription />
            </FieldItem>
          </Fieldset>
          <FieldError />
        </Field>`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.states}
        description="Disable one item or the whole group; invalid on the Field marks every item."
      >
        <FormPreview>
          <Field name="region">
            <Fieldset render={<RadioGroup defaultValue="eu" />}>
              <FieldsetLegend>Region</FieldsetLegend>
              <FieldItem>
                <FieldLabel>
                  <RadioGroupItem value="eu" />
                  Europe
                </FieldLabel>
              </FieldItem>
              <FieldItem>
                <FieldLabel>
                  <RadioGroupItem value="ap" disabled />
                  Asia Pacific
                </FieldLabel>
                <FieldDescription>Disabled: coming soon.</FieldDescription>
              </FieldItem>
            </Fieldset>
          </Field>
          <Field name="size" invalid>
            <Fieldset render={<RadioGroup />}>
              <FieldsetLegend>Size</FieldsetLegend>
              <FieldItem>
                <FieldLabel>
                  <RadioGroupItem value="s" />
                  Small
                </FieldLabel>
              </FieldItem>
              <FieldItem>
                <FieldLabel>
                  <RadioGroupItem value="l" />
                  Large
                </FieldLabel>
              </FieldItem>
            </Fieldset>
            <FieldError match>Choose a size.</FieldError>
          </Field>
        </FormPreview>
        <CodeBlock
          code={`
        <Field name="region">
          <Fieldset render={<RadioGroup defaultValue="eu" />}>
            <FieldsetLegend>Region</FieldsetLegend>
            <FieldItem>
              <FieldLabel>
                <RadioGroupItem value="eu" />
                Europe
              </FieldLabel>
            </FieldItem>
            <FieldItem>
              <FieldLabel>
                <RadioGroupItem value="ap" disabled />
                Asia Pacific
              </FieldLabel>
              <FieldDescription>Disabled: coming soon.</FieldDescription>
            </FieldItem>
          </Fieldset>
        </Field>
        <Field name="size" invalid>
          <Fieldset render={<RadioGroup />}>
            <FieldsetLegend>Size</FieldsetLegend>
            <FieldItem>
              <FieldLabel>
                <RadioGroupItem value="s" />
                Small
              </FieldLabel>
            </FieldItem>
            <FieldItem>
              <FieldLabel>
                <RadioGroupItem value="l" />
                Large
              </FieldLabel>
            </FieldItem>
          </Fieldset>
          <FieldError match>Choose a size.</FieldError>
        </Field>`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.controlled}
        description="value and onValueChange. RadioGroup is generic over the value type."
      >
        <FormPreview>
          <RadioGroupControlledExample />
        </FormPreview>
        <CodeBlock
          code={`
        import { useState } from "react";

        import {
          Field,
          FieldDescription,
          FieldItem,
          FieldLabel,
          Fieldset,
          FieldsetLegend,
          RadioGroup,
          RadioGroupItem,
        } from "@/components";

        type Density = "compact" | "comfortable";

        export function RadioGroupControlledExample() {
          const [density, setDensity] = useState<Density>("comfortable");

          return (
            <Field name="density">
              <Fieldset
                render={<RadioGroup<Density> value={density} onValueChange={setDensity} />}
              >
                <FieldsetLegend>Density</FieldsetLegend>
                <FieldItem>
                  <FieldLabel>
                    <RadioGroupItem<Density> value="compact" />
                    Compact
                  </FieldLabel>
                </FieldItem>
                <FieldItem>
                  <FieldLabel>
                    <RadioGroupItem<Density> value="comfortable" />
                    Comfortable
                  </FieldLabel>
                </FieldItem>
              </Fieldset>
              <FieldDescription>Selected: {density}</FieldDescription>
            </Field>
          );
        }`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.accessibility}>
        <ul className="flex list-disc flex-col gap-2 pl-5 text-muted-foreground">
          <li>Renders <code>role=&quot;radiogroup&quot;</code> with <code>role=&quot;radio&quot;</code> items; arrow keys move and select, Tab leaves the group.</li>
          <li>Render the group through a Fieldset so FieldsetLegend names it; without one, use <code>aria-labelledby</code>.</li>
          <li>Each RadioGroupItem needs its own label: wrap it in FieldLabel inside a FieldItem.</li>
        </ul>
      </DocsSection>

      <DocsSection section={SECTIONS.api}
        description="Every Base UI prop passes through."
      >
        <ApiTable rows={API} />
        <p className="text-sm text-muted-foreground">
          Full prop list:{" "}
          <a
            href="https://base-ui.com/react/components/radio-group"
            className="underline underline-offset-4 hover:text-foreground"
          >
            Base UI Radio Group
          </a>
          .
        </p>
      </DocsSection>

      <DocsSection section={SECTIONS.usage}>
        <CodeBlock
          code={`
        import {
          Field,
          FieldItem,
          FieldLabel,
          Fieldset,
          FieldsetLegend,
          RadioGroup,
          RadioGroupItem,
        } from "@/components";

        <Field name="storage">
          <Fieldset render={<RadioGroup defaultValue="ssd" />}>
            <FieldsetLegend>Storage type</FieldsetLegend>
            <FieldItem>
              <FieldLabel>
                <RadioGroupItem value="ssd" />
                SSD
              </FieldLabel>
            </FieldItem>
          </Fieldset>
        </Field>`}
        />
      </DocsSection>
    </DocsPage>
  );
}

