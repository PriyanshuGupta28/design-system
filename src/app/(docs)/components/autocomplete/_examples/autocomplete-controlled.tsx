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
    <Field className="w-full max-w-xs">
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
}
