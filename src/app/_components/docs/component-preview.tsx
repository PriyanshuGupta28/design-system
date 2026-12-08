import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { CornerMarks } from "../home/marks";

interface ComponentPreviewProps {
  children: ReactNode;
  /** Layout overrides, e.g. `flex-col items-stretch` for form examples. */
  className?: string;
}

/**
 * Stage for live component examples: a faint drawing grid that fades toward
 * the edges, with registration marks on the corners.
 */
export function ComponentPreview({ children, className }: ComponentPreviewProps) {
  return (
    <div
      className={cn(
        "relative isolate flex min-h-52 flex-wrap items-center justify-center gap-3 rounded-lg border bg-surface p-8 md:p-12",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--ds-color-border) 1px, transparent 1px), linear-gradient(to bottom, var(--ds-color-border) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          maskImage: "radial-gradient(ellipse at center, black 10%, transparent 75%)",
        }}
      />
      <CornerMarks />
      {children}
    </div>
  );
}
