import type { Metadata } from "next";

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  Switch,
} from "@/components";

import { ApiTable } from "../../../_components/docs/api-table";
import { CodeBlock } from "../../../_components/docs/code-block";
import type { TocItem } from "../../../_components/docs/docs.types";
import { ComponentShowcase } from "../../../_components/docs/component-showcase";
import { DocsPage } from "../../../_components/docs/docs-page";
import { DocsSection } from "../../../_components/docs/docs-section";
import { FormPreview } from "../../../_components/docs/form-preview";

import { SwitchControlledExample } from "./_examples/switch-controlled";

export const metadata: Metadata = {
  title: "Switch",
  description: "Turns a setting on or off immediately.",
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
  { part: "Switch", wraps: "Switch.Root + Switch.Thumb", props: "thumbClassName; takes no children (renders the thumb)" },
];

export default function SwitchPage() {
  return (
    <DocsPage
      title="Switch"
      description="Turns a setting on or off immediately. Built on Base UI Switch."
      toc={Object.values(SECTIONS)}
    >
      <ComponentShowcase
        slug="switch"
        code={`
        <Field name="updates">
          <FieldLabel>
            <Switch defaultChecked />
            Product updates
          </FieldLabel>
          <FieldDescription>One email a month, no more.</FieldDescription>
          <FieldError />
        </Field>`}
      >
        <FormPreview>
          <Field name="updates">
            <FieldLabel>
              <Switch defaultChecked />
              Product updates
            </FieldLabel>
            <FieldDescription>One email a month, no more.</FieldDescription>
            <FieldError />
          </Field>
        </FormPreview>
      
      </ComponentShowcase>



      <DocsSection section={SECTIONS.states}>
        <FormPreview>
          <Field disabled>
            <FieldLabel>
              <Switch defaultChecked />
              Two-factor authentication
            </FieldLabel>
            <FieldDescription>Disabled: required by your organisation.</FieldDescription>
          </Field>
          <Field invalid>
            <FieldLabel>
              <Switch />
              Share usage data
            </FieldLabel>
            <FieldError match>Required for the beta programme.</FieldError>
          </Field>
        </FormPreview>
        <CodeBlock
          code={`
        <Field disabled>
          <FieldLabel>
            <Switch defaultChecked />
            Two-factor authentication
          </FieldLabel>
          <FieldDescription>Disabled: required by your organisation.</FieldDescription>
        </Field>
        <Field invalid>
          <FieldLabel>
            <Switch />
            Share usage data
          </FieldLabel>
          <FieldError match>Required for the beta programme.</FieldError>
        </Field>`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.controlled}
        description="checked and onCheckedChange."
      >
        <FormPreview>
          <SwitchControlledExample />
        </FormPreview>
        <CodeBlock
          code={`
        import { useState } from "react";

        import { Field, FieldDescription, FieldLabel, Switch } from "@/components";

        export function SwitchControlledExample() {
          const [checked, setChecked] = useState(false);

          return (
            <Field>
              <FieldLabel>
                <Switch checked={checked} onCheckedChange={setChecked} />
                Airplane mode
              </FieldLabel>
              <FieldDescription>{checked ? "All radios are off." : "Radios are on."}</FieldDescription>
            </Field>
          );
        }`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.accessibility}>
        <ul className="flex list-disc flex-col gap-2 pl-5 text-muted-foreground">
          <li>Renders <code>role=&quot;switch&quot;</code> with <code>aria-checked</code> and a hidden native input; Space toggles it.</li>
          <li>Wrap it in a FieldLabel (or a <code>&lt;label&gt;</code>) so it has a name.</li>
          <li>Use a switch for settings that apply immediately; use a Checkbox for choices submitted with a form.</li>
        </ul>
      </DocsSection>

      <DocsSection section={SECTIONS.api}
        description="Every Base UI Switch.Root prop passes through."
      >
        <ApiTable rows={API} />
        <p className="text-sm text-muted-foreground">
          Full prop list:{" "}
          <a
            href="https://base-ui.com/react/components/switch"
            className="underline underline-offset-4 hover:text-foreground"
          >
            Base UI Switch
          </a>
          .
        </p>
      </DocsSection>

      <DocsSection section={SECTIONS.usage}>
        <CodeBlock
          code={`
        import { Field, FieldLabel, Switch } from "@/components";

        <Field name="updates">
          <FieldLabel>
            <Switch defaultChecked />
            Product updates
          </FieldLabel>
        </Field>`}
        />
      </DocsSection>
    </DocsPage>
  );
}

