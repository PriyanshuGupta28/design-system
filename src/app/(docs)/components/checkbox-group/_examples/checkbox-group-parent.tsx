"use client";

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
}
