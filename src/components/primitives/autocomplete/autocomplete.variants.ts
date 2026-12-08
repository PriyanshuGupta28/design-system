import {
  controlBase,
  controlSizes,
  disabledState,
  focusRingInset,
  popupAnimation,
  popupItem,
  popupLabel,
  popupList,
  popupSeparator,
  popupSurface,
} from "@/lib/recipes";
import { createVariants } from "@/lib/utils";

/** Wraps the input and its buttons; Base UI anchors the popup to it. */
export const autocompleteInputGroupVariants = createVariants({
  base: "relative flex w-full items-center",
  variants: {},
});

export const autocompleteInputVariants = createVariants({
  base: controlBase,
  variants: {
    size: controlSizes,
    /** Right padding reserved for the clear/trigger buttons. */
    actions: {
      none: "",
      one: "pr-8",
      two: "pr-15",
    },
  },
  defaultVariants: { size: "md", actions: "none" },
});

export const autocompleteActionsVariants = createVariants({
  base: "absolute inset-y-0 right-1 flex items-center gap-0.5",
  variants: {},
});

/** Icon buttons inside the input: `AutocompleteTrigger`, `AutocompleteClear`. */
export const autocompleteIconButtonVariants = createVariants({
  base: [
    "flex size-6 shrink-0 items-center justify-center rounded-sm text-muted-foreground",
    "transition-colors duration-fast ease-standard",
    "hover:not-data-disabled:bg-muted hover:not-data-disabled:text-foreground",
    focusRingInset,
    disabledState,
  ].join(" "),
  variants: {},
});

export const autocompleteContentVariants = createVariants({
  base: [
    popupSurface,
    popupAnimation,
    "w-(--anchor-width) max-w-(--available-width)",
  ].join(" "),
  variants: {},
});

export const autocompleteListVariants = createVariants({
  base: `${popupList} overscroll-contain scroll-py-1 data-empty:p-0`,
  variants: {},
});

export const autocompleteItemVariants = createVariants({
  base: popupItem,
  variants: {},
});

/** `Empty` and `Status` stay mounted for screen readers; they collapse when they have no children. */
export const autocompleteEmptyVariants = createVariants({
  base: "px-2 py-6 text-center text-sm text-muted-foreground empty:p-0",
  variants: {},
});

export const autocompleteStatusVariants = createVariants({
  base: "px-2 py-1.5 text-sm text-muted-foreground empty:p-0",
  variants: {},
});

export const autocompleteGroupLabelVariants = createVariants({
  base: popupLabel,
  variants: {},
});

export const autocompleteSeparatorVariants = createVariants({
  base: popupSeparator,
  variants: {},
});
