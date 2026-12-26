import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/** One small drawing per page or product, for the header's dropdowns and the footer, 40 x 40. */
const DRAWINGS: Record<string, ReactNode> = {
  // A block and the trail it left: motion.
  "https://ui.devsloka.in": (
    <>
      <path d="M7 14v12M13 11v18" stroke="currentColor" strokeWidth="3" />
      <path d="M18 10h15v20H18Z" fill="currentColor" />
    </>
  ),
  // A shape coming apart into points.
  "https://ascii.devsloka.in": (
    <path d="M9 11h5v5H9ZM9 18h5v5H9ZM9 25h5v5H9ZM16 11h5v5h-5ZM16 18h5v5h-5ZM16 25h5v5h-5ZM24 13h4v4h-4ZM25 22h3v3h-3ZM31 9h2v2h-2ZM32 18h2v2h-2ZM30 29h2v2h-2Z" fill="currentColor" />
  ),
  // An isometric box in one line.
  "https://linework.devsloka.in": <path d="M20 20 8 13.5 20 7l12 6.5L20 20v13L8 26.5v-13M20 33l12-6.5v-13" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />,
  // Four shades, light to dark.
  "/docs/colors": (
    <g fill="currentColor">
      <path d="M0 0h20v20H0Z" opacity="0.15" />
      <path d="M20 0h20v20H20Z" opacity="0.4" />
      <path d="M0 20h20v20H0Z" opacity="0.7" />
      <path d="M20 20h20v20H20Z" />
    </g>
  ),
  // A capital A.
  "/docs/typography": <path d="M9 31 18.5 9h3L31 31M12.5 24h15" stroke="currentColor" strokeWidth="3.5" />,
  // A plug on its cable.
  "/docs/mcp": (
    <>
      <path d="M15.5 9v7M24.5 9v7" stroke="currentColor" strokeWidth="3" />
      <path d="M11 15h18v5a9 9 0 0 1-18 0Z" fill="currentColor" />
      <path d="M20 28v12" stroke="currentColor" strokeWidth="3" />
    </>
  ),
  // A written page with its corner turned.
  "/docs/skill": (
    <>
      <path d="M26 0v14h14Z" fill="currentColor" />
      <path d="M8 13h11M8 20h11M8 27h22" stroke="currentColor" strokeWidth="3" />
    </>
  ),
};

/** Paper on ink by default; `className` recolours it where the ground is different. */
export function HeaderTile({ href, className }: { href: string; className?: string }) {
  return (
    <span aria-hidden="true" className={cn("size-10 shrink-0 overflow-hidden rounded-md bg-foreground text-background", className)}>
      <svg viewBox="0 0 40 40" fill="none" focusable="false" className="size-full">
        {DRAWINGS[href]}
      </svg>
    </span>
  );
}
