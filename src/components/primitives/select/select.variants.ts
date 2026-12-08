import {
  controlBase,
  controlSizes,
  popupAnimation,
  popupItem,
  popupLabel,
  popupList,
  popupSeparator,
  popupSurface,
} from "@/lib/recipes";
import { createVariants } from "@/lib/utils";

export const selectLabelVariants = createVariants({
  base: "cursor-default text-sm font-medium text-foreground data-disabled:opacity-50",
  variants: {},
});

export const selectTriggerVariants = createVariants({
  base: [
    controlBase,
    "flex select-none items-center justify-between gap-2 whitespace-nowrap text-left",
  ].join(" "),
  variants: {
    size: controlSizes,
  },
  defaultVariants: { size: "md" },
});

export const selectValueVariants = createVariants({
  base: "flex-1 truncate data-placeholder:text-muted-foreground",
  variants: {},
});

export const selectIconVariants = createVariants({
  base: "flex shrink-0 text-muted-foreground",
  variants: {},
});

export const selectContentVariants = createVariants({
  base: [
    popupSurface,
    popupAnimation,
    "relative min-w-(--anchor-width)",
    // Base UI sets data-side="none" when the popup overlaps the trigger
    // (alignItemWithTrigger); growing from the anchor would look wrong there.
    "data-[side=none]:transition-none",
  ].join(" "),
  variants: {},
});

export const selectListVariants = createVariants({
  base: `${popupList} relative scroll-py-6`,
  variants: {},
});

export const selectScrollArrowVariants = createVariants({
  base: [
    "z-10 flex h-4 w-full cursor-default items-center justify-center",
    "bg-background text-muted-foreground",
    // Enlarged hover area, as in Base UI's reference styles.
    "before:absolute before:left-0 before:size-full",
  ].join(" "),
  variants: {
    direction: {
      up: "top-0 rounded-t-md data-[side=none]:before:-top-full",
      down: "bottom-0 rounded-b-md data-[side=none]:before:-bottom-full",
    },
  },
  defaultVariants: { direction: "up" },
});

export const selectItemVariants = createVariants({
  base: `${popupItem} pr-8`,
  variants: {},
});

export const selectItemIndicatorVariants = createVariants({
  base: "absolute right-2 flex size-4 items-center justify-center",
  variants: {},
});

export const selectGroupLabelVariants = createVariants({
  base: popupLabel,
  variants: {},
});

export const selectSeparatorVariants = createVariants({
  base: popupSeparator,
  variants: {},
});
