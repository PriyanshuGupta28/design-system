"use client";

import { useId, useState } from "react";
import { Checkbox } from "@/blueprints/ui/checkbox";
import { Label } from "@/blueprints/ui/label";

export default function Checkbox05() {
  const id = useId();
  const [checked, setChecked] = useState<boolean | "indeterminate">(
    "indeterminate",
  );

  return (
    <div className="flex items-center gap-2">
      <Checkbox checked={checked} id={id} onCheckedChange={setChecked} />
      <Label htmlFor={id}>Partly selected option</Label>
    </div>
  );
}
