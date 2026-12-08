"use client";

import { useState } from "react";
import { Badge, Button } from "@/components";

export default function Pagination03() {
  const total = 48;
  const step = 12;
  const [shown, setShown] = useState(step);
  const done = shown >= total;

  return (
    <div className="w-full max-w-sm space-y-3 rounded-lg border border-border bg-surface p-4">
      <div className="flex items-center justify-between text-sm">
        <p aria-live="polite" className="text-muted-foreground">
          Showing <span className="text-foreground tabular-nums">{shown}</span> of{" "}
          <span className="text-foreground tabular-nums">{total}</span> entries
        </p>
        {done ? <Badge variant="success">All loaded</Badge> : null}
      </div>
      <div
        aria-label="Entries loaded"
        aria-valuemax={total}
        aria-valuemin={0}
        aria-valuenow={shown}
        className="h-1.5 overflow-hidden rounded-full bg-muted"
        role="progressbar"
      >
        <div className="h-full rounded-full bg-foreground transition-[width]" style={{ width: `${(shown / total) * 100}%` }} />
      </div>
      <Button
        className="w-full"
        disabled={done}
        onClick={() => setShown((s) => Math.min(total, s + step))}
        variant="outline"
      >
        {done ? "Nothing more to show" : `Reveal ${Math.min(step, total - shown)} more`}
      </Button>
    </div>
  );
}
