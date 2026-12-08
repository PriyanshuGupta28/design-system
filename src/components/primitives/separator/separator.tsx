import { Separator as BaseSeparator } from "@base-ui/react/separator";

import { composeClassName } from "@/lib/utils";

import type { SeparatorProps } from "./separator.types";
import { separatorVariants } from "./separator.variants";

/**
 * A thin rule between content, announced as a separator. Built on Base UI
 * Separator. Vertical separators stretch to the height of a flex row.
 *
 * @example
 * <div className="flex items-center gap-3">
 *   <span>Docs</span>
 *   <Separator orientation="vertical" />
 *   <span>Blog</span>
 * </div>
 */
export function Separator({
  orientation = "horizontal",
  className,
  ...props
}: SeparatorProps) {
  return (
    <BaseSeparator
      data-slot="separator"
      orientation={orientation}
      className={composeClassName(separatorVariants({ orientation }), className)}
      {...props}
    />
  );
}
