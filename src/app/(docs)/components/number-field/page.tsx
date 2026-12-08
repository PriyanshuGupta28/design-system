import type { Metadata } from "next";

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
  NumberFieldScrubArea,
  NumberFieldScrubAreaCursor,
} from "@/components";

import { ApiTable } from "../../../_components/docs/api-table";
import { CodeBlock } from "../../../_components/docs/code-block";
import type { TocItem } from "../../../_components/docs/docs.types";
import { ComponentShowcase } from "../../../_components/docs/component-showcase";
import { DocsPage } from "../../../_components/docs/docs-page";
import { DocsSection } from "../../../_components/docs/docs-section";
import { FormPreview } from "../../../_components/docs/form-preview";

import { NumberFieldControlledExample } from "./_examples/number-field-controlled";

export const metadata: Metadata = {
  title: "Number Field",
  description: "Numeric input with steppers and scrubbing.",
};

/** One object drives both the headings and the table of contents. */
const SECTIONS = {
  anatomy: { id: "anatomy", title: "Anatomy" },
  sizes: { id: "sizes", title: "Sizes" },
  scrubbing: { id: "scrubbing", title: "Scrubbing and formatting" },
  states: { id: "states", title: "States" },
  controlled: { id: "controlled", title: "Controlled" },
  accessibility: { id: "accessibility", title: "Accessibility" },
  api: { id: "api", title: "API" },
  usage: { id: "usage", title: "Usage" },
} as const satisfies Record<string, TocItem>;

const API = [
  { part: "NumberField", wraps: "NumberField.Root", props: "size: \"sm\" | \"md\" | \"lg\" (default \"md\"), applied to the group and input" },
  { part: "NumberFieldGroup", wraps: "NumberField.Group", props: "None" },
  { part: "NumberFieldInput", wraps: "NumberField.Input", props: "None" },
  { part: "NumberFieldDecrement", wraps: "NumberField.Decrement", props: "None; renders a minus icon unless given children" },
  { part: "NumberFieldIncrement", wraps: "NumberField.Increment", props: "None; renders a plus icon unless given children" },
  { part: "NumberFieldScrubArea", wraps: "NumberField.ScrubArea", props: "None" },
  { part: "NumberFieldScrubAreaCursor", wraps: "NumberField.ScrubAreaCursor", props: "None; renders a left-right arrow unless given children" },
];

export default function NumberFieldPage() {
  return (
    <DocsPage
      title="Number Field"
      description="Numeric input with steppers and scrubbing. Built on Base UI NumberField."
      toc={Object.values(SECTIONS)}
    >
      <ComponentShowcase
        slug="number-field"
        code={`
        <Field name="quantity" validationMode="onBlur">
          <FieldLabel>Quantity</FieldLabel>
          <NumberField defaultValue={1} min={1} max={10} required>
            <NumberFieldGroup>
              <NumberFieldDecrement />
              <NumberFieldInput />
              <NumberFieldIncrement />
            </NumberFieldGroup>
          </NumberField>
          <FieldDescription>Between 1 and 10. Arrow keys step by 1, Shift by 10.</FieldDescription>
          <FieldError />
        </Field>`}
      >
        <FormPreview>
          <Field name="quantity" validationMode="onBlur">
            <FieldLabel>Quantity</FieldLabel>
            <NumberField defaultValue={1} min={1} max={10} required>
              <NumberFieldGroup>
                <NumberFieldDecrement />
                <NumberFieldInput />
                <NumberFieldIncrement />
              </NumberFieldGroup>
            </NumberField>
            <FieldDescription>Between 1 and 10. Arrow keys step by 1, Shift by 10.</FieldDescription>
            <FieldError />
          </Field>
        </FormPreview>
      
      </ComponentShowcase>



      <DocsSection section={SECTIONS.anatomy}>
        <CodeBlock
          code={`
        <NumberField>
          <NumberFieldScrubArea>
            <NumberFieldScrubAreaCursor />
          </NumberFieldScrubArea>
          <NumberFieldGroup>
            <NumberFieldDecrement />
            <NumberFieldInput />
            <NumberFieldIncrement />
          </NumberFieldGroup>
        </NumberField>`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.sizes}
        description="size on NumberField: sm, md (default), lg. Heights match Input and Button."
      >
        <FormPreview>
          <Field>
            <FieldLabel>Small</FieldLabel>
            <NumberField size="sm" defaultValue={8}>
              <NumberFieldGroup>
                <NumberFieldDecrement />
                <NumberFieldInput />
                <NumberFieldIncrement />
              </NumberFieldGroup>
            </NumberField>
          </Field>
          <Field>
            <FieldLabel>Medium</FieldLabel>
            <NumberField size="md" defaultValue={16}>
              <NumberFieldGroup>
                <NumberFieldDecrement />
                <NumberFieldInput />
                <NumberFieldIncrement />
              </NumberFieldGroup>
            </NumberField>
          </Field>
          <Field>
            <FieldLabel>Large</FieldLabel>
            <NumberField size="lg" defaultValue={24}>
              <NumberFieldGroup>
                <NumberFieldDecrement />
                <NumberFieldInput />
                <NumberFieldIncrement />
              </NumberFieldGroup>
            </NumberField>
          </Field>
        </FormPreview>
        <CodeBlock
          code={`
        <Field>
          <FieldLabel>Small</FieldLabel>
          <NumberField size="sm" defaultValue={8}>
            <NumberFieldGroup>
              <NumberFieldDecrement />
              <NumberFieldInput />
              <NumberFieldIncrement />
            </NumberFieldGroup>
          </NumberField>
        </Field>
        <Field>
          <FieldLabel>Medium</FieldLabel>
          <NumberField size="md" defaultValue={16}>
            <NumberFieldGroup>
              <NumberFieldDecrement />
              <NumberFieldInput />
              <NumberFieldIncrement />
            </NumberFieldGroup>
          </NumberField>
        </Field>
        <Field>
          <FieldLabel>Large</FieldLabel>
          <NumberField size="lg" defaultValue={24}>
            <NumberFieldGroup>
              <NumberFieldDecrement />
              <NumberFieldInput />
              <NumberFieldIncrement />
            </NumberFieldGroup>
          </NumberField>
        </Field>`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.scrubbing}
        description="Drag the label left or right to change the value. format takes Intl.NumberFormat options."
      >
        <FormPreview>
          <Field name="price">
            <NumberField
              defaultValue={25}
              min={0}
              step={0.5}
              format={{ style: "currency", currency: "EUR" }}
            >
              <NumberFieldScrubArea>
                <FieldLabel className="cursor-ew-resize">Price</FieldLabel>
                <NumberFieldScrubAreaCursor />
              </NumberFieldScrubArea>
              <NumberFieldGroup>
                <NumberFieldDecrement />
                <NumberFieldInput />
                <NumberFieldIncrement />
              </NumberFieldGroup>
            </NumberField>
            <FieldDescription>Steps of €0.50.</FieldDescription>
          </Field>
        </FormPreview>
        <CodeBlock
          code={`
        <Field name="price">
          <NumberField
            defaultValue={25}
            min={0}
            step={0.5}
            format={{ style: "currency", currency: "EUR" }}
          >
            <NumberFieldScrubArea>
              <FieldLabel className="cursor-ew-resize">Price</FieldLabel>
              <NumberFieldScrubAreaCursor />
            </NumberFieldScrubArea>
            <NumberFieldGroup>
              <NumberFieldDecrement />
              <NumberFieldInput />
              <NumberFieldIncrement />
            </NumberFieldGroup>
          </NumberField>
          <FieldDescription>Steps of €0.50.</FieldDescription>
        </Field>`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.states}>
        <FormPreview>
          <Field disabled>
            <FieldLabel>Seats</FieldLabel>
            <NumberField defaultValue={5}>
              <NumberFieldGroup>
                <NumberFieldDecrement />
                <NumberFieldInput />
                <NumberFieldIncrement />
              </NumberFieldGroup>
            </NumberField>
            <FieldDescription>Disabled: managed by billing.</FieldDescription>
          </Field>
          <Field invalid>
            <FieldLabel>Guests</FieldLabel>
            <NumberField defaultValue={12}>
              <NumberFieldGroup>
                <NumberFieldDecrement />
                <NumberFieldInput />
                <NumberFieldIncrement />
              </NumberFieldGroup>
            </NumberField>
            <FieldError match>The room fits 10 guests.</FieldError>
          </Field>
        </FormPreview>
        <CodeBlock
          code={`
        <Field disabled>
          <FieldLabel>Seats</FieldLabel>
          <NumberField defaultValue={5}>
            <NumberFieldGroup>
              <NumberFieldDecrement />
              <NumberFieldInput />
              <NumberFieldIncrement />
            </NumberFieldGroup>
          </NumberField>
          <FieldDescription>Disabled: managed by billing.</FieldDescription>
        </Field>
        <Field invalid>
          <FieldLabel>Guests</FieldLabel>
          <NumberField defaultValue={12}>
            <NumberFieldGroup>
              <NumberFieldDecrement />
              <NumberFieldInput />
              <NumberFieldIncrement />
            </NumberFieldGroup>
          </NumberField>
          <FieldError match>The room fits 10 guests.</FieldError>
        </Field>`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.controlled}
        description="value and onValueChange; the value is null while the input is empty."
      >
        <FormPreview>
          <NumberFieldControlledExample />
        </FormPreview>
        <CodeBlock
          code={`
        import { useState } from "react";

        import {
          Field,
          FieldDescription,
          FieldLabel,
          NumberField,
          NumberFieldDecrement,
          NumberFieldGroup,
          NumberFieldIncrement,
          NumberFieldInput,
        } from "@/components";

        export function NumberFieldControlledExample() {
          const [value, setValue] = useState<number | null>(3);

          return (
            <Field>
              <FieldLabel>Nights</FieldLabel>
              <NumberField value={value} onValueChange={setValue} min={1} max={14}>
                <NumberFieldGroup>
                  <NumberFieldDecrement />
                  <NumberFieldInput />
                  <NumberFieldIncrement />
                </NumberFieldGroup>
              </NumberField>
              <FieldDescription>
                {value === null ? "Enter a number of nights." : \`Total: €\${value * 90}\`}
              </FieldDescription>
            </Field>
          );
        }`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.accessibility}>
        <ul className="flex list-disc flex-col gap-2 pl-5 text-muted-foreground">
          <li>A native input announced as “Number field”; Arrow Up/Down step, Shift+Arrow uses largeStep, Home/End jump to min/max.</li>
          <li>The steppers are labelled “Increase” and “Decrease” and kept out of the tab order.</li>
          <li>Label it with FieldLabel inside a Field.</li>
        </ul>
      </DocsSection>

      <DocsSection section={SECTIONS.api}
        description="Every Base UI prop passes through."
      >
        <ApiTable rows={API} />
        <p className="text-sm text-muted-foreground">
          Full prop list:{" "}
          <a
            href="https://base-ui.com/react/components/number-field"
            className="underline underline-offset-4 hover:text-foreground"
          >
            Base UI Number Field
          </a>
          .
        </p>
      </DocsSection>

      <DocsSection section={SECTIONS.usage}>
        <CodeBlock
          code={`
        import {
          Field,
          FieldLabel,
          NumberField,
          NumberFieldDecrement,
          NumberFieldGroup,
          NumberFieldIncrement,
          NumberFieldInput,
        } from "@/components";

        <Field name="quantity">
          <FieldLabel>Quantity</FieldLabel>
          <NumberField defaultValue={1} min={1}>
            <NumberFieldGroup>
              <NumberFieldDecrement />
              <NumberFieldInput />
              <NumberFieldIncrement />
            </NumberFieldGroup>
          </NumberField>
        </Field>`}
        />
      </DocsSection>
    </DocsPage>
  );
}

