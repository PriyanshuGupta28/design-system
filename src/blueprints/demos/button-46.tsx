"use client";

import { useState } from "react";
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/blueprints/ui/toggle-group";

export default function Button46() {
  const [value, setValue] = useState<string>("left");

  return (
    <ToggleGroup
      onValueChange={(value) => {
        if (value) setValue(value);
      }}
      type="single"
      value={value}
      variant="outline"
    >
      <ToggleGroupItem className="flex-1" value="left">
        Start
      </ToggleGroupItem>
      <ToggleGroupItem className="flex-1" value="center">
        Middle
      </ToggleGroupItem>
      <ToggleGroupItem className="flex-1" value="right">
        End
      </ToggleGroupItem>
    </ToggleGroup>
  );
}
