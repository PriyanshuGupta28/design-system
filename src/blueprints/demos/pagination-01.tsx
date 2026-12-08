"use client";

import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components";

export default function Pagination01() {
  const total = 12;
  const [page, setPage] = useState(1);

  return (
    <nav aria-label="Compact pagination" className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface p-1">
      <Button
        aria-label="Earlier page"
        disabled={page === 1}
        onClick={() => setPage((p) => p - 1)}
        size="sm"
        variant="ghost"
      >
        <ChevronLeftIcon aria-hidden="true" size={16} />
      </Button>
      <p aria-live="polite" className="min-w-16 text-center text-muted-foreground text-sm tabular-nums">
        <span className="text-foreground">{page}</span> / {total}
      </p>
      <Button
        aria-label="Later page"
        disabled={page === total}
        onClick={() => setPage((p) => p + 1)}
        size="sm"
        variant="ghost"
      >
        <ChevronRightIcon aria-hidden="true" size={16} />
      </Button>
    </nav>
  );
}
