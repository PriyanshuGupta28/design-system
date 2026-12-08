"use client";

import { useState } from "react";
import { Button } from "@/components";
import { ArrowRightIcon } from "lucide-react";

export default function Button02() {
  const [busy, setBusy] = useState(false);

  function submit() {
    setBusy(true);
    setTimeout(() => setBusy(false), 1800);
  }

  return (
    <div className="flex flex-col items-start gap-2">
      <Button
        loading={busy}
        onClick={submit}
        trailingIcon={<ArrowRightIcon aria-hidden="true" size={16} />}
      >
        {busy ? "Sending" : "Send invitation"}
      </Button>
      <p className="text-muted-foreground text-xs" aria-live="polite">
        {busy ? "Hang tight, this takes a moment." : "Press once to see the busy state."}
      </p>
    </div>
  );
}
