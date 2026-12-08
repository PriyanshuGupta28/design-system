import type { Metadata } from "next";

import { Combobox, ComboboxInput, Field, FieldLabel } from "@/components";

import { ApiTable, type ApiRow } from "../../../_components/docs/api-table";
import { CodeBlock } from "../../../_components/docs/code-block";
import type { TocItem } from "../../../_components/docs/docs.types";
import { ComponentShowcase } from "../../../_components/docs/component-showcase";
import { DocsPage } from "../../../_components/docs/docs-page";
import { DocsSection } from "../../../_components/docs/docs-section";
import { FormPreview } from "../../../_components/docs/form-preview";

import { ComboboxControlledExample } from "./_examples/combobox-controlled";
import { ComboboxDemoExample } from "./_examples/combobox-demo";
import { ComboboxGroupsExample } from "./_examples/combobox-groups";
import { ComboboxMultipleExample } from "./_examples/combobox-multiple";
import { ComboboxSizesExample } from "./_examples/combobox-sizes";

export const metadata: Metadata = {
  title: "Combobox",
  description: "Searchable select, single or multiple values.",
};

const SECTIONS = {
  anatomy: { id: "anatomy", title: "Anatomy" },
  sizes: { id: "sizes", title: "Sizes" },
  multiple: { id: "multiple", title: "Multiple selection" },
  groups: { id: "groups", title: "Groups" },
  disabled: { id: "disabled", title: "Disabled" },
  controlled: { id: "controlled", title: "Controlled" },
  accessibility: { id: "accessibility", title: "Accessibility" },
  api: { id: "api", title: "API" },
  usage: { id: "usage", title: "Usage" },
} as const satisfies Record<string, TocItem>;

const API: readonly ApiRow[] = [
  { part: "Combobox", wraps: "Combobox.Root", props: "None. Generic over the value, multiple and the item type." },
  { part: "ComboboxLabel", wraps: "Combobox.Label", props: "None. Labels the trigger in the input-inside-popup pattern." },
  {
    part: "ComboboxInput",
    wraps: "Combobox.InputGroup + Input (+ Clear, Trigger)",
    props: "size: sm | md | lg (default md); showTrigger (default true); showClear (default false); triggerLabel; clearLabel. Other props go to the input.",
  },
  { part: "ComboboxTrigger", wraps: "Combobox.Trigger", props: "None. Renders a chevron icon when it has no children." },
  { part: "ComboboxClear", wraps: "Combobox.Clear", props: "None. Renders a close icon when it has no children." },
  { part: "ComboboxValue", wraps: "Combobox.Value", props: "None." },
  { part: "ComboboxChips", wraps: "Combobox.InputGroup + Chips", props: "size: sm | md | lg (default md)." },
  { part: "ComboboxChip", wraps: "Combobox.Chip + ChipRemove", props: "removeLabel: accessible name of the remove button (default \"Remove\")." },
  { part: "ComboboxChipsInput", wraps: "Combobox.Input", props: "None. Borderless input for use inside ComboboxChips." },
  {
    part: "ComboboxContent",
    wraps: "Combobox.Portal + Positioner + Popup",
    props: "side, align, sideOffset (default 4), alignOffset, collisionPadding are forwarded to the Positioner.",
  },
  { part: "ComboboxList", wraps: "Combobox.List", props: "None." },
  { part: "ComboboxItem", wraps: "Combobox.Item + ItemIndicator", props: "None. A check mark shows when selected." },
  { part: "ComboboxEmpty", wraps: "Combobox.Empty", props: "None." },
  { part: "ComboboxStatus", wraps: "Combobox.Status", props: "None." },
  { part: "ComboboxGroup", wraps: "Combobox.Group", props: "None." },
  { part: "ComboboxGroupLabel", wraps: "Combobox.GroupLabel", props: "None." },
  { part: "ComboboxCollection", wraps: "Combobox.Collection", props: "None." },
  { part: "ComboboxSeparator", wraps: "Combobox.Separator", props: "None." },
  { part: "useComboboxFilter", wraps: "Combobox.useFilter", props: "Hook re-export for custom filter functions." },
];

export default function ComboboxPage() {
  return (
    <DocsPage
      title="Combobox"
      description="Searchable select, single or multiple values. Built on Base UI Combobox."
      toc={Object.values(SECTIONS)}
    >
      <p className="text-muted-foreground">Type to filter the list; the value must be one of the items.</p>
      <ComponentShowcase
        slug="combobox"
        code={`
        "use client";

        import {
          Combobox,
          ComboboxContent,
          ComboboxEmpty,
          ComboboxInput,
          ComboboxItem,
          ComboboxList,
          Field,
          FieldLabel,
        } from "@/components";

        interface Fruit {
          label: string;
          value: string;
        }

        const fruits: Fruit[] = [
          { label: "Apple", value: "apple" },
          { label: "Apricot", value: "apricot" },
          { label: "Banana", value: "banana" },
          { label: "Blueberry", value: "blueberry" },
          { label: "Cherry", value: "cherry" },
          { label: "Grape", value: "grape" },
          { label: "Mango", value: "mango" },
          { label: "Orange", value: "orange" },
          { label: "Peach", value: "peach" },
          { label: "Pear", value: "pear" },
        ];

        export function ComboboxDemoExample() {
          return (
            <Field>
              <FieldLabel>Fruit</FieldLabel>
              <Combobox items={fruits}>
                <ComboboxInput placeholder="e.g. Apple" showClear />
                <ComboboxContent>
                  <ComboboxEmpty>No fruits found.</ComboboxEmpty>
                  <ComboboxList>
                    {(fruit: Fruit) => (
                      <ComboboxItem key={fruit.value} value={fruit}>
                        {fruit.label}
                      </ComboboxItem>
                    )}
                  </ComboboxList>
                </ComboboxContent>
              </Combobox>
            </Field>
          );
        }`}
      >
                <FormPreview>
                  <ComboboxDemoExample />
                </FormPreview>
      
      </ComponentShowcase>



      <DocsSection
        section={SECTIONS.anatomy}
        description="Use ComboboxInput for a single value, or ComboboxChips with ComboboxChipsInput for multiple values."
      >
        <CodeBlock
          code={`
<Combobox>
  <ComboboxInput />
  {/* or, for multiple: */}
  <ComboboxChips>
    <ComboboxValue>{(values) => <ComboboxChip />}</ComboboxValue>
    <ComboboxChipsInput />
  </ComboboxChips>

  <ComboboxContent>
    <ComboboxStatus />
    <ComboboxEmpty />
    <ComboboxList>
      <ComboboxItem />
      <ComboboxSeparator />
      <ComboboxGroup>
        <ComboboxGroupLabel />
        <ComboboxCollection>{(item) => <ComboboxItem />}</ComboboxCollection>
      </ComboboxGroup>
    </ComboboxList>
  </ComboboxContent>
</Combobox>

{/* Building your own input: */}
<ComboboxClear aria-label="Clear" />
<ComboboxTrigger aria-label="Show options" />`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.sizes} description="Input heights match Button and Input: sm, md (default) and lg.">
        <FormPreview>
          <ComboboxSizesExample />
        </FormPreview>
        <CodeBlock code={`
"use client";

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components";

const colors = ["Amber", "Blue", "Green", "Indigo", "Red", "Violet"];

export function ComboboxSizesExample() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      {(["sm", "md", "lg"] as const).map((size) => (
        <Combobox key={size} items={colors}>
          <ComboboxInput size={size} aria-label={\`Colour (\${size})\`} placeholder={size} />
          <ComboboxContent>
            <ComboboxEmpty>No colours found.</ComboboxEmpty>
            <ComboboxList>
              {(color: string) => (
                <ComboboxItem key={color} value={color}>
                  {color}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      ))}
    </div>
  );
}`} />
      </DocsSection>

      <DocsSection
        section={SECTIONS.multiple}
        description="Selected values become chips. Backspace in the empty input removes the last chip; Left Arrow moves focus onto the chips."
      >
        <FormPreview>
          <ComboboxMultipleExample />
        </FormPreview>
        <CodeBlock code={`
"use client";

import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
  Field,
  FieldLabel,
} from "@/components";

interface Language {
  id: string;
  label: string;
}

const languages: Language[] = [
  { id: "css", label: "CSS" },
  { id: "go", label: "Go" },
  { id: "js", label: "JavaScript" },
  { id: "py", label: "Python" },
  { id: "rs", label: "Rust" },
  { id: "swift", label: "Swift" },
  { id: "ts", label: "TypeScript" },
];

export function ComboboxMultipleExample() {
  return (
    <Field>
      <FieldLabel>Languages</FieldLabel>
      <Combobox items={languages} multiple defaultValue={[languages[6]]}>
        <ComboboxChips>
          <ComboboxValue>
            {(selected: Language[]) =>
              selected.map((language) => (
                <ComboboxChip
                  key={language.id}
                  aria-label={language.label}
                  removeLabel={\`Remove \${language.label}\`}
                >
                  {language.label}
                </ComboboxChip>
              ))
            }
          </ComboboxValue>
          <ComboboxChipsInput placeholder="Add a language" />
        </ComboboxChips>
        <ComboboxContent>
          <ComboboxEmpty>No languages found.</ComboboxEmpty>
          <ComboboxList>
            {(language: Language) => (
              <ComboboxItem key={language.id} value={language}>
                {language.label}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  );
}`} />
      </DocsSection>

      <DocsSection
        section={SECTIONS.groups}
        description="Pass groups as items, give each ComboboxGroup its own items, and render them with ComboboxCollection."
      >
        <FormPreview>
          <ComboboxGroupsExample />
        </FormPreview>
        <CodeBlock code={`
"use client";

import {
  Combobox,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxGroupLabel,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  Field,
  FieldLabel,
} from "@/components";

interface Produce {
  id: string;
  label: string;
}

interface ProduceGroup {
  value: string;
  items: Produce[];
}

const produce: ProduceGroup[] = [
  {
    value: "Fruits",
    items: [
      { id: "apple", label: "Apple" },
      { id: "banana", label: "Banana" },
      { id: "mango", label: "Mango" },
    ],
  },
  {
    value: "Vegetables",
    items: [
      { id: "carrot", label: "Carrot" },
      { id: "leek", label: "Leek" },
      { id: "spinach", label: "Spinach" },
    ],
  },
];

export function ComboboxGroupsExample() {
  return (
    <Field>
      <FieldLabel>Produce</FieldLabel>
      <Combobox items={produce}>
        <ComboboxInput placeholder="e.g. Mango" />
        <ComboboxContent>
          <ComboboxEmpty>No produce found.</ComboboxEmpty>
          <ComboboxList>
            {(group: ProduceGroup) => (
              <ComboboxGroup key={group.value} items={group.items}>
                <ComboboxGroupLabel>{group.value}</ComboboxGroupLabel>
                <ComboboxCollection>
                  {(item: Produce) => (
                    <ComboboxItem key={item.id} value={item}>
                      {item.label}
                    </ComboboxItem>
                  )}
                </ComboboxCollection>
              </ComboboxGroup>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  );
}`} />
      </DocsSection>

      <DocsSection section={SECTIONS.disabled}>
        <FormPreview>
          <Field disabled>
            <FieldLabel>Fruit</FieldLabel>
            <Combobox items={["Apple", "Banana"]} defaultValue="Apple" disabled>
              <ComboboxInput />
            </Combobox>
          </Field>
        </FormPreview>
        <CodeBlock code={`
<Field disabled>
  <FieldLabel>Fruit</FieldLabel>
  <Combobox items={["Apple", "Banana"]} defaultValue="Apple" disabled>
    <ComboboxInput />
  </Combobox>
</Field>`} />
      </DocsSection>

      <DocsSection section={SECTIONS.controlled} description="Pass value and onValueChange to own the selection.">
        <FormPreview>
          <ComboboxControlledExample />
        </FormPreview>
        <CodeBlock code={`
"use client";

import { useState } from "react";

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  Field,
  FieldDescription,
  FieldLabel,
} from "@/components";

const countries = ["Brazil", "Canada", "France", "India", "Japan", "Kenya", "Norway"];

export function ComboboxControlledExample() {
  const [country, setCountry] = useState<string | null>("Japan");

  return (
    <Field>
      <FieldLabel>Country</FieldLabel>
      <Combobox items={countries} value={country} onValueChange={setCountry}>
        <ComboboxInput placeholder="Search countries" showClear />
        <ComboboxContent>
          <ComboboxEmpty>No countries found.</ComboboxEmpty>
          <ComboboxList>
            {(item: string) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      <FieldDescription>Current value: {country ?? "none"}</FieldDescription>
    </Field>
  );
}`} />
      </DocsSection>

      <DocsSection section={SECTIONS.accessibility}>
        <ul className="flex list-disc flex-col gap-2 pl-5 text-muted-foreground">
          <li>
            Base UI implements the ARIA combobox pattern: Arrow keys move the highlight while focus
            stays in the input, Enter selects, Escape closes the popup.
          </li>
          <li>
            Label the input with a <code>FieldLabel</code> (a native label) or an{" "}
            <code>aria-label</code>. <code>ComboboxLabel</code> is only for the
            input-inside-popup pattern, where the trigger is the control.
          </li>
          <li>
            The trigger and clear buttons are icon-only; <code>ComboboxInput</code> names them
            with <code>triggerLabel</code> and <code>clearLabel</code>. Give each chip a{" "}
            <code>removeLabel</code> such as &quot;Remove TypeScript&quot;.
          </li>
          <li>
            <code>ComboboxEmpty</code> and <code>ComboboxStatus</code> are live regions: keep them
            mounted and change their children.
          </li>
          <li>Use Autocomplete instead when free text is a valid value.</li>
        </ul>
      </DocsSection>

      <DocsSection section={SECTIONS.api} description="All other props pass through to the Base UI part.">
        <ApiTable rows={API} />
        <p className="text-sm text-muted-foreground">
          See the{" "}
          <a
            href="https://base-ui.com/react/components/combobox"
            className="font-medium text-foreground underline underline-offset-4"
          >
            Base UI Combobox docs
          </a>{" "}
          for every prop, data attribute and CSS variable.
        </p>
      </DocsSection>

      <DocsSection
        section={SECTIONS.usage}
        description="ComboboxList takes a function child that renders each filtered item, so the list must live in a client component."
      >
        <CodeBlock
          code={`
"use client";

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components";

<Combobox items={fruits}>
  <ComboboxInput aria-label="Fruit" placeholder="e.g. Apple" />
  <ComboboxContent>
    <ComboboxEmpty>No fruits found.</ComboboxEmpty>
    <ComboboxList>
      {(fruit: Fruit) => (
        <ComboboxItem key={fruit.value} value={fruit}>
          {fruit.label}
        </ComboboxItem>
      )}
    </ComboboxList>
  </ComboboxContent>
</Combobox>`}
        />
      </DocsSection>
    </DocsPage>
  );
}

/** Our parts, the Base UI part each wraps, and the props we add on top. */
