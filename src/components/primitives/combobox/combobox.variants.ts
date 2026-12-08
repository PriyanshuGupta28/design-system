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

export const comboboxLabelVariants = createVariants({
  base: "cursor-default text-sm font-medium text-foreground data-disabled:opacity-50",
  variants: {},
});

/** Wraps the input and its buttons; Base UI anchors the popup to it. */
export const comboboxInputGroupVariants = createVariants({
  base: "relative flex w-full items-center",
  variants: {},
});

export const comboboxInputVariants = createVariants({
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

export const comboboxActionsVariants = createVariants({
  base: "absolute inset-y-0 right-1 flex items-center gap-0.5",
  variants: {},
});

/** Icon buttons inside the input: `ComboboxTrigger`, `ComboboxClear`, chip remove. */
export const comboboxIconButtonVariants = createVariants({
  base: [
    "flex size-6 shrink-0 items-center justify-center rounded-sm text-muted-foreground",
    "transition-colors duration-fast ease-standard",
    "hover:not-data-disabled:bg-muted hover:not-data-disabled:text-foreground",
    focusRingInset,
    disabledState,
  ].join(" "),
  variants: {},
});

/** Multiple selection: the control box that holds the chips and the input. */
export const comboboxChipsVariants = createVariants({
  base: [
    "flex w-full min-w-0 cursor-text flex-wrap items-center gap-1",
    "rounded-md border border-input bg-background text-foreground",
    "transition-colors duration-fast ease-standard",
    "focus-within:outline-2 focus-within:-outline-offset-1 focus-within:outline-ring",
    "data-invalid:border-danger",
    disabledState,
  ].join(" "),
  variants: {
    size: {
      sm: "min-h-8 px-1 py-0.5 text-sm",
      md: "min-h-10 px-1.5 py-1 text-sm",
      lg: "min-h-12 px-2 py-1.5 text-base",
    },
  },
  defaultVariants: { size: "md" },
});

export const comboboxChipVariants = createVariants({
  base: [
    "inline-flex h-6 cursor-default items-center gap-1 rounded-sm bg-muted pl-2 pr-0.5",
    "text-xs font-medium text-foreground outline-none",
    focusRingInset,
    disabledState,
  ].join(" "),
  variants: {},
});

export const comboboxChipRemoveVariants = createVariants({
  base: [
    "flex size-5 items-center justify-center rounded-sm text-muted-foreground",
    "hover:not-data-disabled:bg-background hover:not-data-disabled:text-foreground",
    focusRingInset,
  ].join(" "),
  variants: {},
});

export const comboboxChipsInputVariants = createVariants({
  base: [
    "h-6 min-w-12 flex-1 bg-transparent px-1 outline-none",
    "placeholder:text-muted-foreground",
    "data-disabled:cursor-not-allowed",
  ].join(" "),
  variants: {},
});

export const comboboxContentVariants = createVariants({
  base: [
    popupSurface,
    popupAnimation,
    "w-(--anchor-width) max-w-(--available-width)",
  ].join(" "),
  variants: {},
});

export const comboboxListVariants = createVariants({
  base: `${popupList} overscroll-contain scroll-py-1 data-empty:p-0`,
  variants: {},
});

export const comboboxItemVariants = createVariants({
  base: `${popupItem} pr-8`,
  variants: {},
});

export const comboboxItemIndicatorVariants = createVariants({
  base: "absolute right-2 flex size-4 items-center justify-center",
  variants: {},
});

/** `Empty` and `Status` stay mounted for screen readers; they collapse when they have no children. */
export const comboboxEmptyVariants = createVariants({
  base: "px-2 py-6 text-center text-sm text-muted-foreground empty:p-0",
  variants: {},
});

export const comboboxStatusVariants = createVariants({
  base: "px-2 py-1.5 text-sm text-muted-foreground empty:p-0",
  variants: {},
});

export const comboboxGroupLabelVariants = createVariants({
  base: popupLabel,
  variants: {},
});

export const comboboxSeparatorVariants = createVariants({
  base: popupSeparator,
  variants: {},
});
