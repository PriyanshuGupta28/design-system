import { createVariants } from "@/lib/utils";

/** Label on the left, value on the right, track spanning both columns below. */
export const progressVariants = createVariants({
  base: "grid w-full grid-cols-2 items-center gap-y-2",
  variants: {},
});

export const progressLabelVariants = createVariants({
  base: "text-sm font-medium text-foreground",
  variants: {},
});

export const progressValueVariants = createVariants({
  base: "col-start-2 text-right text-sm text-muted-foreground tabular-nums",
  variants: {},
});

export const progressTrackVariants = createVariants({
  base: "col-span-2 h-2 w-full overflow-hidden rounded-full bg-muted",
  variants: {},
});

/**
 * Base UI sets the indicator's width inline from the value. With
 * `value={null}` it is indeterminate: no inline width, so fill and pulse.
 */
export const progressIndicatorVariants = createVariants({
  base: [
    "h-full rounded-full bg-primary transition-all duration-slow ease-standard",
    "data-indeterminate:w-full data-indeterminate:animate-pulse",
  ].join(" "),
  variants: {},
});
