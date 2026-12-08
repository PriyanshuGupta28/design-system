"use client";

import { useEffect, useState } from "react";

import { Button } from "@/components";

const VARIANTS = ["primary", "secondary", "outline", "ghost", "danger"] as const;

/** The real Button, stepping through its typed variants while the prop that sets it is shown. */
export function VariantCycler() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % VARIANTS.length), 1700);
    return () => window.clearInterval(timer);
  }, []);

  const variant = VARIANTS[index] ?? "primary";

  return (
    <div className="flex flex-col items-center gap-5">
      <Button variant={variant} tabIndex={-1}>
        Button
      </Button>
      <p className="font-mono text-xs text-muted-foreground">
        {"<Button variant="}
        <span key={variant} className="text-foreground">
          &quot;{variant}&quot;
        </span>
        {" />"}
      </p>
    </div>
  );
}
