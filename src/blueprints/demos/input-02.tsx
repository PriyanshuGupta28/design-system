"use client";

import { Field, FieldDescription, FieldError, FieldLabel, Input } from "@/components";

const TAKEN = ["lumen", "northwind", "fieldnote"];

export default function Input02() {
  return (
    <div className="w-full max-w-xs">
      <Field
        name="handle"
        validationMode="onChange"
        validate={(value) => {
          const handle = String(value ?? "").trim().toLowerCase();
          if (handle.length === 0) return null;
          if (handle.length < 3) return "Use at least three characters.";
          if (!/^[a-z0-9-]+$/.test(handle)) {
            return "Letters, digits and hyphens only.";
          }
          if (TAKEN.includes(handle)) return "That handle is already in use.";
          return null;
        }}
      >
        <FieldLabel>Team handle</FieldLabel>
        <Input autoComplete="off" placeholder="try: lumen" />
        <FieldDescription>Checked as you type. Try a taken name.</FieldDescription>
        <FieldError />
      </Field>
    </div>
  );
}
