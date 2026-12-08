import type { Metadata } from "next";

import {
  Field,
  FieldLabel,
  Select,
  SelectContent,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components";

import { ApiTable, type ApiRow } from "../../../_components/docs/api-table";
import { CodeBlock } from "../../../_components/docs/code-block";
import type { TocItem } from "../../../_components/docs/docs.types";
import { ComponentShowcase } from "../../../_components/docs/component-showcase";
import { DocsPage } from "../../../_components/docs/docs-page";
import { DocsSection } from "../../../_components/docs/docs-section";
import { FormPreview } from "../../../_components/docs/form-preview";

import { SelectControlledExample } from "./_examples/select-controlled";
import { SelectMultipleExample } from "./_examples/select-multiple";

export const metadata: Metadata = {
  title: "Select",
  description: "Picks one option from a list in a popup.",
};

const SECTIONS = {
  anatomy: { id: "anatomy", title: "Anatomy" },
  sizes: { id: "sizes", title: "Sizes" },
  groups: { id: "groups", title: "Groups" },
  positioning: { id: "positioning", title: "Positioning" },
  disabled: { id: "disabled", title: "Disabled" },
  multiple: { id: "multiple", title: "Multiple selection" },
  controlled: { id: "controlled", title: "Controlled" },
  accessibility: { id: "accessibility", title: "Accessibility" },
  api: { id: "api", title: "API" },
  usage: { id: "usage", title: "Usage" },
} as const satisfies Record<string, TocItem>;

const fruits = [
  { label: "Apple", value: "apple" },
  { label: "Banana", value: "banana" },
  { label: "Cherry", value: "cherry" },
  { label: "Grape", value: "grape" },
  { label: "Mango", value: "mango" },
];

const produce = [
  { label: "Apple", value: "apple" },
  { label: "Banana", value: "banana" },
  { label: "Carrot", value: "carrot" },
  { label: "Spinach", value: "spinach" },
];

const API: readonly ApiRow[] = [
  { part: "Select", wraps: "Select.Root", props: "None. Generic over the value and multiple." },
  { part: "SelectLabel", wraps: "Select.Label", props: "None." },
  { part: "SelectTrigger", wraps: "Select.Trigger + Select.Icon", props: "size: sm | md | lg (default md). Adds the chevron icon." },
  { part: "SelectValue", wraps: "Select.Value", props: "None." },
  {
    part: "SelectContent",
    wraps: "Select.Portal + Positioner + Popup + ScrollUpArrow + List + ScrollDownArrow",
    props: "side, align, sideOffset (default 4), alignOffset, alignItemWithTrigger, collisionPadding are forwarded to the Positioner.",
  },
  { part: "SelectItem", wraps: "Select.Item + ItemText + ItemIndicator", props: "None. Children become the item text; a check mark shows when selected." },
  { part: "SelectGroup", wraps: "Select.Group", props: "None." },
  { part: "SelectGroupLabel", wraps: "Select.GroupLabel", props: "None." },
  { part: "SelectSeparator", wraps: "Select.Separator", props: "None." },
];

export default function SelectPage() {
  return (
    <DocsPage
      title="Select"
      description="Picks one option from a list in a popup. Built on Base UI Select."
      toc={Object.values(SECTIONS)}
    >
      <ComponentShowcase
        slug="select"
        code={`
        const fruits = [
          { label: "Apple", value: "apple" },
          { label: "Banana", value: "banana" },
          { label: "Cherry", value: "cherry" },
          { label: "Grape", value: "grape" },
          { label: "Mango", value: "mango" },
        ];

        <Field>
          <FieldLabel nativeLabel={false} render={<div />}>
            Fruit
          </FieldLabel>
          <Select items={fruits}>
            <SelectTrigger>
              <SelectValue placeholder="Pick a fruit" />
            </SelectTrigger>
            <SelectContent>
              {fruits.map((fruit) => (
                <SelectItem key={fruit.value} value={fruit.value}>
                  {fruit.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>`}
      >
                <FormPreview>
                  <Field>
                    <FieldLabel nativeLabel={false} render={<div />}>
                      Fruit
                    </FieldLabel>
                    <Select items={fruits}>
                      <SelectTrigger>
                        <SelectValue placeholder="Pick a fruit" />
                      </SelectTrigger>
                      <SelectContent>
                        {fruits.map((fruit) => (
                          <SelectItem key={fruit.value} value={fruit.value}>
                            {fruit.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </Field>
                </FormPreview>
      
      </ComponentShowcase>



      <DocsSection
        section={SECTIONS.anatomy}
        description="SelectContent hides the portal, positioner, popup, list and scroll arrows."
      >
        <CodeBlock
          code={`
<Select>
  <SelectLabel />
  <SelectTrigger>
    <SelectValue />
  </SelectTrigger>
  <SelectContent>
    <SelectItem />
    <SelectSeparator />
    <SelectGroup>
      <SelectGroupLabel />
      <SelectItem />
    </SelectGroup>
  </SelectContent>
</Select>`}
        />
      </DocsSection>

      <DocsSection
        section={SECTIONS.sizes}
        description="Trigger heights match Button and Input: sm, md (default) and lg."
      >
        <FormPreview>
          {(["sm", "md", "lg"] as const).map((size) => (
            <Field key={size}>
              <FieldLabel>{{ sm: "Small", md: "Medium", lg: "Large" }[size]}</FieldLabel>
              <Select items={fruits} defaultValue="apple">
                <SelectTrigger size={size}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {fruits.map((fruit) => (
                    <SelectItem key={fruit.value} value={fruit.value}>
                      {fruit.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
          ))}
        </FormPreview>
        <CodeBlock code={`
{(["sm", "md", "lg"] as const).map((size) => (
  <Select key={size} items={fruits} defaultValue="apple">
    <SelectTrigger size={size} aria-label={\`Fruit (\${size})\`}>
      <SelectValue />
    </SelectTrigger>
    <SelectContent>
      {fruits.map((fruit) => (
        <SelectItem key={fruit.value} value={fruit.value}>
          {fruit.label}
        </SelectItem>
      ))}
    </SelectContent>
  </Select>
))}`} />
      </DocsSection>

      <DocsSection section={SECTIONS.groups}>
        <FormPreview>
          <Field>
            <FieldLabel nativeLabel={false} render={<div />}>
              Produce
            </FieldLabel>
            <Select items={produce}>
              <SelectTrigger>
                <SelectValue placeholder="Pick produce" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectGroupLabel>Fruits</SelectGroupLabel>
                  <SelectItem value="apple">Apple</SelectItem>
                  <SelectItem value="banana">Banana</SelectItem>
                </SelectGroup>
                <SelectSeparator />
                <SelectGroup>
                  <SelectGroupLabel>Vegetables</SelectGroupLabel>
                  <SelectItem value="carrot">Carrot</SelectItem>
                  <SelectItem value="spinach">Spinach</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </Field>
        </FormPreview>
        <CodeBlock code={`
const produce = [
  { label: "Apple", value: "apple" },
  { label: "Banana", value: "banana" },
  { label: "Carrot", value: "carrot" },
  { label: "Spinach", value: "spinach" },
];

<Field>
  <FieldLabel nativeLabel={false} render={<div />}>
    Produce
  </FieldLabel>
  <Select items={produce}>
    <SelectTrigger>
      <SelectValue placeholder="Pick produce" />
    </SelectTrigger>
    <SelectContent>
      <SelectGroup>
        <SelectGroupLabel>Fruits</SelectGroupLabel>
        <SelectItem value="apple">Apple</SelectItem>
        <SelectItem value="banana">Banana</SelectItem>
      </SelectGroup>
      <SelectSeparator />
      <SelectGroup>
        <SelectGroupLabel>Vegetables</SelectGroupLabel>
        <SelectItem value="carrot">Carrot</SelectItem>
        <SelectItem value="spinach">Spinach</SelectItem>
      </SelectGroup>
    </SelectContent>
  </Select>
</Field>`} />
      </DocsSection>

      <DocsSection
        section={SECTIONS.positioning}
        description="By default the popup overlaps the trigger so the selected item lines up with the value (mouse only). Set alignItemWithTrigger={false} to open it below like other popups."
      >
        <FormPreview>
          <Field>
            <FieldLabel nativeLabel={false} render={<div />}>
              Fruit
            </FieldLabel>
            <Select items={fruits} defaultValue="cherry">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent alignItemWithTrigger={false} side="bottom" align="start">
                {fruits.map((fruit) => (
                  <SelectItem key={fruit.value} value={fruit.value}>
                    {fruit.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
        </FormPreview>
        <CodeBlock code={`
<Field>
  <FieldLabel nativeLabel={false} render={<div />}>
    Fruit
  </FieldLabel>
  <Select items={fruits} defaultValue="cherry">
    <SelectTrigger>
      <SelectValue />
    </SelectTrigger>
    <SelectContent alignItemWithTrigger={false} side="bottom" align="start">
      {fruits.map((fruit) => (
        <SelectItem key={fruit.value} value={fruit.value}>
          {fruit.label}
        </SelectItem>
      ))}
    </SelectContent>
  </Select>
</Field>`} />
      </DocsSection>

      <DocsSection
        section={SECTIONS.disabled}
        description="Disable the whole select on the root, or single options on SelectItem."
      >
        <FormPreview>
          <Select items={fruits} defaultValue="apple" disabled>
            <SelectTrigger aria-label="Fruit (disabled)">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="apple">Apple</SelectItem>
            </SelectContent>
          </Select>
          <Select items={fruits}>
            <SelectTrigger aria-label="Fruit (one option disabled)">
              <SelectValue placeholder="Pick a fruit" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="apple">Apple</SelectItem>
              <SelectItem value="banana" disabled>
                Banana (sold out)
              </SelectItem>
              <SelectItem value="cherry">Cherry</SelectItem>
            </SelectContent>
          </Select>
        </FormPreview>
        <CodeBlock code={`
<Select items={fruits} defaultValue="apple" disabled>
  <SelectTrigger aria-label="Fruit (disabled)">
    <SelectValue />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="apple">Apple</SelectItem>
  </SelectContent>
</Select>
<Select items={fruits}>
  <SelectTrigger aria-label="Fruit (one option disabled)">
    <SelectValue placeholder="Pick a fruit" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="apple">Apple</SelectItem>
    <SelectItem value="banana" disabled>
      Banana (sold out)
    </SelectItem>
    <SelectItem value="cherry">Cherry</SelectItem>
  </SelectContent>
</Select>`} />
      </DocsSection>

      <DocsSection
        section={SECTIONS.multiple}
        description="With multiple, the value is an array and the popup stays open while picking. Format the trigger text with a function child on SelectValue."
      >
        <FormPreview>
          <SelectMultipleExample />
        </FormPreview>
        <CodeBlock code={`
"use client";

import {
  Field,
  FieldLabel,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components";

const toppings = [
  { label: "Cheese", value: "cheese" },
  { label: "Mushrooms", value: "mushrooms" },
  { label: "Olives", value: "olives" },
  { label: "Peppers", value: "peppers" },
];

function formatToppings(values: string[]) {
  if (values.length === 0) return "No toppings";
  if (values.length === 1) {
    return toppings.find((topping) => topping.value === values[0])?.label;
  }
  return \`\${values.length} toppings\`;
}

export function SelectMultipleExample() {
  return (
    <Field>
      <FieldLabel nativeLabel={false} render={<div />}>
        Toppings
      </FieldLabel>
      <Select items={toppings} multiple defaultValue={["cheese", "olives"]}>
        <SelectTrigger>
          <SelectValue>{formatToppings}</SelectValue>
        </SelectTrigger>
        <SelectContent alignItemWithTrigger={false}>
          {toppings.map((topping) => (
            <SelectItem key={topping.value} value={topping.value}>
              {topping.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Field>
  );
}`} />
      </DocsSection>

      <DocsSection
        section={SECTIONS.controlled}
        description="Pass value and onValueChange to own the state."
      >
        <FormPreview>
          <SelectControlledExample />
        </FormPreview>
        <CodeBlock code={`
"use client";

import { useState } from "react";

import {
  Field,
  FieldDescription,
  FieldLabel,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components";

const themes = [
  { label: "System", value: "system" },
  { label: "Light", value: "light" },
  { label: "Dark", value: "dark" },
];

export function SelectControlledExample() {
  const [theme, setTheme] = useState<string | null>("system");

  return (
    <Field>
      <FieldLabel nativeLabel={false} render={<div />}>
        Theme
      </FieldLabel>
      <Select items={themes} value={theme} onValueChange={setTheme}>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {themes.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <FieldDescription>Current value: {theme ?? "none"}</FieldDescription>
    </Field>
  );
}`} />
      </DocsSection>

      <DocsSection section={SECTIONS.accessibility}>
        <ul className="flex list-disc flex-col gap-2 pl-5 text-muted-foreground">
          <li>
            Base UI renders a listbox pattern: Arrow keys move the highlight, Enter or Space
            selects, Escape closes, and typing jumps to matching items.
          </li>
          <li>Focus returns to the trigger when the popup closes.</li>
          <li>
            Give every select an accessible name: a <code>FieldLabel</code> (with{" "}
            <code>nativeLabel={"{false}"}</code> and <code>render={"{<div />}"}</code>, since the
            trigger is a button), a <code>SelectLabel</code>, or an <code>aria-label</code> on{" "}
            <code>SelectTrigger</code>.
          </li>
          <li>
            Inside a <code>Field</code>, the select picks up validation state and exposes{" "}
            <code>data-invalid</code>, which turns the border to the <code>danger</code> token.
          </li>
          <li>Prefer Combobox when the list is long enough to need filtering.</li>
        </ul>
      </DocsSection>

      <DocsSection
        section={SECTIONS.api}
        description="All other props pass through to the Base UI part."
      >
        <ApiTable rows={API} />
        <p className="text-sm text-muted-foreground">
          See the{" "}
          <a
            href="https://base-ui.com/react/components/select"
            className="font-medium text-foreground underline underline-offset-4"
          >
            Base UI Select docs
          </a>{" "}
          for every prop, data attribute and CSS variable.
        </p>
      </DocsSection>

      <DocsSection
        section={SECTIONS.usage}
        description="Pass items to the root so SelectValue shows the label of the selected value, not the raw value."
      >
        <CodeBlock
          code={`
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components";

<Select items={fruits} defaultValue="apple">
  <SelectTrigger aria-label="Fruit">
    <SelectValue />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="apple">Apple</SelectItem>
    <SelectItem value="banana">Banana</SelectItem>
  </SelectContent>
</Select>`}
        />
      </DocsSection>
    </DocsPage>
  );
}

/** Our parts, the Base UI part each wraps, and the props we add on top. */
