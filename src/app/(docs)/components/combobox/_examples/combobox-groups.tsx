"use client";

import {
  Combobox,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxGroupLabel,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  Field,
  FieldLabel,
} from "@/components";

interface Produce {
  id: string;
  label: string;
}

interface ProduceGroup {
  value: string;
  items: Produce[];
}

const produce: ProduceGroup[] = [
  {
    value: "Fruits",
    items: [
      { id: "apple", label: "Apple" },
      { id: "banana", label: "Banana" },
      { id: "mango", label: "Mango" },
    ],
  },
  {
    value: "Vegetables",
    items: [
      { id: "carrot", label: "Carrot" },
      { id: "leek", label: "Leek" },
      { id: "spinach", label: "Spinach" },
    ],
  },
];

export function ComboboxGroupsExample() {
  return (
    <Field className="w-full max-w-xs">
      <FieldLabel>Produce</FieldLabel>
      <Combobox items={produce}>
        <ComboboxInput placeholder="e.g. Mango" />
        <ComboboxContent>
          <ComboboxEmpty>No produce found.</ComboboxEmpty>
          <ComboboxList>
            {(group: ProduceGroup) => (
              <ComboboxGroup key={group.value} items={group.items}>
                <ComboboxGroupLabel>{group.value}</ComboboxGroupLabel>
                <ComboboxCollection>
                  {(item: Produce) => (
                    <ComboboxItem key={item.id} value={item}>
                      {item.label}
                    </ComboboxItem>
                  )}
                </ComboboxCollection>
              </ComboboxGroup>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  );
}
