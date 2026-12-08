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
    <Field className="w-full max-w-xs">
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
}
