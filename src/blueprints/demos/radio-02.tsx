"use client";

import { useState } from "react";
import { RadioGroup, RadioGroupItem } from "@/components";

const densities = [
  { id: "compact", label: "Compact" },
  { id: "default", label: "Default" },
  { id: "roomy", label: "Roomy" },
];

export default function Radio02() {
  const [density, setDensity] = useState("default");

  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm font-medium" id="radio-02-label">
        Row density
      </p>
      <RadioGroup
        aria-labelledby="radio-02-label"
        className="flex flex-row gap-1 rounded-lg bg-muted p-1"
        onValueChange={(value) => setDensity(value as string)}
        value={density}
      >
        {densities.map((item) => (
          <label
            className="flex cursor-pointer items-center gap-2 rounded-md px-3 py-1.5 text-sm text-muted-foreground has-data-checked:bg-background has-data-checked:text-foreground has-data-checked:shadow-sm"
            key={item.id}
          >
            <RadioGroupItem className="sr-only" value={item.id} />
            {item.label}
          </label>
        ))}
      </RadioGroup>
    </div>
  );
}
