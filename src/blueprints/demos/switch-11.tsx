"use client";

import { useId, useState } from "react";
import { Label } from "@/blueprints/ui/label";
import { Switch } from "@/blueprints/ui/switch";

export default function Switch11() {
  const id = useId();
  const [checked, setChecked] = useState<boolean>(true);

  return (
    <div className="inline-flex items-center gap-2">
      <Switch
        aria-label="Power toggle"
        checked={checked}
        id={id}
        onCheckedChange={setChecked}
      />
      <Label className="font-medium text-sm" htmlFor={id}>
        {checked ? "Active" : "Idle"}
      </Label>
    </div>
  );
}
