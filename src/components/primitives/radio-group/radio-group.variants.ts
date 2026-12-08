import { disabledState, focusRing } from "@/lib/recipes";
import { createVariants } from "@/lib/utils";

export const radioGroupVariants = createVariants({
  base: "flex flex-col gap-3",
  variants: {},
});

export const radioGroupItemVariants = createVariants({
  base: [
    "inline-flex size-4 shrink-0 items-center justify-center rounded-full",
    "border border-input bg-background",
    "transition-colors duration-fast ease-standard",
    "data-checked:border-primary data-checked:bg-primary",
    "data-invalid:border-danger",
    focusRing,
    disabledState,
  ].join(" "),
  variants: {},
});

export const radioGroupIndicatorVariants = createVariants({
  base: "size-1.5 rounded-full bg-primary-foreground",
  variants: {},
});
