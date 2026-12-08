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
    <Field className="w-full max-w-xs">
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
}
