import type { Metadata } from "next";

import {
  Checkbox,
  CheckboxGroup,
  Field,
  FieldDescription,
  FieldError,
  FieldItem,
  FieldLabel,
  Fieldset,
  FieldsetLegend,
} from "@/components";

import { ApiTable } from "../../../_components/docs/api-table";
import { CodeBlock } from "../../../_components/docs/code-block";
import type { TocItem } from "../../../_components/docs/docs.types";
import { ComponentShowcase } from "../../../_components/docs/component-showcase";
import { DocsPage } from "../../../_components/docs/docs-page";
import { DocsSection } from "../../../_components/docs/docs-section";
import { FormPreview } from "../../../_components/docs/form-preview";

import { CheckboxGroupParentExample } from "./_examples/checkbox-group-parent";

export const metadata: Metadata = {
  title: "Checkbox Group",
  description: "Shared state for a list of checkboxes.",
};

/** One object drives both the headings and the table of contents. */
const SECTIONS = {
  anatomy: { id: "anatomy", title: "Anatomy" },
  parentCheckbox: { id: "parent-checkbox", title: "Parent checkbox" },
  states: { id: "states", title: "States" },
  accessibility: { id: "accessibility", title: "Accessibility" },
  api: { id: "api", title: "API" },
  usage: { id: "usage", title: "Usage" },
} as const satisfies Record<string, TocItem>;

const API = [
  { part: "CheckboxGroup", wraps: "CheckboxGroup", props: "None" },
];

export default function CheckboxGroupPage() {
  return (
    <DocsPage
      title="Checkbox Group"
      description="Shared state for a list of checkboxes. Built on Base UI CheckboxGroup."
      toc={Object.values(SECTIONS)}
    >
      <ComponentShowcase
        slug="checkbox-group"
        code={`
        <Field name="protocols">
          <Fieldset render={<CheckboxGroup defaultValue={["https"]} />}>
            <FieldsetLegend>Allowed protocols</FieldsetLegend>
            <FieldItem>
              <FieldLabel>
                <Checkbox value="http" />
                HTTP
              </FieldLabel>
              <FieldDescription>Unencrypted; avoid in production.</FieldDescription>
            </FieldItem>
            <FieldItem>
              <FieldLabel>
                <Checkbox value="https" />
                HTTPS
              </FieldLabel>
            </FieldItem>
            <FieldItem>
              <FieldLabel>
                <Checkbox value="ssh" />
                SSH
              </FieldLabel>
            </FieldItem>
          </Fieldset>
          <FieldDescription>Applies to every new server.</FieldDescription>
          <FieldError />
        </Field>`}
      >
        <FormPreview>
          <Field name="protocols">
            <Fieldset render={<CheckboxGroup defaultValue={["https"]} />}>
              <FieldsetLegend>Allowed protocols</FieldsetLegend>
              <FieldItem>
                <FieldLabel>
                  <Checkbox value="http" />
                  HTTP
                </FieldLabel>
                <FieldDescription>Unencrypted; avoid in production.</FieldDescription>
              </FieldItem>
              <FieldItem>
                <FieldLabel>
                  <Checkbox value="https" />
                  HTTPS
                </FieldLabel>
              </FieldItem>
              <FieldItem>
                <FieldLabel>
                  <Checkbox value="ssh" />
                  SSH
                </FieldLabel>
              </FieldItem>
            </Fieldset>
            <FieldDescription>Applies to every new server.</FieldDescription>
            <FieldError />
          </Field>
        </FormPreview>
      
      </ComponentShowcase>



      <DocsSection section={SECTIONS.anatomy}>
        <CodeBlock
          code={`
        <Field>
          <Fieldset render={<CheckboxGroup />}>
            <FieldsetLegend />
            <FieldItem>
              <FieldLabel>
                <Checkbox value="…" />
              </FieldLabel>
              <FieldDescription />
            </FieldItem>
          </Fieldset>
          <FieldError />
        </Field>`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.parentCheckbox}
        description="A Checkbox with parent ticks or clears every value in allValues, and shows a dash when only some are ticked."
      >
        <FormPreview>
          <CheckboxGroupParentExample />
        </FormPreview>
        <CodeBlock
          code={`
        import { useState } from "react";

        import {
          Checkbox,
          CheckboxGroup,
          Field,
          FieldDescription,
          FieldItem,
          FieldLabel,
          Fieldset,
          FieldsetLegend,
        } from "@/components";

        const APPLES = [
          { value: "fuji", label: "Fuji" },
          { value: "gala", label: "Gala" },
          { value: "granny-smith", label: "Granny Smith" },
        ];

        export function CheckboxGroupParentExample() {
          const [value, setValue] = useState<string[]>(["fuji"]);

          return (
            <Field name="apples">
              <Fieldset
                render={
                  <CheckboxGroup
                    value={value}
                    onValueChange={setValue}
                    allValues={APPLES.map((apple) => apple.value)}
                  />
                }
              >
                <FieldsetLegend>Apples</FieldsetLegend>
                <FieldItem>
                  <FieldLabel>
                    <Checkbox parent />
                    All apples
                  </FieldLabel>
                </FieldItem>
                {APPLES.map((apple) => (
                  <FieldItem key={apple.value} className="pl-6">
                    <FieldLabel>
                      <Checkbox value={apple.value} />
                      {apple.label}
                    </FieldLabel>
                  </FieldItem>
                ))}
              </Fieldset>
              <FieldDescription>{value.length} of {APPLES.length} selected.</FieldDescription>
            </Field>
          );
        }`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.states}
        description="disabled on the group disables every checkbox; invalid on the Field marks them all."
      >
        <FormPreview>
          <Field name="regions">
            <Fieldset render={<CheckboxGroup disabled defaultValue={["eu"]} />}>
              <FieldsetLegend>Regions</FieldsetLegend>
              <FieldItem>
                <FieldLabel>
                  <Checkbox value="eu" />
                  Europe
                </FieldLabel>
              </FieldItem>
              <FieldItem>
                <FieldLabel>
                  <Checkbox value="us" />
                  United States
                </FieldLabel>
              </FieldItem>
            </Fieldset>
            <FieldDescription>Disabled: fixed by your plan.</FieldDescription>
          </Field>
          <Field name="alerts" invalid>
            <Fieldset render={<CheckboxGroup defaultValue={[]} />}>
              <FieldsetLegend>Alert me by</FieldsetLegend>
              <FieldItem>
                <FieldLabel>
                  <Checkbox value="email" />
                  Email
                </FieldLabel>
              </FieldItem>
              <FieldItem>
                <FieldLabel>
                  <Checkbox value="sms" />
                  SMS
                </FieldLabel>
              </FieldItem>
            </Fieldset>
            <FieldError match>Pick at least one channel.</FieldError>
          </Field>
        </FormPreview>
        <CodeBlock
          code={`
        <Field name="regions">
          <Fieldset render={<CheckboxGroup disabled defaultValue={["eu"]} />}>
            <FieldsetLegend>Regions</FieldsetLegend>
            <FieldItem>
              <FieldLabel>
                <Checkbox value="eu" />
                Europe
              </FieldLabel>
            </FieldItem>
            <FieldItem>
              <FieldLabel>
                <Checkbox value="us" />
                United States
              </FieldLabel>
            </FieldItem>
          </Fieldset>
          <FieldDescription>Disabled: fixed by your plan.</FieldDescription>
        </Field>
        <Field name="alerts" invalid>
          <Fieldset render={<CheckboxGroup defaultValue={[]} />}>
            <FieldsetLegend>Alert me by</FieldsetLegend>
            <FieldItem>
              <FieldLabel>
                <Checkbox value="email" />
                Email
              </FieldLabel>
            </FieldItem>
            <FieldItem>
              <FieldLabel>
                <Checkbox value="sms" />
                SMS
              </FieldLabel>
            </FieldItem>
          </Fieldset>
          <FieldError match>Pick at least one channel.</FieldError>
        </Field>`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.accessibility}>
        <ul className="flex list-disc flex-col gap-2 pl-5 text-muted-foreground">
          <li>Render the group through a Fieldset so FieldsetLegend names it; without one, give CheckboxGroup <code>aria-labelledby</code>.</li>
          <li>Each Checkbox needs its own label: wrap it in FieldLabel inside a FieldItem.</li>
          <li>Tab moves between checkboxes; Space toggles the focused one.</li>
        </ul>
      </DocsSection>

      <DocsSection section={SECTIONS.api}
        description="Every Base UI prop passes through (value, defaultValue, onValueChange, allValues, disabled)."
      >
        <ApiTable rows={API} />
        <p className="text-sm text-muted-foreground">
          Full prop list:{" "}
          <a
            href="https://base-ui.com/react/components/checkbox-group"
            className="underline underline-offset-4 hover:text-foreground"
          >
            Base UI Checkbox Group
          </a>
          .
        </p>
      </DocsSection>

      <DocsSection section={SECTIONS.usage}>
        <CodeBlock
          code={`
        import {
          Checkbox,
          CheckboxGroup,
          Field,
          FieldItem,
          FieldLabel,
          Fieldset,
          FieldsetLegend,
        } from "@/components";

        <Field name="protocols">
          <Fieldset render={<CheckboxGroup defaultValue={["https"]} />}>
            <FieldsetLegend>Allowed protocols</FieldsetLegend>
            <FieldItem>
              <FieldLabel>
                <Checkbox value="https" />
                HTTPS
              </FieldLabel>
            </FieldItem>
          </Fieldset>
        </Field>`}
        />
      </DocsSection>
    </DocsPage>
  );
}

