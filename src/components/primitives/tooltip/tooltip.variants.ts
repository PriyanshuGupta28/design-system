import { popupAnimation } from "@/lib/recipes";
import { createVariants } from "@/lib/utils";

/** Inverted surface: foreground colour as background, so it reads in both themes. */
export const tooltipContentVariants = createVariants({
  base: `${popupAnimation} max-w-xs rounded-md bg-foreground px-2 py-1 text-xs text-background shadow-md outline-none`,
  variants: {},
});
