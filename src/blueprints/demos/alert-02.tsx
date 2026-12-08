"use client";

import { useState } from "react";

import { Badge, Button } from "@/components";
import { AlertTriangleIcon, CloseIcon } from "@/icons";

export default function Alert02() {
  const [open, setOpen] = useState(true);

  if (!open) {
    return (
      <Button onClick={() => setOpen(true)} variant="outline">
        Bring back the notice
      </Button>
    );
  }

  return (
    <div
      className="w-full max-w-lg rounded-lg border border-border bg-surface p-4 shadow-well"
      role="alert"
    >
      <div className="flex gap-3">
        <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-warning/20">
          <AlertTriangleIcon aria-hidden="true" className="size-4" />
        </span>
        <div className="min-w-0 grow space-y-3">
          <div className="space-y-1">
            <p className="flex items-center gap-2 font-medium text-sm">
              Storage almost full
              <Badge variant="warning">92%</Badge>
            </p>
            <p className="text-muted-foreground text-sm">
              Clear old exports or move to a bigger plan to keep uploads
              working.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button size="sm">See plans</Button>
            <Button onClick={() => setOpen(false)} size="sm" variant="ghost">
              Remind me later
            </Button>
          </div>
        </div>
        <Button
          aria-label="Dismiss notice"
          onClick={() => setOpen(false)}
          size="icon"
          variant="ghost"
        >
          <CloseIcon aria-hidden="true" className="size-4" />
        </Button>
      </div>
    </div>
  );
}
