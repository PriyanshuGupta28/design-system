"use client";

import { useState } from "react";
import {
  Button,
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  OtpField,
  OtpFieldInput,
} from "@/components";

const EXPECTED = "482910";

export default function Otp03() {
  const [value, setValue] = useState("");
  const [wrong, setWrong] = useState(false);

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Field name="check" invalid={wrong}>
        <FieldLabel>Confirmation code</FieldLabel>
        <OtpField
          length={6}
          value={value}
          onValueChange={(next) => {
            setValue(next);
            setWrong(false);
          }}
          onValueComplete={(next) => setWrong(next !== EXPECTED)}
        >
          {Array.from({ length: 6 }, (_, i) => (
            <OtpFieldInput
              key={i}
              aria-label={i ? `Digit ${i + 1} of 6` : undefined}
            />
          ))}
        </OtpField>
        <FieldDescription>Try 482910 to see it pass.</FieldDescription>
        {wrong && (
          <p role="alert" className="text-sm text-danger">
            That code does not match. Check it and try again.
          </p>
        )}
        <FieldError />
      </Field>
      <div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            setValue("");
            setWrong(false);
          }}
        >
          Clear
        </Button>
      </div>
    </div>
  );
}
