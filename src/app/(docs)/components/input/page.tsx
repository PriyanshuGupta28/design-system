import type { Metadata } from "next";

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  Input,
} from "@/components";

import { ApiTable } from "../../../_components/docs/api-table";
import { CodeBlock } from "../../../_components/docs/code-block";
import type { TocItem } from "../../../_components/docs/docs.types";
import { ComponentShowcase } from "../../../_components/docs/component-showcase";
import { DocsPage } from "../../../_components/docs/docs-page";
import { DocsSection } from "../../../_components/docs/docs-section";
import { FormPreview } from "../../../_components/docs/form-preview";

import { InputControlledExample } from "./_examples/input-controlled";

export const metadata: Metadata = {
  title: "Input",
  description: "Single-line text input in three sizes.",
};

/** One object drives both the headings and the table of contents. */
const SECTIONS = {
  sizes: { id: "sizes", title: "Sizes" },
  states: { id: "states", title: "States" },
  controlled: { id: "controlled", title: "Controlled" },
  accessibility: { id: "accessibility", title: "Accessibility" },
  api: { id: "api", title: "API" },
  usage: { id: "usage", title: "Usage" },
} as const satisfies Record<string, TocItem>;

const API = [
  { part: "Input", wraps: "Input", props: "size: \"sm\" | \"md\" | \"lg\" (default \"md\"); replaces the native size attribute" },
];

export default function InputPage() {
  return (
    <DocsPage
      title="Input"
      description="Single-line text input in three sizes. Built on Base UI Input, so it works inside Field automatically."
      toc={Object.values(SECTIONS)}
    >
      <ComponentShowcase
        slug="input"
        code={`
        <Field name="full-name" validationMode="onBlur">
          <FieldLabel>Full name</FieldLabel>
          <Input required placeholder="Ada Lovelace" />
          <FieldDescription>As it appears on your card.</FieldDescription>
          <FieldError />
        </Field>`}
      >
        <FormPreview>
          <Field name="full-name" validationMode="onBlur">
            <FieldLabel>Full name</FieldLabel>
            <Input required placeholder="Ada Lovelace" />
            <FieldDescription>As it appears on your card.</FieldDescription>
            <FieldError />
          </Field>
        </FormPreview>
      
      </ComponentShowcase>



      <DocsSection section={SECTIONS.sizes}
        description="Heights match Button: sm 32px, md 40px (default), lg 48px."
      >
        <FormPreview>
          <Field>
            <FieldLabel>Small</FieldLabel>
            <Input size="sm" placeholder="sm" />
          </Field>
          <Field>
            <FieldLabel>Medium</FieldLabel>
            <Input size="md" placeholder="md" />
          </Field>
          <Field>
            <FieldLabel>Large</FieldLabel>
            <Input size="lg" placeholder="lg" />
          </Field>
        </FormPreview>
        <CodeBlock
          code={`
        <Field>
          <FieldLabel>Small</FieldLabel>
          <Input size="sm" placeholder="sm" />
        </Field>
        <Field>
          <FieldLabel>Medium</FieldLabel>
          <Input size="md" placeholder="md" />
        </Field>
        <Field>
          <FieldLabel>Large</FieldLabel>
          <Input size="lg" placeholder="lg" />
        </Field>`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.states}>
        <FormPreview>
          <Field disabled>
            <FieldLabel>Disabled</FieldLabel>
            <Input defaultValue="ada@example.com" />
            <FieldDescription>Contact support to change your email.</FieldDescription>
          </Field>
          <Field invalid>
            <FieldLabel>Invalid</FieldLabel>
            <Input defaultValue="ada@" />
            <FieldError match>Enter a complete email address.</FieldError>
          </Field>
        </FormPreview>
        <CodeBlock
          code={`
        <Field disabled>
          <FieldLabel>Disabled</FieldLabel>
          <Input defaultValue="ada@example.com" />
          <FieldDescription>Contact support to change your email.</FieldDescription>
        </Field>
        <Field invalid>
          <FieldLabel>Invalid</FieldLabel>
          <Input defaultValue="ada@" />
          <FieldError match>Enter a complete email address.</FieldError>
        </Field>`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.controlled}
        description="value and onValueChange."
      >
        <FormPreview>
          <InputControlledExample />
        </FormPreview>
        <CodeBlock
          code={`
        import { useState } from "react";

        import { Field, FieldDescription, FieldLabel, Input } from "@/components";

        export function InputControlledExample() {
          const [value, setValue] = useState("");

          return (
            <Field>
              <FieldLabel>Display name</FieldLabel>
              <Input value={value} onValueChange={setValue} maxLength={20} />
              <FieldDescription>{value.length}/20 characters</FieldDescription>
            </Field>
          );
        }`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.accessibility}>
        <ul className="flex list-disc flex-col gap-2 pl-5 text-muted-foreground">
          <li>Renders a native <code>&lt;input&gt;</code>.</li>
          <li>Inside a Field it gets its label, description, <code>aria-invalid</code> and validation for free.</li>
          <li>A placeholder is not a label: always add a FieldLabel.</li>
        </ul>
      </DocsSection>

      <DocsSection section={SECTIONS.api}
        description="Every Base UI prop passes through."
      >
        <ApiTable rows={API} />
        <p className="text-sm text-muted-foreground">
          Full prop list:{" "}
          <a
            href="https://base-ui.com/react/components/input"
            className="underline underline-offset-4 hover:text-foreground"
          >
            Base UI Input
          </a>
          .
        </p>
      </DocsSection>

      <DocsSection section={SECTIONS.usage}>
        <CodeBlock
          code={`
        import { Field, FieldLabel, Input } from "@/components";

        <Field name="full-name">
          <FieldLabel>Full name</FieldLabel>
          <Input size="md" />
        </Field>`}
        />
      </DocsSection>
    </DocsPage>
  );
}

