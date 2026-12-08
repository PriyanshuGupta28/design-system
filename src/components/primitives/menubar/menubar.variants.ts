import { disabledState, focusRingInset } from "@/lib/recipes";
import { createVariants } from "@/lib/utils";

export const menubarVariants = createVariants({
  base: [
    "flex items-center gap-1 rounded-md border bg-background p-1",
    "data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch",
  ].join(" "),
  variants: {},
});

/** Top-level menu button inside the bar; tinted while its menu is open. */
export const menubarTriggerVariants = createVariants({
  base: [
    "inline-flex h-8 select-none items-center gap-2 rounded-sm px-3 text-sm font-medium text-foreground",
    "transition-colors duration-fast ease-standard",
    "hover:not-data-disabled:bg-muted data-popup-open:bg-muted",
    focusRingInset,
    disabledState,
  ].join(" "),
  variants: {},
});
