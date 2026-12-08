"use client";

import { useState } from "react";

import { Checkbox, Field, FieldDescription, FieldLabel } from "@/components";

export function CheckboxControlledExample() {
  const [checked, setChecked] = useState(false);

  return (
    <Field>
      <FieldLabel>
        <Checkbox checked={checked} onCheckedChange={setChecked} />
        Remember me
      </FieldLabel>
      <FieldDescription>
        {checked ? "You stay signed in for 30 days." : "You sign out when you close the tab."}
      </FieldDescription>
    </Field>
  );
}
