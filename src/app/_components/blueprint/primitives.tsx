import type { CSSProperties, ReactNode, SVGProps } from "react";

import { cn } from "@/lib/utils";

const delayStyle = (delay: number): CSSProperties => ({ "--bp-delay": `${delay}ms` }) as CSSProperties;

/** A line that draws itself on when its `Reveal` ancestor comes into view. */
export function DrawPath({ d, delay = 0, opacity = 1, className, ...props }: { d: string; delay?: number; opacity?: number } & SVGProps<SVGPathElement>) {
  return (
    <path
      d={d}
      pathLength={1}
      fill="none"
      stroke="currentColor"
      strokeWidth={1}
      strokeOpacity={opacity}
      className={cn("bp-draw", className)}
      style={delayStyle(delay)}
      {...props}
    />
  );
}

/** Anything that is not a line: rises and fades in. */
export function FadeIn({ delay = 0, children, className }: { delay?: number; children: ReactNode; className?: string }) {
  return (
    <g className={cn("bp-fade", className)} style={delayStyle(delay)}>
      {children}
    </g>
  );
}

/** Horizontal measure with end ticks. */
export const measureH = (x1: number, y: number, x2: number) => `M${x1} ${y}H${x2}M${x1} ${y - 6}v12M${x2} ${y - 6}v12`;
/** Vertical measure with end ticks. */
export const measureV = (x: number, y1: number, y2: number) => `M${x} ${y1}V${y2}M${x - 6} ${y1}h12M${x - 6} ${y2}h12`;

/** A small monospace caption, as on an engineering sheet. */
export function Caption({ x, y, anchor = "middle", children, className }: { x: number; y: number; anchor?: "start" | "middle" | "end"; children: ReactNode; className?: string }) {
  return (
    <text x={x} y={y} textAnchor={anchor} stroke="none" className={cn("fill-muted-foreground font-mono text-[11px]", className)}>
      {children}
    </text>
  );
}
