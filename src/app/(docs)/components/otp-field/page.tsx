import type { Metadata } from "next";

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  OtpField,
  OtpFieldInput,
  OtpFieldSeparator,
} from "@/components";

import { ApiTable } from "../../../_components/docs/api-table";
import { CodeBlock } from "../../../_components/docs/code-block";
import type { TocItem } from "../../../_components/docs/docs.types";
import { ComponentShowcase } from "../../../_components/docs/component-showcase";
import { DocsPage } from "../../../_components/docs/docs-page";
import { DocsSection } from "../../../_components/docs/docs-section";
import { FormPreview } from "../../../_components/docs/form-preview";

import { OtpFieldCompleteExample } from "./_examples/otp-field-complete";

export const metadata: Metadata = {
  title: "OTP Field",
  description: "One-time passcode entry, one character per slot.",
};

/** One object drives both the headings and the table of contents. */
const SECTIONS = {
  anatomy: { id: "anatomy", title: "Anatomy" },
  sizes: { id: "sizes", title: "Sizes" },
  separator: { id: "separator", title: "Separator" },
  states: { id: "states", title: "States" },
  onComplete: { id: "on-complete", title: "On complete" },
  accessibility: { id: "accessibility", title: "Accessibility" },
  api: { id: "api", title: "API" },
  usage: { id: "usage", title: "Usage" },
} as const satisfies Record<string, TocItem>;

const API = [
  { part: "OtpField", wraps: "OTPField.Root", props: "size: \"sm\" | \"md\" | \"lg\" (default \"md\"), applied to every slot" },
  { part: "OtpFieldInput", wraps: "OTPField.Input", props: "None" },
  { part: "OtpFieldSeparator", wraps: "OTPField.Separator", props: "None" },
];

export default function OtpFieldPage() {
  return (
    <DocsPage
      title="OTP Field"
      description="One-time passcode entry, one character per slot. Built on Base UI OTPField."
      toc={Object.values(SECTIONS)}
    >
      <ComponentShowcase
        slug="otp-field"
        code={`
        <Field name="code" validationMode="onBlur">
          <FieldLabel>Verification code</FieldLabel>
          <OtpField length={6} required>
            {Array.from({ length: 6 }, (_, i) => (
              <OtpFieldInput key={i} aria-label={i ? \`Character \${i + 1} of 6\` : undefined} />
            ))}
          </OtpField>
          <FieldDescription>Enter the 6-digit code we sent to your phone.</FieldDescription>
          <FieldError />
        </Field>`}
      >
        <FormPreview>
          <Field name="code" validationMode="onBlur">
            <FieldLabel>Verification code</FieldLabel>
            <OtpField length={6} required>
              {Array.from({ length: 6 }, (_, i) => (
                <OtpFieldInput key={i} aria-label={i ? `Character ${i + 1} of 6` : undefined} />
              ))}
            </OtpField>
            <FieldDescription>Enter the 6-digit code we sent to your phone.</FieldDescription>
            <FieldError />
          </Field>
        </FormPreview>
      
      </ComponentShowcase>



      <DocsSection section={SECTIONS.anatomy}
        description="One OtpFieldInput per character. OtpFieldSeparator is optional."
      >
        <CodeBlock
          code={`
        <OtpField length={6}>
          <OtpFieldInput />
          <OtpFieldInput />
          <OtpFieldInput />
          <OtpFieldSeparator />
          <OtpFieldInput />
          <OtpFieldInput />
          <OtpFieldInput />
        </OtpField>`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.sizes}
        description="size on OtpField: sm, md (default), lg."
      >
        <FormPreview>
          <Field>
            <FieldLabel>Small</FieldLabel>
            <OtpField length={4} size="sm">
              {Array.from({ length: 4 }, (_, i) => (
                <OtpFieldInput key={i} aria-label={i ? `Character ${i + 1} of 4` : undefined} />
              ))}
            </OtpField>
          </Field>
          <Field>
            <FieldLabel>Medium</FieldLabel>
            <OtpField length={4} size="md">
              {Array.from({ length: 4 }, (_, i) => (
                <OtpFieldInput key={i} aria-label={i ? `Character ${i + 1} of 4` : undefined} />
              ))}
            </OtpField>
          </Field>
          <Field>
            <FieldLabel>Large</FieldLabel>
            <OtpField length={4} size="lg">
              {Array.from({ length: 4 }, (_, i) => (
                <OtpFieldInput key={i} aria-label={i ? `Character ${i + 1} of 4` : undefined} />
              ))}
            </OtpField>
          </Field>
        </FormPreview>
        <CodeBlock
          code={`
        <Field>
          <FieldLabel>Small</FieldLabel>
          <OtpField length={4} size="sm">
            {Array.from({ length: 4 }, (_, i) => (
              <OtpFieldInput key={i} aria-label={i ? \`Character \${i + 1} of 4\` : undefined} />
            ))}
          </OtpField>
        </Field>
        <Field>
          <FieldLabel>Medium</FieldLabel>
          <OtpField length={4} size="md">
            {Array.from({ length: 4 }, (_, i) => (
              <OtpFieldInput key={i} aria-label={i ? \`Character \${i + 1} of 4\` : undefined} />
            ))}
          </OtpField>
        </Field>
        <Field>
          <FieldLabel>Large</FieldLabel>
          <OtpField length={4} size="lg">
            {Array.from({ length: 4 }, (_, i) => (
              <OtpFieldInput key={i} aria-label={i ? \`Character \${i + 1} of 4\` : undefined} />
            ))}
          </OtpField>
        </Field>`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.separator}
        description="Split long codes into groups. Alphanumeric codes use validationType."
      >
        <FormPreview>
          <Field name="recovery-code">
            <FieldLabel>Recovery code</FieldLabel>
            <OtpField length={6} validationType="alphanumeric">
              <OtpFieldInput />
              <OtpFieldInput aria-label="Character 2 of 6" />
              <OtpFieldInput aria-label="Character 3 of 6" />
              <OtpFieldSeparator />
              <OtpFieldInput aria-label="Character 4 of 6" />
              <OtpFieldInput aria-label="Character 5 of 6" />
              <OtpFieldInput aria-label="Character 6 of 6" />
            </OtpField>
            <FieldDescription>Letters and numbers, from your backup sheet.</FieldDescription>
          </Field>
        </FormPreview>
        <CodeBlock
          code={`
        <Field name="recovery-code">
          <FieldLabel>Recovery code</FieldLabel>
          <OtpField length={6} validationType="alphanumeric">
            <OtpFieldInput />
            <OtpFieldInput aria-label="Character 2 of 6" />
            <OtpFieldInput aria-label="Character 3 of 6" />
            <OtpFieldSeparator />
            <OtpFieldInput aria-label="Character 4 of 6" />
            <OtpFieldInput aria-label="Character 5 of 6" />
            <OtpFieldInput aria-label="Character 6 of 6" />
          </OtpField>
          <FieldDescription>Letters and numbers, from your backup sheet.</FieldDescription>
        </Field>`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.states}>
        <FormPreview>
          <Field disabled>
            <FieldLabel>Disabled</FieldLabel>
            <OtpField length={4} defaultValue="1234">
              {Array.from({ length: 4 }, (_, i) => (
                <OtpFieldInput key={i} aria-label={i ? `Character ${i + 1} of 4` : undefined} />
              ))}
            </OtpField>
            <FieldDescription>Request a new code in 30 seconds.</FieldDescription>
          </Field>
          <Field invalid>
            <FieldLabel>Invalid</FieldLabel>
            <OtpField length={4} defaultValue="0000">
              {Array.from({ length: 4 }, (_, i) => (
                <OtpFieldInput key={i} aria-label={i ? `Character ${i + 1} of 4` : undefined} />
              ))}
            </OtpField>
            <FieldError match>That code has expired.</FieldError>
          </Field>
        </FormPreview>
        <CodeBlock
          code={`
        <Field disabled>
          <FieldLabel>Disabled</FieldLabel>
          <OtpField length={4} defaultValue="1234">
            {Array.from({ length: 4 }, (_, i) => (
              <OtpFieldInput key={i} aria-label={i ? \`Character \${i + 1} of 4\` : undefined} />
            ))}
          </OtpField>
          <FieldDescription>Request a new code in 30 seconds.</FieldDescription>
        </Field>
        <Field invalid>
          <FieldLabel>Invalid</FieldLabel>
          <OtpField length={4} defaultValue="0000">
            {Array.from({ length: 4 }, (_, i) => (
              <OtpFieldInput key={i} aria-label={i ? \`Character \${i + 1} of 4\` : undefined} />
            ))}
          </OtpField>
          <FieldError match>That code has expired.</FieldError>
        </Field>`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.onComplete}
        description="onValueComplete fires once every slot is filled, for example to verify automatically."
      >
        <FormPreview>
          <OtpFieldCompleteExample />
        </FormPreview>
        <CodeBlock
          code={`
        import { useState } from "react";

        import { Field, FieldDescription, FieldLabel, OtpField, OtpFieldInput } from "@/components";

        export function OtpFieldCompleteExample() {
          const [code, setCode] = useState<string | null>(null);

          return (
            <Field name="pin">
              <FieldLabel>PIN</FieldLabel>
              <OtpField
                length={4}
                onValueChange={() => setCode(null)}
                onValueComplete={(value) => setCode(value)}
              >
                {Array.from({ length: 4 }, (_, i) => (
                  <OtpFieldInput key={i} aria-label={i ? \`Character \${i + 1} of 4\` : undefined} />
                ))}
              </OtpField>
              <FieldDescription role="status">
                {code ? \`Verifying \${code}…\` : "Enter all four digits."}
              </FieldDescription>
            </Field>
          );
        }`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.accessibility}>
        <ul className="flex list-disc flex-col gap-2 pl-5 text-muted-foreground">
          <li>Typing advances to the next slot, Backspace goes back, arrow keys move, and pasting a full code fills every slot.</li>
          <li>The first slot takes the FieldLabel; give every other slot an <code>aria-label</code> such as “Character 2 of 6”.</li>
          <li>Sets <code>autocomplete=&quot;one-time-code&quot;</code> so phones can offer the code from SMS.</li>
        </ul>
      </DocsSection>

      <DocsSection section={SECTIONS.api}
        description="Every Base UI prop passes through (length is required)."
      >
        <ApiTable rows={API} />
        <p className="text-sm text-muted-foreground">
          Full prop list:{" "}
          <a
            href="https://base-ui.com/react/components/otp-field"
            className="underline underline-offset-4 hover:text-foreground"
          >
            Base UI OTP Field
          </a>
          .
        </p>
      </DocsSection>

      <DocsSection section={SECTIONS.usage}>
        <CodeBlock
          code={`
        import { Field, FieldLabel, OtpField, OtpFieldInput } from "@/components";

        <Field name="code">
          <FieldLabel>Verification code</FieldLabel>
          <OtpField length={6}>
            {Array.from({ length: 6 }, (_, i) => (
              <OtpFieldInput key={i} aria-label={i ? \`Character \${i + 1} of 6\` : undefined} />
            ))}
          </OtpField>
        </Field>`}
        />
      </DocsSection>
    </DocsPage>
  );
}

