import { createVariants } from "@/lib/utils";

/** Label on the left, value on the right, track spanning both columns below. */
export const meterVariants = createVariants({
  base: "grid w-full grid-cols-2 items-center gap-y-2",
  variants: {},
});

export const meterLabelVariants = createVariants({
  base: "text-sm font-medium text-foreground",
  variants: {},
});

export const meterValueVariants = createVariants({
  base: "col-start-2 text-right text-sm text-muted-foreground tabular-nums",
  variants: {},
});

export const meterTrackVariants = createVariants({
  base: "col-span-2 h-2 w-full overflow-hidden rounded-full bg-muted",
  variants: {},
});

/** Base UI sets the indicator's width inline from the value. */
export const meterIndicatorVariants = createVariants({
  base: "h-full rounded-full bg-primary transition-all duration-slow ease-standard",
  variants: {},
});
