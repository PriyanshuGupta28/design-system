"use client";

import { useState } from "react";

import { ToggleGroup, ToggleGroupItem } from "@/components";

export function ToggleGroupControlledExample() {
  const [view, setView] = useState<string[]>(["list"]);

  return (
    <div className="flex flex-col items-center gap-3">
      <ToggleGroup
        aria-label="View"
        value={view}
        onValueChange={(next) => {
          // Keep one item pressed: ignore attempts to unpress the current one.
          if (next.length > 0) setView(next);
        }}
      >
        <ToggleGroupItem value="list">List</ToggleGroupItem>
        <ToggleGroupItem value="grid">Grid</ToggleGroupItem>
        <ToggleGroupItem value="board">Board</ToggleGroupItem>
      </ToggleGroup>
      <p className="text-sm text-muted-foreground">Current view: {view.join(", ")}</p>
    </div>
  );
}
