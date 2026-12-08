"use client";

import { useState } from "react";
import { Badge, Checkbox, CheckboxGroup } from "@/components";

const tiles = [
  { label: "Dark theme", value: "dark" },
  { label: "Compact rows", value: "compact" },
  { label: "Keyboard hints", value: "hints" },
  { badge: "Soon", disabled: true, label: "Offline mode", value: "offline" },
];

export default function Checkbox03() {
  const [value, setValue] = useState<string[]>(["compact"]);

  return (
    <div className="space-y-2">
      <p className="font-medium text-foreground text-sm" id="tile-legend">
        Workspace extras
      </p>
      <CheckboxGroup
        aria-labelledby="tile-legend"
        className="grid grid-cols-2 gap-2"
        onValueChange={setValue}
        value={value}
      >
        {tiles.map((tile) => (
          <label
            className="flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2.5 text-sm shadow-well has-data-checked:border-foreground/40 has-data-disabled:opacity-60"
            key={tile.value}
          >
            <Checkbox disabled={tile.disabled} value={tile.value} />
            <span className="flex-1 text-foreground">{tile.label}</span>
            {tile.badge ? <Badge variant="outline">{tile.badge}</Badge> : null}
          </label>
        ))}
      </CheckboxGroup>
    </div>
  );
}
