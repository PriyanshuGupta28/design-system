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
    <Field className="w-full max-w-xs">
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
}
