import { disabledState, focusRing } from "@/lib/recipes";
import { createVariants } from "@/lib/utils";

export const accordionVariants = createVariants({
  base: "flex w-full flex-col",
  variants: {},
});

export const accordionItemVariants = createVariants({
  base: "border-b",
  variants: {},
});

export const accordionTriggerVariants = createVariants({
  base: [
    "group flex w-full flex-1 items-center justify-between gap-4 py-4",
    "text-left text-sm font-medium text-foreground select-none",
    "transition-colors duration-fast ease-standard",
    "hover:not-data-disabled:underline",
    focusRing,
    disabledState,
  ].join(" "),
  variants: {},
});

/** Chevron inside the trigger; flips when the panel is open. */
export const accordionTriggerIconVariants = createVariants({
  base: "text-muted-foreground transition-transform duration-normal ease-standard group-data-panel-open:rotate-180",
  variants: {},
});

/** Height animates via Base UI's --accordion-panel-height. */
export const accordionContentVariants = createVariants({
  base: [
    "h-(--accordion-panel-height) overflow-hidden text-sm",
    "transition-all duration-normal ease-standard",
    "data-starting-style:h-0 data-ending-style:h-0",
  ].join(" "),
  variants: {},
});

export const accordionBareTriggerVariants = createVariants({
  base: ["text-left select-none", focusRing, disabledState].join(" "),
  variants: {},
});
