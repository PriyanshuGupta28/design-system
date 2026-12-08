"use client";

import { useState } from "react";

import {
  Field,
  FieldDescription,
  FieldLabel,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components";

const themes = [
  { label: "System", value: "system" },
  { label: "Light", value: "light" },
  { label: "Dark", value: "dark" },
];

export function SelectControlledExample() {
  const [theme, setTheme] = useState<string | null>("system");

  return (
    <Field className="w-full max-w-xs">
      <FieldLabel nativeLabel={false} render={<div />}>
        Theme
      </FieldLabel>
      <Select items={themes} value={theme} onValueChange={setTheme}>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {themes.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <FieldDescription>Current value: {theme ?? "none"}</FieldDescription>
    </Field>
  );
}
