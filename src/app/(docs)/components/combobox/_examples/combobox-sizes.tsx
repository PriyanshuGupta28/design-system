"use client";

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components";

const colors = ["Amber", "Blue", "Green", "Indigo", "Red", "Violet"];

export function ComboboxSizesExample() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      {(["sm", "md", "lg"] as const).map((size) => (
        <Combobox key={size} items={colors}>
          <ComboboxInput size={size} aria-label={`Colour (${size})`} placeholder={size} />
          <ComboboxContent>
            <ComboboxEmpty>No colours found.</ComboboxEmpty>
            <ComboboxList>
              {(color: string) => (
                <ComboboxItem key={color} value={color}>
                  {color}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      ))}
    </div>
  );
}
