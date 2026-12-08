"use client";

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  OtpField,
  OtpFieldInput,
} from "@/components";

export default function Otp01() {
  return (
    <Field name="pin" className="w-fit">
      <FieldLabel>Door PIN</FieldLabel>
      <OtpField length={4} size="sm" mask>
        {Array.from({ length: 4 }, (_, i) => (
          <OtpFieldInput
            key={i}
            aria-label={i ? `Digit ${i + 1} of 4` : undefined}
          />
        ))}
      </OtpField>
      <FieldDescription>Four digits, hidden as you type.</FieldDescription>
      <FieldError />
    </Field>
  );
}
