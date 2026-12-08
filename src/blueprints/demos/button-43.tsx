"use client";

import {
  AlignCenterIcon,
  AlignJustifyIcon,
  AlignLeftIcon,
  AlignRightIcon,
} from "lucide-react";
import { useState } from "react";
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/blueprints/ui/toggle-group";

export default function Button43() {
  const [value, setValue] = useState<string>("center");

  return (
    <ToggleGroup
      className="inline-flex divide-x divide-background"
      onValueChange={(value) => {
        if (value) setValue(value);
      }}
      type="single"
      value={value}
    >
      <ToggleGroupItem
        aria-label="Flush left"
        className="bg-primary/80 text-primary-foreground hover:bg-primary hover:text-primary-foreground data-pressed:bg-primary data-pressed:text-primary-foreground"
        value="left"
      >
        <AlignLeftIcon aria-hidden="true" size={16} />
      </ToggleGroupItem>
      <ToggleGroupItem
        aria-label="Centred"
        className="bg-primary/80 text-primary-foreground hover:bg-primary hover:text-primary-foreground data-pressed:bg-primary data-pressed:text-primary-foreground"
        value="center"
      >
        <AlignCenterIcon aria-hidden="true" size={16} />
      </ToggleGroupItem>
      <ToggleGroupItem
        aria-label="Flush right"
        className="bg-primary/80 text-primary-foreground hover:bg-primary hover:text-primary-foreground data-pressed:bg-primary data-pressed:text-primary-foreground"
        value="right"
      >
        <AlignRightIcon aria-hidden="true" size={16} />
      </ToggleGroupItem>
      <ToggleGroupItem
        aria-label="Fully justified"
        className="bg-primary/80 text-primary-foreground hover:bg-primary hover:text-primary-foreground data-pressed:bg-primary data-pressed:text-primary-foreground"
        value="justify"
      >
        <AlignJustifyIcon aria-hidden="true" size={16} />
      </ToggleGroupItem>
    </ToggleGroup>
  );
}
