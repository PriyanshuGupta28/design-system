"use client";

import { useState } from "react";

import { Toggle } from "@/components";

export function ToggleControlledExample() {
  const [pinned, setPinned] = useState(false);

  return (
    <div className="flex items-center gap-3">
      <Toggle variant="outline" pressed={pinned} onPressedChange={setPinned}>
        Pin note
      </Toggle>
      <p className="text-sm text-muted-foreground">
        The note is {pinned ? "pinned" : "not pinned"}.
      </p>
    </div>
  );
}
