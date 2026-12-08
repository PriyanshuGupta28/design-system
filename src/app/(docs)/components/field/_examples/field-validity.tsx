"use client";

import { Field, FieldDescription, FieldLabel, FieldValidity, Input } from "@/components";

export function FieldValidityExample() {
  return (
    <Field name="website" validationMode="onChange">
      <FieldLabel>Website</FieldLabel>
      <Input type="url" required placeholder="https://example.com" />
      <FieldValidity>
        {(state) => (
          <FieldDescription>
            {state.validity.valid
              ? "Looks good."
              : "Enter a full URL, including https://."}
          </FieldDescription>
        )}
      </FieldValidity>
    </Field>
  );
}
