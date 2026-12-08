"use client";

import { useState } from "react";

import {
  Field,
  FieldDescription,
  FieldLabel,
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from "@/components";

export function NumberFieldControlledExample() {
  const [value, setValue] = useState<number | null>(3);

  return (
    <Field>
      <FieldLabel>Nights</FieldLabel>
      <NumberField value={value} onValueChange={setValue} min={1} max={14}>
        <NumberFieldGroup>
          <NumberFieldDecrement />
          <NumberFieldInput />
          <NumberFieldIncrement />
        </NumberFieldGroup>
      </NumberField>
      <FieldDescription>
        {value === null ? "Enter a number of nights." : `Total: €${value * 90}`}
      </FieldDescription>
    </Field>
  );
}
