import { disabledState, focusRing, focusRingInset } from "@/lib/recipes";
import { createVariants } from "@/lib/utils";

// Base UI sets data-orientation="horizontal" | "vertical" on every part.

export const tabsVariants = createVariants({
  base: "flex flex-col gap-4 data-[orientation=vertical]:flex-row",
  variants: {},
});

export const tabsListVariants = createVariants({
  base: [
    "relative z-0 flex items-center gap-1 border-b",
    "data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch",
    "data-[orientation=vertical]:border-b-0 data-[orientation=vertical]:border-r",
  ].join(" "),
  variants: {},
});

/** Base UI marks the selected tab with data-active (and aria-selected). */
export const tabsTabVariants = createVariants({
  base: [
    "inline-flex h-9 items-center justify-center gap-2 whitespace-nowrap px-3",
    "text-sm font-medium text-muted-foreground select-none",
    "transition-colors duration-fast ease-standard",
    "hover:not-data-disabled:text-foreground data-active:text-foreground",
    "data-[orientation=vertical]:justify-start",
    focusRingInset,
    disabledState,
  ].join(" "),
  variants: {},
});

/** Underline that follows the active tab via Base UI's --active-tab-* variables. */
export const tabsIndicatorVariants = createVariants({
  base: [
    "absolute -bottom-px left-0 h-0.5 w-(--active-tab-width) translate-x-(--active-tab-left)",
    "bg-primary transition-all duration-normal ease-standard",
    "data-[orientation=vertical]:top-0 data-[orientation=vertical]:-right-px",
    "data-[orientation=vertical]:bottom-auto data-[orientation=vertical]:left-auto",
    "data-[orientation=vertical]:h-(--active-tab-height) data-[orientation=vertical]:w-0.5",
    "data-[orientation=vertical]:translate-x-0 data-[orientation=vertical]:translate-y-(--active-tab-top)",
  ].join(" "),
  variants: {},
});

export const tabsPanelVariants = createVariants({
  base: `flex-1 text-sm outline-none ${focusRing}`,
  variants: {},
});
