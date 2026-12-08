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
    <Field className="w-full max-w-xs">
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
}
