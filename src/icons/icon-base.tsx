import type { SVGProps } from "react";

import { cn } from "@/lib/utils";

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Accessible name. Without it the icon is decorative (aria-hidden). */
  title?: string;
}

/** Shared 24×24 stroke-icon frame. Every icon renders through this. */
export function IconBase({ title, className, children, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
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
