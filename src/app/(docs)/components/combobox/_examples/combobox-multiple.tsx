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
    <Field className="w-full max-w-sm">
      <FieldLabel>Languages</FieldLabel>
      <Combobox items={languages} multiple defaultValue={[languages[6]]}>
        <ComboboxChips>
          <ComboboxValue>
            {(selected: Language[]) =>
              selected.map((language) => (
                <ComboboxChip
                  key={language.id}
                  aria-label={language.label}
                  removeLabel={`Remove ${language.label}`}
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
}
