"use client";

import { useState } from "react";

import { Field, FieldDescription, FieldLabel, Input } from "@/components";

export function InputControlledExample() {
  const [value, setValue] = useState("");

  return (
    <Field>
      <FieldLabel>Display name</FieldLabel>
      <Input value={value} onValueChange={setValue} maxLength={20} />
      <FieldDescription>{value.length}/20 characters</FieldDescription>
    </Field>
  );
}
