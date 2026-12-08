"use client";

import { useState } from "react";

import {
  Button,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components";

export function CollapsibleControlledExample() {
  const [open, setOpen] = useState(false);

  return (
    <Collapsible
      open={open}
      onOpenChange={setOpen}
      className="mx-auto w-full max-w-sm gap-2"
    >
      <CollapsibleTrigger render={<Button variant="secondary" size="sm" />}>
        {open ? "Hide filters" : "Show filters"}
      </CollapsibleTrigger>
      <CollapsibleContent>
        <p className="text-sm text-muted-foreground">
          Filters are {open ? "visible" : "hidden"}.
        </p>
      </CollapsibleContent>
    </Collapsible>
  );
}
