"use client";

import { MoonIcon, SunIcon } from "lucide-react";
import { useId, useState } from "react";
import { Label } from "@/blueprints/ui/label";
import { Switch } from "@/blueprints/ui/switch";

export default function Switch13() {
  const id = useId();
  const [checked, setChecked] = useState<boolean>(true);

  return (
    <div className="inline-flex items-center gap-2">
      <Switch
        aria-label="Appearance toggle"
        checked={checked}
        id={id}
        onCheckedChange={setChecked}
      />
      <Label htmlFor={id}>
        <span className="sr-only">Appearance toggle</span>
        {checked ? (
          <SunIcon aria-hidden="true" size={16} />
        ) : (
          <MoonIcon aria-hidden="true" size={16} />
        )}
      </Label>
    </div>
  );
}
