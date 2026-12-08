import type { Metadata } from "next";

import { Field, FieldDescription, FieldLabel, Textarea } from "@/components";

import { ApiTable } from "../../../_components/docs/api-table";
import { CodeBlock } from "../../../_components/docs/code-block";
import type { TocItem } from "../../../_components/docs/docs.types";
import { ComponentShowcase } from "../../../_components/docs/component-showcase";
import { DocsPage } from "../../../_components/docs/docs-page";
import { DocsSection } from "../../../_components/docs/docs-section";
import { FormPreview } from "../../../_components/docs/form-preview";

export const metadata: Metadata = {
  title: "Textarea",
  description: "A multi-line text field.",
};

const SECTIONS = {
  states: { id: "states", title: "States" },
  accessibility: { id: "accessibility", title: "Accessibility" },
  api: { id: "api", title: "API" },
  usage: { id: "usage", title: "Usage" },
} as const satisfies Record<string, TocItem>;

export default function TextareaPage() {
  return (
    <DocsPage
      title="Textarea"
      description="A multi-line text field with the same surface as Input."
      toc={Object.values(SECTIONS)}
    >
      <ComponentShowcase
        slug="textarea"
        code={`
        <Field>
          <FieldLabel>Message</FieldLabel>
          <Textarea placeholder="Write something…" />
          <FieldDescription>Up to 500 characters.</FieldDescription>
        </Field>`}
      >
                <FormPreview>
                  <Field>
                    <FieldLabel>Message</FieldLabel>
                    <Textarea placeholder="Write something…" />
                    <FieldDescription>Up to 500 characters.</FieldDescription>
                  </Field>
                </FormPreview>
      
      </ComponentShowcase>



      <DocsSection section={SECTIONS.states} description="Disabled and invalid (set aria-invalid) use the same treatment as Input.">
        <FormPreview>
          <Field>
            <FieldLabel>Disabled</FieldLabel>
            <Textarea disabled defaultValue="Read only for now." />
          </Field>
          <Field>
            <FieldLabel>Invalid</FieldLabel>
            <Textarea aria-invalid="true" defaultValue="Too short" />
          </Field>
        </FormPreview>
        <CodeBlock
          code={`
<Textarea disabled />
<Textarea aria-invalid="true" />`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.accessibility}>
        <ul className="flex list-disc flex-col gap-2 pl-5 text-muted-foreground">
          <li>Always give it a visible <code>FieldLabel</code> (or an <code>aria-label</code>).</li>
          <li>Native behaviour is kept: resize handle, spellcheck, form submission and validation attributes.</li>
        </ul>
      </DocsSection>

      <DocsSection section={SECTIONS.api}>
        <ApiTable
          rows={[
            { part: "Textarea", wraps: "<textarea>", props: "All native textarea props. Grows vertically by default (resize-y)." },
          ]}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.usage}>
        <CodeBlock
          code={`
import { Textarea } from "@/components";

<Textarea rows={4} defaultValue="Hello" />`}
        />
      </DocsSection>
    </DocsPage>
  );
}
