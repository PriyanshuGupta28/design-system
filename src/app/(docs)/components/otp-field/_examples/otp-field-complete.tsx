"use client";

import { useState } from "react";

import { Field, FieldDescription, FieldLabel, OtpField, OtpFieldInput } from "@/components";

export function OtpFieldCompleteExample() {
  const [code, setCode] = useState<string | null>(null);

  return (
    <Field name="pin">
      <FieldLabel>PIN</FieldLabel>
      <OtpField
        length={4}
        onValueChange={() => setCode(null)}
        onValueComplete={(value) => setCode(value)}
      >
        {Array.from({ length: 4 }, (_, i) => (
          <OtpFieldInput key={i} aria-label={i ? `Character ${i + 1} of 4` : undefined} />
        ))}
      </OtpField>
      <FieldDescription role="status">
        {code ? `Verifying ${code}…` : "Enter all four digits."}
      </FieldDescription>
    </Field>
  );
}
