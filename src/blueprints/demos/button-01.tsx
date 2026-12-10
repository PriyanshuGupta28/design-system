"use client";

import { useState } from "react";
import { Button, Badge } from "@/components";
import { CheckIcon } from "@/icons";

export default function Button01() {
  const [saved, setSaved] = useState(false);
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 rounded-lg border border-border bg-surface p-3 shadow-well">
      <Button
        aria-pressed={saved}
        leadingIcon={saved ? <CheckIcon aria-hidden="true" /> : undefined}
        onClick={() => setSaved((v) => !v)}
        size="sm"
        variant={saved ? "secondary" : "primary"}
      >
        {saved ? "Saved" : "Save draft"}
      </Button>
      <Button size="sm" variant="ghost">
        Discard
      </Button>
      <Badge variant={saved ? "success" : "secondary"}>
        {saved ? "Up to date" : "Unsaved changes"}
      </Badge>
    </div>
  );
}
