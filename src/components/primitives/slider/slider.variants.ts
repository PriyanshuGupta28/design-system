import { disabledState, focusRingWithin, thumbPill } from "@/lib/recipes";
import { createVariants } from "@/lib/utils";

export const sliderVariants = createVariants({
  base: [
    "flex w-full touch-none select-none flex-col gap-2",
    "data-[orientation=vertical]:h-full data-[orientation=vertical]:w-auto",
    disabledState,
  ].join(" "),
  variants: {},
});

export const sliderControlVariants = createVariants({
  base: [
    "flex w-full items-center py-2",
    "data-[orientation=vertical]:min-h-40 data-[orientation=vertical]:w-auto",
    "data-[orientation=vertical]:flex-1 data-[orientation=vertical]:justify-center",
    "data-[orientation=vertical]:px-2 data-[orientation=vertical]:py-0",
  ].join(" "),
  variants: {},
});

export const sliderTrackVariants = createVariants({
  base: [
    "relative h-1.5 w-full grow rounded-full bg-muted",
    "data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1.5",
  ].join(" "),
  variants: {},
});

export const sliderIndicatorVariants = createVariants({
  base: "rounded-full bg-primary",
  variants: {},
});

export const sliderThumbVariants = createVariants({
  base: [
    thumbPill,
    "h-5 w-8",
    // Vertical sliders turn the pill and its grip line upright.
    "data-[orientation=vertical]:h-8 data-[orientation=vertical]:w-5",
    "data-[orientation=vertical]:after:h-2.5 data-[orientation=vertical]:after:w-0.5",
    "transition-shadow duration-fast ease-standard",
    // The focusable element is the nested <input type="range">.
    focusRingWithin,
    "data-disabled:cursor-not-allowed",
  ].join(" "),
  variants: {},
});

export const sliderLabelVariants = createVariants({
  base: "text-sm font-medium text-foreground",
  variants: {},
});

export const sliderValueVariants = createVariants({
  base: "text-sm tabular-nums text-muted-foreground",
  variants: {},
});
