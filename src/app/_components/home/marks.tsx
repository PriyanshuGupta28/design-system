import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export type MarkKind = "plus" | "x" | "star";

const PATHS: Record<MarkKind, string> = {
  plus: "M6.5 0v13M0 6.5h13",
  x: "M1.5 1.5l10 10M11.5 1.5l-10 10",
  star: "M6.5 0v13M0 6.5h13M2 2l9 9M11 2l-9 9",
};

/** A registration mark, as drawn in the margins of an engineering sheet. */
export function Mark({ kind = "plus", className }: { kind?: MarkKind; className?: string }) {
  return (
    <svg
      viewBox="0 0 13 13"
      width="13"
      height="13"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      aria-hidden="true"
      focusable="false"
      className={cn("text-muted-foreground", className)}
    >
      <path d={PATHS[kind]} />
    </svg>
  );
}

const CORNERS = [
  "top-0 left-0 -translate-x-1/2 -translate-y-1/2",
  "top-0 right-0 translate-x-1/2 -translate-y-1/2",
  "bottom-0 left-0 -translate-x-1/2 translate-y-1/2",
  "bottom-0 right-0 translate-x-1/2 translate-y-1/2",
] as const;

/** Marks centred on the four corners of the nearest positioned ancestor. */
export function CornerMarks({
  kinds = ["plus", "plus", "plus", "plus"],
  className,
}: {
  kinds?: readonly [MarkKind, MarkKind, MarkKind, MarkKind];
  className?: string;
}) {
  return (
    <>
      {CORNERS.map((position, i) => (
        <Mark
          key={position}
          kind={kinds[i]}
          className={cn("pointer-events-none absolute z-10 bg-background", position, className)}
        />
      ))}
    </>
  );
}

/**
 * A full-width band of the page, between the two vertical rails. A hairline
 * closes it, with plus marks where that line meets the rails.
 */
export function Section({
  children,
  className,
  marks = true,
  ...props
}: {
  children: ReactNode;
  className?: string;
  marks?: boolean;
} & React.ComponentPropsWithoutRef<"section">) {
  return (
    <section className={cn("relative isolate border-b border-border", className)} {...props}>
      {children}
      {marks ? (
        <>
          <Mark kind="plus" className="absolute bottom-0 left-0 z-10 -translate-x-1/2 translate-y-1/2 bg-background" />
          <Mark kind="plus" className="absolute right-0 bottom-0 z-10 translate-x-1/2 translate-y-1/2 bg-background" />
        </>
      ) : null}
    </section>
  );
}
