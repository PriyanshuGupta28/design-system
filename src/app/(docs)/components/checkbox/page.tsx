import type { Metadata } from "next";

import {
  Checkbox,
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components";

import { ApiTable } from "../../../_components/docs/api-table";
import { CodeBlock } from "../../../_components/docs/code-block";
import type { TocItem } from "../../../_components/docs/docs.types";
import { ComponentShowcase } from "../../../_components/docs/component-showcase";
import { DocsPage } from "../../../_components/docs/docs-page";
import { DocsSection } from "../../../_components/docs/docs-section";
import { FormPreview } from "../../../_components/docs/form-preview";

import { CheckboxControlledExample } from "./_examples/checkbox-controlled";

export const metadata: Metadata = {
  title: "Checkbox",
  description: "Binary choice with an indeterminate state.",
};

/** One object drives both the headings and the table of contents. */
const SECTIONS = {
  states: { id: "states", title: "States" },
  controlled: { id: "controlled", title: "Controlled" },
  accessibility: { id: "accessibility", title: "Accessibility" },
  api: { id: "api", title: "API" },
  usage: { id: "usage", title: "Usage" },
} as const satisfies Record<string, TocItem>;

const API = [
  { part: "Checkbox", wraps: "Checkbox.Root + Checkbox.Indicator", props: "indicatorClassName; takes no children (renders the check or dash icon)" },
];

export default function CheckboxPage() {
  return (
    <DocsPage
      title="Checkbox"
      description="Binary choice with an indeterminate state. Built on Base UI Checkbox."
      toc={Object.values(SECTIONS)}
    >
      <ComponentShowcase
        slug="checkbox"
        code={`
        <Field name="terms" validationMode="onChange">
          <FieldLabel>
            <Checkbox required />
            Accept the terms
          </FieldLabel>
          <FieldDescription>Tick it, then untick it to see the error.</FieldDescription>
          <FieldError />
        </Field>`}
      >
        <FormPreview>
          <Field name="terms" validationMode="onChange">
            <FieldLabel>
              <Checkbox required />
              Accept the terms
            </FieldLabel>
            <FieldDescription>Tick it, then untick it to see the error.</FieldDescription>
            <FieldError />
          </Field>
        </FormPreview>
      
      </ComponentShowcase>



      <DocsSection section={SECTIONS.states}
        description="Checked, indeterminate (a dash, e.g. for a partly selected list), disabled and invalid."
      >
        <FormPreview>
          <Field>
            <FieldLabel>
              <Checkbox defaultChecked />
              Checked
            </FieldLabel>
          </Field>
          <Field>
            <FieldLabel>
              <Checkbox indeterminate />
              Indeterminate
            </FieldLabel>
          </Field>
          <Field disabled>
            <FieldLabel>
              <Checkbox defaultChecked />
              Disabled
            </FieldLabel>
            <FieldDescription>Required for your account type.</FieldDescription>
          </Field>
          <Field invalid>
            <FieldLabel>
              <Checkbox />
              Invalid
            </FieldLabel>
            <FieldError match>You must accept to continue.</FieldError>
          </Field>
        </FormPreview>
        <CodeBlock
          code={`
        <Field>
          <FieldLabel>
            <Checkbox defaultChecked />
            Checked
          </FieldLabel>
        </Field>
        <Field>
          <FieldLabel>
            <Checkbox indeterminate />
            Indeterminate
          </FieldLabel>
        </Field>
        <Field disabled>
          <FieldLabel>
            <Checkbox defaultChecked />
            Disabled
          </FieldLabel>
          <FieldDescription>Required for your account type.</FieldDescription>
        </Field>
        <Field invalid>
          <FieldLabel>
            <Checkbox />
            Invalid
          </FieldLabel>
          <FieldError match>You must accept to continue.</FieldError>
        </Field>`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.controlled}
        description="checked and onCheckedChange."
      >
        <FormPreview>
          <CheckboxControlledExample />
        </FormPreview>
        <CodeBlock
          code={`
        import { useState } from "react";

        import { Checkbox, Field, FieldDescription, FieldLabel } from "@/components";

        export function CheckboxControlledExample() {
          const [checked, setChecked] = useState(false);

          return (
            <Field>
              <FieldLabel>
                <Checkbox checked={checked} onCheckedChange={setChecked} />
                Remember me
              </FieldLabel>
              <FieldDescription>
                {checked ? "You stay signed in for 30 days." : "You sign out when you close the tab."}
              </FieldDescription>
            </Field>
          );
        }`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.accessibility}>
        <ul className="flex list-disc flex-col gap-2 pl-5 text-muted-foreground">
          <li>Renders <code>role=&quot;checkbox&quot;</code> with a hidden native input for forms; Space toggles it.</li>
          <li><code>indeterminate</code> sets <code>aria-checked=&quot;mixed&quot;</code>.</li>
          <li>Wrap it in a FieldLabel (or a <code>&lt;label&gt;</code>) so it has a name and the text is clickable.</li>
        </ul>
      </DocsSection>

      <DocsSection section={SECTIONS.api}
        description="Every Base UI Checkbox.Root prop passes through."
      >
        <ApiTable rows={API} />
        <p className="text-sm text-muted-foreground">
          Full prop list:{" "}
          <a
            href="https://base-ui.com/react/components/checkbox"
            className="underline underline-offset-4 hover:text-foreground"
          >
            Base UI Checkbox
          </a>
          .
        </p>
      </DocsSection>

      <DocsSection section={SECTIONS.usage}>
        <CodeBlock
          code={`
        import { Checkbox, Field, FieldLabel } from "@/components";

        <Field name="newsletter">
          <FieldLabel>
            <Checkbox defaultChecked />
            Subscribe
          </FieldLabel>
        </Field>`}
        />
      </DocsSection>
    </DocsPage>
  );
}

