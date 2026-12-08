"use client";

import { useState } from "react";

import { Field, FieldDescription, FieldLabel, Switch } from "@/components";

export function SwitchControlledExample() {
  const [checked, setChecked] = useState(false);

  return (
    <Field>
      <FieldLabel>
        <Switch checked={checked} onCheckedChange={setChecked} />
        Airplane mode
      </FieldLabel>
      <FieldDescription>{checked ? "All radios are off." : "Radios are on."}</FieldDescription>
    </Field>
  );
}
