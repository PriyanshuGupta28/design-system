import { cn } from "@/lib/utils";

import type { BadgeProps } from "./badge.types";
import { badgeVariants } from "./badge.variants";

/**
 * A small status or count label. Plain markup (Server Component).
 *
 * @example
 * <Badge variant="success">Active</Badge>
 */
export function Badge({ variant, className, ...props }: BadgeProps) {
  return (
    <span
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
}
