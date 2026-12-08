import type { Metadata } from "next";

import { Autocomplete, AutocompleteInput, Field, FieldLabel } from "@/components";

import { ApiTable, type ApiRow } from "../../../_components/docs/api-table";
import { CodeBlock } from "../../../_components/docs/code-block";
import type { TocItem } from "../../../_components/docs/docs.types";
import { ComponentShowcase } from "../../../_components/docs/component-showcase";
import { DocsPage } from "../../../_components/docs/docs-page";
import { DocsSection } from "../../../_components/docs/docs-section";
import { FormPreview } from "../../../_components/docs/form-preview";

import { AutocompleteButtonsExample } from "./_examples/autocomplete-buttons";
import { AutocompleteControlledExample } from "./_examples/autocomplete-controlled";
import { AutocompleteDemoExample } from "./_examples/autocomplete-demo";
import { AutocompleteInlineExample } from "./_examples/autocomplete-inline";

export const metadata: Metadata = {
  title: "Autocomplete",
  description: "Text input with filtered suggestions.",
};

const SECTIONS = {
  anatomy: { id: "anatomy", title: "Anatomy" },
  buttons: { id: "buttons", title: "Trigger and clear buttons" },
  inline: { id: "inline", title: "Inline completion" },
  disabled: { id: "disabled", title: "Disabled" },
  controlled: { id: "controlled", title: "Controlled" },
  accessibility: { id: "accessibility", title: "Accessibility" },
  api: { id: "api", title: "API" },
  usage: { id: "usage", title: "Usage" },
} as const satisfies Record<string, TocItem>;

const API: readonly ApiRow[] = [
  { part: "Autocomplete", wraps: "Autocomplete.Root", props: "None. Accepts a flat or grouped items array." },
  {
    part: "AutocompleteInput",
    wraps: "Autocomplete.InputGroup + Input (+ Clear, Trigger)",
    props: "size: sm | md | lg (default md); showTrigger (default false); showClear (default false); triggerLabel; clearLabel. Other props go to the input.",
  },
  { part: "AutocompleteTrigger", wraps: "Autocomplete.Trigger", props: "None. Renders a chevron icon when it has no children." },
  { part: "AutocompleteClear", wraps: "Autocomplete.Clear", props: "None. Renders a close icon when it has no children." },
  { part: "AutocompleteValue", wraps: "Autocomplete.Value", props: "None." },
  {
    part: "AutocompleteContent",
    wraps: "Autocomplete.Portal + Positioner + Popup",
    props: "side, align, sideOffset (default 4), alignOffset, collisionPadding are forwarded to the Positioner.",
  },
  { part: "AutocompleteList", wraps: "Autocomplete.List", props: "None." },
  { part: "AutocompleteItem", wraps: "Autocomplete.Item", props: "None." },
  { part: "AutocompleteEmpty", wraps: "Autocomplete.Empty", props: "None." },
  { part: "AutocompleteStatus", wraps: "Autocomplete.Status", props: "None." },
  { part: "AutocompleteGroup", wraps: "Autocomplete.Group", props: "None." },
  { part: "AutocompleteGroupLabel", wraps: "Autocomplete.GroupLabel", props: "None." },
  { part: "AutocompleteCollection", wraps: "Autocomplete.Collection", props: "None." },
  { part: "AutocompleteSeparator", wraps: "Autocomplete.Separator", props: "None." },
  { part: "useAutocompleteFilter", wraps: "Autocomplete.useFilter", props: "Hook re-export for custom filter functions." },
];

export default function AutocompletePage() {
  return (
    <DocsPage
      title="Autocomplete"
      description="Text input with filtered suggestions. Built on Base UI Autocomplete."
      toc={Object.values(SECTIONS)}
    >
      <p className="text-muted-foreground">The value is whatever is typed; suggestions only help fill it in.</p>
      <ComponentShowcase
        slug="autocomplete"
        code={`
        "use client";

        import {
          Autocomplete,
          AutocompleteContent,
          AutocompleteEmpty,
          AutocompleteInput,
          AutocompleteItem,
          AutocompleteList,
          Field,
          FieldLabel,
        } from "@/components";

        const tags = ["bug", "docs", "feature", "fix", "internal", "mobile", "performance", "security"];

        export function AutocompleteDemoExample() {
          return (
            <Field>
              <FieldLabel>Search tags</FieldLabel>
              <Autocomplete items={tags}>
                <AutocompleteInput placeholder="e.g. feature" />
                <AutocompleteContent>
                  <AutocompleteEmpty>No tags found.</AutocompleteEmpty>
                  <AutocompleteList>
                    {(tag: string) => (
                      <AutocompleteItem key={tag} value={tag}>
                        {tag}
                      </AutocompleteItem>
                    )}
                  </AutocompleteList>
                </AutocompleteContent>
              </Autocomplete>
            </Field>
          );
        }`}
      >
                <FormPreview>
                  <AutocompleteDemoExample />
                </FormPreview>
      
      </ComponentShowcase>



      <DocsSection section={SECTIONS.anatomy}>
        <CodeBlock
          code={`
<Autocomplete>
  <AutocompleteInput />
  <AutocompleteContent>
    <AutocompleteStatus />
    <AutocompleteEmpty />
    <AutocompleteList>
      <AutocompleteItem />
      <AutocompleteSeparator />
      <AutocompleteGroup>
        <AutocompleteGroupLabel />
        <AutocompleteCollection>{(item) => <AutocompleteItem />}</AutocompleteCollection>
      </AutocompleteGroup>
    </AutocompleteList>
  </AutocompleteContent>
</Autocomplete>

{/* Building your own input: */}
<AutocompleteValue />
<AutocompleteClear aria-label="Clear" />
<AutocompleteTrigger aria-label="Show suggestions" />`}
        />
      </DocsSection>

      <DocsSection
        section={SECTIONS.buttons}
        description="showTrigger adds a button that opens the list; showClear adds one that empties the input while it has text."
      >
        <FormPreview>
          <AutocompleteButtonsExample />
        </FormPreview>
        <CodeBlock code={`
"use client";

import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
  Field,
  FieldLabel,
} from "@/components";

const cities = ["Amsterdam", "Berlin", "Lisbon", "London", "Madrid", "Paris", "Rome", "Vienna"];

export function AutocompleteButtonsExample() {
  return (
    <Field>
      <FieldLabel>City</FieldLabel>
      <Autocomplete items={cities} openOnInputClick>
        <AutocompleteInput placeholder="Type or pick a city" showTrigger showClear size="lg" />
        <AutocompleteContent>
          <AutocompleteEmpty>No matching city. Your text is kept as typed.</AutocompleteEmpty>
          <AutocompleteList>
            {(city: string) => (
              <AutocompleteItem key={city} value={city}>
                {city}
              </AutocompleteItem>
            )}
          </AutocompleteList>
        </AutocompleteContent>
      </Autocomplete>
    </Field>
  );
}`} />
      </DocsSection>

      <DocsSection
        section={SECTIONS.inline}
        description="Set mode to both and the highlighted suggestion is also completed inline in the input."
      >
        <FormPreview>
          <AutocompleteInlineExample />
        </FormPreview>
        <CodeBlock code={`
"use client";

import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
  Field,
  FieldLabel,
} from "@/components";

const commands = ["git add", "git branch", "git checkout", "git commit", "git push", "git status"];

export function AutocompleteInlineExample() {
  return (
    <Field>
      <FieldLabel>Command</FieldLabel>
      <Autocomplete items={commands} mode="both">
        <AutocompleteInput placeholder="git …" />
        <AutocompleteContent>
          <AutocompleteList>
            {(command: string) => (
              <AutocompleteItem key={command} value={command}>
                {command}
              </AutocompleteItem>
            )}
          </AutocompleteList>
        </AutocompleteContent>
      </Autocomplete>
    </Field>
  );
}`} />
      </DocsSection>

      <DocsSection section={SECTIONS.disabled}>
        <FormPreview>
          <Field disabled>
            <FieldLabel>Search tags</FieldLabel>
            <Autocomplete items={["bug", "docs"]} defaultValue="docs" disabled>
              <AutocompleteInput />
            </Autocomplete>
          </Field>
        </FormPreview>
        <CodeBlock code={`
<Field disabled>
  <FieldLabel>Search tags</FieldLabel>
  <Autocomplete items={["bug", "docs"]} defaultValue="docs" disabled>
    <AutocompleteInput />
  </Autocomplete>
</Field>`} />
      </DocsSection>

      <DocsSection
        section={SECTIONS.controlled}
        description="value is the input text. Pass value and onValueChange to own it."
      >
        <FormPreview>
          <AutocompleteControlledExample />
        </FormPreview>
        <CodeBlock code={`
"use client";

import { useState } from "react";

import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
  Field,
  FieldDescription,
  FieldLabel,
} from "@/components";

const fruits = ["Apple", "Apricot", "Banana", "Cherry", "Mango", "Peach"];

export function AutocompleteControlledExample() {
  const [value, setValue] = useState("");

  return (
    <Field>
      <FieldLabel>Favourite fruit</FieldLabel>
      <Autocomplete items={fruits} value={value} onValueChange={setValue}>
        <AutocompleteInput placeholder="Any fruit" showClear />
        <AutocompleteContent>
          <AutocompleteEmpty>No suggestions.</AutocompleteEmpty>
          <AutocompleteList>
            {(fruit: string) => (
              <AutocompleteItem key={fruit} value={fruit}>
                {fruit}
              </AutocompleteItem>
            )}
          </AutocompleteList>
        </AutocompleteContent>
      </Autocomplete>
      <FieldDescription>Current value: {value === "" ? "empty" : value}</FieldDescription>
    </Field>
  );
}`} />
      </DocsSection>

      <DocsSection section={SECTIONS.accessibility}>
        <ul className="flex list-disc flex-col gap-2 pl-5 text-muted-foreground">
          <li>
            Base UI implements the ARIA combobox pattern with list autocompletion: Arrow keys move
            the highlight while focus stays in the input, Enter fills the input, Escape closes.
          </li>
          <li>
            Label the input with a <code>FieldLabel</code> or an <code>aria-label</code>.
          </li>
          <li>
            Icon-only trigger and clear buttons are named by <code>triggerLabel</code> and{" "}
            <code>clearLabel</code>.
          </li>
          <li>
            <code>AutocompleteEmpty</code> and <code>AutocompleteStatus</code> are live regions:
            keep them mounted and change their children.
          </li>
          <li>Use Combobox instead when the value must be one of the items.</li>
        </ul>
      </DocsSection>

      <DocsSection section={SECTIONS.api} description="All other props pass through to the Base UI part.">
        <ApiTable rows={API} />
        <p className="text-sm text-muted-foreground">
          See the{" "}
          <a
            href="https://base-ui.com/react/components/autocomplete"
            className="font-medium text-foreground underline underline-offset-4"
          >
            Base UI Autocomplete docs
          </a>{" "}
          for every prop, data attribute and CSS variable.
        </p>
      </DocsSection>

      <DocsSection
        section={SECTIONS.usage}
        description="AutocompleteList takes a function child that renders each matching item, so the list must live in a client component."
      >
        <CodeBlock
          code={`
"use client";

import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
} from "@/components";

<Autocomplete items={tags}>
  <AutocompleteInput aria-label="Search tags" />
  <AutocompleteContent>
    <AutocompleteEmpty>No tags found.</AutocompleteEmpty>
    <AutocompleteList>
      {(tag: string) => (
        <AutocompleteItem key={tag} value={tag}>
          {tag}
        </AutocompleteItem>
      )}
    </AutocompleteList>
  </AutocompleteContent>
</Autocomplete>`}
        />
      </DocsSection>
    </DocsPage>
  );
}

/** Our parts, the Base UI part each wraps, and the props we add on top. */
