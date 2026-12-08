"use client";

import { Field, FieldDescription, FieldError, FieldLabel, Input } from "@/components";

export function FieldValidateExample() {
  return (
    <Field
      name="username"
      validationMode="onChange"
      validate={(value) =>
        typeof value === "string" && value.length < 3
          ? "Use at least 3 characters."
          : null
      }
    >
      <FieldLabel>Username</FieldLabel>
      <Input placeholder="ada" />
      <FieldDescription>Validated as you type.</FieldDescription>
      <FieldError />
    </Field>
  );
}
