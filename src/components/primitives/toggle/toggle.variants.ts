import { disabledState, focusRing } from "@/lib/recipes";
import { createVariants } from "@/lib/utils";

/**
 * Toggle = the button's lit construction, but only while pressed:
 *   off  quiet: transparent (ghost) or a hairline (outline), hover fill
 *   on   the secondary material: edge borders, side rim, light from above
 * The frame is a 1px border box in both states, so pressing never shifts layout.
 */
export const toggleVariants = createVariants({
  base: [
    "group/btn relative isolate inline-flex shrink-0 select-none rounded-md border",
    "border-transparent font-medium text-muted-foreground",
    "transition duration-fast ease-standard",
    "not-data-pressed:hover:not-data-disabled:bg-muted",
    "not-data-pressed:hover:not-data-disabled:text-foreground",
    "data-pressed:border-secondary-edge data-pressed:border-x-transparent",
    "data-pressed:bg-secondary-edge data-pressed:bg-secondary-rim",
    "data-pressed:text-secondary-foreground",
    "forced-colors:data-pressed:border-[Highlight]",
    focusRing,
    disabledState,
  ].join(" "),
  variants: {
    variant: {
      ghost: "",
      outline: "border-input",
    },
    size: {
      sm: "h-8 min-w-8 text-sm",
      md: "h-10 min-w-10 text-sm",
      lg: "h-12 min-w-12 text-base",
    },
  },
  defaultVariants: { variant: "ghost", size: "md" },
});

export const toggleFaceVariants = createVariants({
  base: [
    "relative flex flex-1 items-center justify-center overflow-hidden rounded-md-inner",
    "transition-colors duration-fast ease-standard",
    "group-data-pressed/btn:bg-secondary",
    "before:absolute before:inset-0 before:bg-secondary-sheen before:opacity-0",
    "after:absolute after:inset-0 after:bg-secondary-sheen-hover after:opacity-0",
    "before:transition-opacity after:transition-opacity",
    "before:duration-fast after:duration-fast before:ease-standard after:ease-standard",
    "group-data-pressed/btn:before:opacity-100",
    "group-hover/btn:group-data-pressed/btn:after:opacity-100",
    "group-data-disabled/btn:after:opacity-0",
    "forced-colors:group-data-pressed/btn:bg-[Highlight]",
    "forced-colors:group-data-pressed/btn:text-[HighlightText]",
  ].join(" "),
  variants: {
    size: {
      sm: "px-1.5",
      md: "px-2.5",
      lg: "px-3",
    },
  },
  defaultVariants: { size: "md" },
});

export const toggleContentVariants = createVariants({
  base: "relative z-10 inline-flex items-center justify-center gap-2",
  variants: {},
});
