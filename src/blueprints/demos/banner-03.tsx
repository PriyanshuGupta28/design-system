"use client";

import { useState } from "react";
import { Button } from "@/components";
import { CheckCircleIcon } from "@/icons";

export default function Banner03() {
  const [state, setState] = useState<"saved" | "undone" | "gone">("saved");

  if (state === "gone") return null;

  return (
    <div
      aria-live="polite"
      className="flex items-center gap-3 rounded-lg border border-border bg-muted px-4 py-2.5"
      role="status"
    >
      <CheckCircleIcon aria-hidden="true" className="size-5 shrink-0 text-success" />
      <p className="grow text-sm text-foreground">
        {state === "saved"
          ? "Your changes to Quarterly notes were saved."
          : "Changes reverted to the earlier version."}
      </p>
      {state === "saved" && (
        <Button onClick={() => setState("undone")} size="sm" variant="ghost">
          Undo
        </Button>
      )}
      <Button onClick={() => setState("gone")} size="sm" variant="ghost">
        Close
      </Button>
    </div>
  );
}
