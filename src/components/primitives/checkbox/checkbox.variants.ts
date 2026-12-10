import { disabledState, focusRing } from "@/lib/recipes";
import { createVariants } from "@/lib/utils";

export const checkboxVariants = createVariants({
  base: [
    "inline-flex size-4 shrink-0 items-center justify-center rounded-sm align-middle",
    "border border-input bg-background text-primary-foreground",
    "transition-colors duration-fast ease-standard",
    "data-checked:border-primary data-checked:bg-primary",
    "data-indeterminate:border-primary data-indeterminate:bg-primary",
    "data-invalid:border-danger",
    focusRing,
    disabledState,
  ].join(" "),
  variants: {},
});

/** `group/checkbox-indicator` lets the icons swap on `data-indeterminate`. */
export const checkboxIndicatorVariants = createVariants({
  base: "group/checkbox-indicator flex items-center justify-center",
  variants: {},
});
