import { controlBase } from "@/lib/recipes";
import { createVariants } from "@/lib/utils";

export const numberFieldVariants = createVariants({
  base: "flex flex-col gap-1.5",
  variants: {},
});

/** The bordered box; it takes the control look and shows the ring while the input is focused. */
export const numberFieldGroupVariants = createVariants({
  base: [
    controlBase,
    "flex items-stretch overflow-hidden",
    "focus-within:outline-2 focus-within:-outline-offset-1 focus-within:outline-ring",
  ].join(" "),
  variants: {
    size: {
      sm: "h-8 text-sm",
      md: "h-10 text-sm",
      lg: "h-12 text-base",
    },
  },
  defaultVariants: { size: "md" },
});

/** Horizontal padding follows the shared control sizes; height and text come from the group. */
export const numberFieldInputVariants = createVariants({
  base: [
    "h-full min-w-0 flex-1 bg-transparent tabular-nums outline-none",
    "placeholder:text-muted-foreground",
    "data-disabled:cursor-not-allowed",
  ].join(" "),
  variants: {
    size: {
      sm: "px-2.5",
      md: "px-3",
      lg: "px-4",
    },
  },
  defaultVariants: { size: "md" },
});

export const numberFieldStepperVariants = createVariants({
  base: [
    "flex aspect-square h-full shrink-0 select-none items-center justify-center",
    "border-input text-muted-foreground transition-colors duration-fast ease-standard",
    "hover:not-data-disabled:bg-muted hover:not-data-disabled:text-foreground",
    "data-disabled:cursor-not-allowed",
  ].join(" "),
  variants: {
    direction: {
      decrement: "border-r",
      increment: "border-l",
    },
  },
});

export const numberFieldScrubAreaVariants = createVariants({
  base: "inline-flex w-fit cursor-ew-resize select-none items-center gap-2",
  variants: {},
});

export const numberFieldScrubAreaCursorVariants = createVariants({
  base: "text-foreground",
  variants: {},
});

