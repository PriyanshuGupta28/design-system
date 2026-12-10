import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { CornerMarks } from "../home/marks";

/** The faint drafting grid behind a drawing, fading out toward the edges. */
export function SheetGrid({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 opacity-60", className)}
      style={{
        backgroundImage:
          "linear-gradient(to right, var(--ds-color-border) 1px, transparent 1px), linear-gradient(to bottom, var(--ds-color-border) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
        maskImage: "radial-gradient(ellipse at center, black 20%, transparent 78%)",
      }}
    />
  );
}

/**
 * A drawing sheet: a bordered, gridded panel with registration marks on its
 * corners and a figure label ("FIG. 02 · TOKENS") in the top-left, like the
 * title block of an engineering drawing.
 */
export function Sheet({
  label,
  children,
  className,
  bodyClassName,
}: {
  label?: string;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}) {
  return (
    <figure className={cn("relative flex flex-col rounded-xl border bg-background", className)}>
      <CornerMarks />
      <SheetGrid className="rounded-xl" />
      {label ? (
        <figcaption className="relative z-10 flex items-center justify-center gap-2 px-4 pt-3 font-mono text-[11px] tracking-wide text-muted-foreground uppercase">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-foreground" />
          {label}
        </figcaption>
      ) : null}
      <div className={cn("relative z-10 flex flex-1 flex-col", bodyClassName)}>{children}</div>
    </figure>
  );
}
