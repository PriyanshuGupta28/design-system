import type { ReactNode, SVGProps } from "react";

import { cn } from "@/lib/utils";

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Accessible name. Without it the icon is decorative (aria-hidden). */
  title?: string;
}

/** The echo: a copy of the icon pushed 1.5px down and right, drawn behind it at low opacity. */
const ECHO_OFFSET = "translate(1.5 1.5)";

/** Line icons: wrap the strokes once and the echo is drawn for you. */
export function Echo({ children }: { children: ReactNode }) {
  return (
    <>
      <g opacity={0.25} transform={ECHO_OFFSET}>
        {children}
      </g>
      {children}
    </>
  );
}

/** Closed-shape icons: spread on a filled copy of the shape, drawn before its outline. */
export const ECHO_FILL = {
  fill: "currentColor",
  fillOpacity: 0.2,
  stroke: "none",
  transform: ECHO_OFFSET,
} as const;

/**
 * Shared 24×24 icon frame (artwork sits in the top-left 22×22 so the echo has
 * room). A 1.75 rounded stroke; every icon but `Circle` and `Spinner`'s dot
 * carries the echo, see `Echo` and `ECHO_FILL`.
 */
export function IconBase({ title, className, children, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
      className={cn("size-4 shrink-0", className)}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      {children}
    </svg>
  );
}
