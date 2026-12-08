"use client";

import { useState } from "react";
import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Field,
  FieldLabel,
  OtpField,
  OtpFieldInput,
  OtpFieldSeparator,
} from "@/components";

export default function Otp02() {
  const [code, setCode] = useState("");
  const [done, setDone] = useState(false);

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Check your inbox</CardTitle>
        <CardDescription>
          We sent a six-character code to maren@fieldnote.example.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <Field name="code">
          <FieldLabel>Access code</FieldLabel>
          <OtpField
            length={6}
            validationType="alphanumeric"
            value={code}
            onValueChange={(next) => {
              setCode(next);
              setDone(false);
            }}
            onValueComplete={() => setDone(true)}
          >
            {Array.from({ length: 6 }, (_, i) => (
              <span key={i} className="contents">
                {i === 3 && <OtpFieldSeparator />}
                <OtpFieldInput
                  aria-label={i ? `Character ${i + 1} of 6` : undefined}
                  className="size-9"
                />
              </span>
            ))}
          </OtpField>
        </Field>
        <div aria-live="polite" className="min-h-6">
          {done ? (
            <Badge variant="success">Code accepted</Badge>
          ) : (
            <span className="text-sm text-muted-foreground">
              {code.length} of 6 entered
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
