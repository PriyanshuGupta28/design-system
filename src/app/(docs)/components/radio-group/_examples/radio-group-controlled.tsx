"use client";

import { useState } from "react";

import {
  Field,
  FieldDescription,
  FieldItem,
  FieldLabel,
  Fieldset,
  FieldsetLegend,
  RadioGroup,
  RadioGroupItem,
} from "@/components";

type Density = "compact" | "comfortable";

export function RadioGroupControlledExample() {
  const [density, setDensity] = useState<Density>("comfortable");

  return (
    <Field name="density">
      <Fieldset
        render={<RadioGroup<Density> value={density} onValueChange={setDensity} />}
      >
        <FieldsetLegend>Density</FieldsetLegend>
        <FieldItem>
          <FieldLabel>
            <RadioGroupItem<Density> value="compact" />
            Compact
          </FieldLabel>
        </FieldItem>
        <FieldItem>
          <FieldLabel>
            <RadioGroupItem<Density> value="comfortable" />
            Comfortable
          </FieldLabel>
        </FieldItem>
      </Fieldset>
      <FieldDescription>Selected: {density}</FieldDescription>
    </Field>
  );
}
