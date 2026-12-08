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

import { FieldValidateExample } from "./_examples/field-validate";
import { FieldValidityExample } from "./_examples/field-validity";

export const metadata: Metadata = {
  title: "Field",
  description: "Label, description and error wiring for any control.",
};

/** One object drives both the headings and the table of contents. */
const SECTIONS = {
  anatomy: { id: "anatomy", title: "Anatomy" },
  errorMessages: { id: "error-messages", title: "Error messages" },
  customValidation: { id: "custom-validation", title: "Custom validation" },
  validity: { id: "validity", title: "Validity" },
  states: { id: "states", title: "States" },
  accessibility: { id: "accessibility", title: "Accessibility" },
  api: { id: "api", title: "API" },
  usage: { id: "usage", title: "Usage" },
} as const satisfies Record<string, TocItem>;

const API = [
  { part: "Field", wraps: "Field.Root", props: "None" },
  { part: "FieldLabel", wraps: "Field.Label", props: "None" },
  { part: "FieldDescription", wraps: "Field.Description", props: "None" },
  { part: "FieldError", wraps: "Field.Error", props: "None" },
  { part: "FieldItem", wraps: "Field.Item", props: "None" },
  { part: "FieldValidity", wraps: "Field.Validity", props: "None; renders no element" },
];

export default function FieldPage() {
  return (
    <DocsPage
      title="Field"
      description="Label, description and error wiring for any control. Built on Base UI Field."
      toc={Object.values(SECTIONS)}
    >
      <ComponentShowcase
        slug="field"
        code={`
        <Field name="email" validationMode="onBlur">
          <FieldLabel>Email</FieldLabel>
          <Input type="email" required placeholder="ada@example.com" />
          <FieldDescription>Leave it empty and tab away to see the error.</FieldDescription>
          <FieldError />
        </Field>`}
      >
        <FormPreview>
          <Field name="email" validationMode="onBlur">
            <FieldLabel>Email</FieldLabel>
            <Input type="email" required placeholder="ada@example.com" />
            <FieldDescription>Leave it empty and tab away to see the error.</FieldDescription>
            <FieldError />
          </Field>
        </FormPreview>
      
      </ComponentShowcase>



      <DocsSection section={SECTIONS.anatomy}
        description="FieldItem wraps each option of a checkbox or radio group; FieldValidity is a render function."
      >
        <CodeBlock
          code={`
        <Field>
          <FieldLabel />
          {/* Input, Checkbox, Switch, NumberField, OtpField… */}
          <FieldDescription />
          <FieldItem />
          <FieldError />
          <FieldValidity>{(state) => …}</FieldValidity>
        </Field>`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.errorMessages}
        description="Without children, FieldError shows the browser message. Use match to write your own per validity key."
      >
        <FormPreview>
          <Field name="age" validationMode="onBlur">
            <FieldLabel>Age</FieldLabel>
            <Input type="number" required min={18} />
            <FieldDescription>Try leaving it empty, then try 12.</FieldDescription>
            <FieldError match="valueMissing">Enter your age.</FieldError>
            <FieldError match="rangeUnderflow">You must be 18 or older.</FieldError>
          </Field>
        </FormPreview>
        <CodeBlock
          code={`
        <Field name="age" validationMode="onBlur">
          <FieldLabel>Age</FieldLabel>
          <Input type="number" required min={18} />
          <FieldDescription>Try leaving it empty, then try 12.</FieldDescription>
          <FieldError match="valueMissing">Enter your age.</FieldError>
          <FieldError match="rangeUnderflow">You must be 18 or older.</FieldError>
        </Field>`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.customValidation}
        description="validate returns an error string, or null when the value is valid."
      >
        <FormPreview>
          <FieldValidateExample />
        </FormPreview>
        <CodeBlock
          code={`
        import { Field, FieldDescription, FieldError, FieldLabel, Input } from "@/components";

        export function FieldValidateExample() {
          return (
            <Field
              name="username"
              validationMode="onChange"
              validate={(value) =>
                typeof value === "string" && value.length < 3
                  ? "Use at least 3 characters."
                  : null
              }
            >
              <FieldLabel>Username</FieldLabel>
              <Input placeholder="ada" />
              <FieldDescription>Validated as you type.</FieldDescription>
              <FieldError />
            </Field>
          );
        }`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.validity}
        description="FieldValidity exposes the validity state to a render function."
      >
        <FormPreview>
          <FieldValidityExample />
        </FormPreview>
        <CodeBlock
          code={`
        import { Field, FieldDescription, FieldLabel, FieldValidity, Input } from "@/components";

        export function FieldValidityExample() {
          return (
            <Field name="website" validationMode="onChange">
              <FieldLabel>Website</FieldLabel>
              <Input type="url" required placeholder="https://example.com" />
              <FieldValidity>
                {(state) => (
                  <FieldDescription>
                    {state.validity.valid
                      ? "Looks good."
                      : "Enter a full URL, including https://."}
                  </FieldDescription>
                )}
              </FieldValidity>
            </Field>
          );
        }`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.states}
        description="disabled and invalid on Field reach the label, the control and the messages."
      >
        <FormPreview>
          <Field disabled>
            <FieldLabel>Company</FieldLabel>
            <Input placeholder="Acme Inc." />
            <FieldDescription>Disabled: set by your organisation.</FieldDescription>
          </Field>
          <Field invalid>
            <FieldLabel>Email</FieldLabel>
            <Input defaultValue="ada@" />
            <FieldDescription>Invalid: controlled from outside.</FieldDescription>
            <FieldError match>Enter a complete email address.</FieldError>
          </Field>
        </FormPreview>
        <CodeBlock
          code={`
        <Field disabled>
          <FieldLabel>Company</FieldLabel>
          <Input placeholder="Acme Inc." />
          <FieldDescription>Disabled: set by your organisation.</FieldDescription>
        </Field>
        <Field invalid>
          <FieldLabel>Email</FieldLabel>
          <Input defaultValue="ada@" />
          <FieldDescription>Invalid: controlled from outside.</FieldDescription>
          <FieldError match>Enter a complete email address.</FieldError>
        </Field>`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.accessibility}>
        <ul className="flex list-disc flex-col gap-2 pl-5 text-muted-foreground">
          <li>FieldLabel is linked to the control, so clicking it focuses the control and screen readers announce it.</li>
          <li>FieldDescription and FieldError are linked with <code>aria-describedby</code>; invalid controls get <code>aria-invalid</code>.</li>
          <li>Every control needs a FieldLabel (or another accessible name).</li>
          <li>Set <code>name</code> on Field so the value is submitted and server errors can be matched in a Form.</li>
        </ul>
      </DocsSection>

      <DocsSection section={SECTIONS.api}
        description="Every Base UI prop passes through. The parts below add none of their own."
      >
        <ApiTable rows={API} />
        <p className="text-sm text-muted-foreground">
          Full prop list:{" "}
          <a
            href="https://base-ui.com/react/components/field"
            className="underline underline-offset-4 hover:text-foreground"
          >
            Base UI Field
          </a>
          .
        </p>
      </DocsSection>

      <DocsSection section={SECTIONS.usage}>
        <CodeBlock
          code={`
        import { Field, FieldDescription, FieldError, FieldLabel, Input } from "@/components";

        <Field name="email">
          <FieldLabel>Email</FieldLabel>
          <Input type="email" required />
          <FieldDescription>We only use it for receipts.</FieldDescription>
          <FieldError />
        </Field>`}
        />
      </DocsSection>
    </DocsPage>
  );
}

