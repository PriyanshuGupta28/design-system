import { disabledState, focusRing } from "@/lib/recipes";
import { createVariants } from "@/lib/utils";

export const collapsibleVariants = createVariants({
  base: "flex flex-col",
  variants: {},
});

export const collapsibleTriggerVariants = createVariants({
  base: [
    "group inline-flex items-center gap-2 text-sm font-medium select-none",
    focusRing,
    disabledState,
  ].join(" "),
  variants: {},
});

/** Height animates via Base UI's --collapsible-panel-height. */
export const collapsibleContentVariants = createVariants({
  base: [
    "h-(--collapsible-panel-height) overflow-hidden",
    "transition-all duration-normal ease-standard",
    "data-starting-style:h-0 data-ending-style:h-0",
  ].join(" "),
  variants: {},
});
