"use client";

import { useState } from "react";
import { Badge, Button } from "@/components";
import { CloseIcon } from "@/icons";

export default function Banner01() {
  const [open, setOpen] = useState(true);

  if (!open) return null;

  return (
    <div
      className="flex flex-wrap items-center gap-3 rounded-lg border border-border bg-surface px-4 py-3 shadow-well"
      role="region"
      aria-label="Product announcement"
    >
      <Badge variant="secondary">Beta</Badge>
      <p className="min-w-40 grow basis-40 text-sm text-foreground">
        Shared boards are rolling out to a few workspaces this week.
      </p>
      <Button size="sm" variant="outline">
        Join the list
      </Button>
      <Button
        aria-label="Dismiss announcement"
        onClick={() => setOpen(false)}
        size="icon"
        variant="ghost"
        className="size-8"
      >
        <CloseIcon aria-hidden="true" className="size-4 opacity-60" />
      </Button>
    </div>
  );
}
